import { readFileSync } from 'fs';
import { resolve } from 'path';
import { NextRequest } from 'next/server';
import { Pool } from 'pg';
import { POST } from '../app/api/lesmateriaal/herroepen/route';
import {
  HERROEPEN_GLOBAL_KEY,
  HERROEPEN_LIMITS,
  createSqlHerroepenLimitStore,
  herroepenEmailBucketKey,
  herroepenIpBucketKey,
  setHerroepenLimitStoreForTests,
  type HerroepenLimitStore,
  type HerroepenSqlTx,
} from '../lib/lesmateriaal-herroepen-protect';

type MailCall = { to: string };

const mailCalls: MailCall[] = [];
const originalFetch = globalThis.fetch;
let mailShouldFail = false;

const TEST_URL =
  process.env.HERROEPEN_TEST_DATABASE_URL?.trim() ||
  'postgres://herroepen:herroepen_test@127.0.0.1:55432/herroepen_test';

function assertLocalTestDatabase(url: string): void {
  const lowered = url.toLowerCase();
  if (
    lowered.includes('neon.tech') ||
    lowered.includes('amazonaws.com') ||
    lowered.includes('vercel') ||
    !(lowered.includes('127.0.0.1') || lowered.includes('localhost'))
  ) {
    throw new Error('Databasetests mogen alleen tegen een lokale testdatabase');
  }
}

function installMailMock() {
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.includes('api.brevo.com')) {
      const body = JSON.parse(String(init?.body || '{}')) as {
        to?: Array<{ email?: string }>;
      };
      mailCalls.push({ to: body.to?.[0]?.email || '' });
      if (mailShouldFail) {
        return new Response(JSON.stringify({ message: 'mock-fail' }), { status: 500 });
      }
      return new Response(JSON.stringify({ messageId: 'mock' }), { status: 201 });
    }
    return originalFetch(input, init);
  }) as typeof fetch;
}

function makeRequest(body: Record<string, unknown>, ip: string): NextRequest {
  return new NextRequest('http://localhost/api/lesmateriaal/herroepen', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: JSON.stringify(body),
  });
}

function validBody(overrides: Record<string, unknown> = {}) {
  return {
    naam: 'Ada Voorbeeld',
    email: 'ada@example.test',
    bestelling: 'A-100',
    toelichting: '',
    website: '',
    formStartedAt: Date.now() - 8000,
    ...overrides,
  };
}

async function readJson(response: Response) {
  return (await response.json()) as { ok?: boolean; error?: string };
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function createPoolStore(pool: Pool): HerroepenLimitStore {
  const withTx = async <T>(fn: (tx: HerroepenSqlTx) => Promise<T>): Promise<T> => {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const tx: HerroepenSqlTx = {
        async query(text, params = []) {
          const result = await client.query(text, params);
          return result.rows as Array<Record<string, unknown>>;
        },
      };
      const value = await fn(tx);
      await client.query('COMMIT');
      return value;
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  };

  const query = async (text: string, params: unknown[] = []) => {
    const result = await pool.query(text, params);
    return result.rows as Array<Record<string, unknown>>;
  };

  return createSqlHerroepenLimitStore(withTx, query);
}

async function resetTable(pool: Pool) {
  await pool.query('TRUNCATE lesmateriaal_herroepen_limits');
}

async function main() {
  assertLocalTestDatabase(TEST_URL);
  process.env.LESMATERIAAL_DOWNLOAD_SECRET = 'test-herroepen-secret';
  process.env.BREVO_API_KEY = 'test-brevo-key';
  delete process.env.DATABASE_URL;
  delete process.env.NEON_DATABASE_URL;
  installMailMock();

  const pool = new Pool({ connectionString: TEST_URL, max: 12 });
  const migration = readFileSync(
    resolve(__dirname, '../db/migrations/002_lesmateriaal_herroepen_limits.sql'),
    'utf8',
  );
  await pool.query(migration);

  const store = createPoolStore(pool);
  const results: string[] = [];

  try {
    // Databasetest: normale reservering
    await resetTable(pool);
    {
      const reserved = await store.reserve({
        ipKey: herroepenIpBucketKey('203.0.113.10'),
        emailKey: herroepenEmailBucketKey('ada@example.test'),
      });
      assert(reserved.status === 'allowed', 'db geldige reservering faalde');
      assert((await store.readCount(HERROEPEN_GLOBAL_KEY)) === 1, 'db globale teller niet 1');
      results.push('db-geldig');
    }

    // Databasetest: IP-limiet verbruikt de algemene limiet niet
    await resetTable(pool);
    {
      const ip = '203.0.113.40';
      for (let i = 0; i < HERROEPEN_LIMITS.ipMax; i += 1) {
        const reserved = await store.reserve({
          ipKey: herroepenIpBucketKey(ip),
          emailKey: herroepenEmailBucketKey(`ip${i}@example.test`),
        });
        assert(reserved.status === 'allowed', `db IP-vulling ${i} faalde`);
      }
      const blocked = await store.reserve({
        ipKey: herroepenIpBucketKey(ip),
        emailKey: herroepenEmailBucketKey('nieuw-na-ip@example.test'),
      });
      assert(blocked.status === 'blocked_ip', 'db IP-limiet niet geraakt');
      assert(
        (await store.readCount(HERROEPEN_GLOBAL_KEY)) === HERROEPEN_LIMITS.ipMax,
        'IP-weigering verbruikte de algemene limiet',
      );
      const keys = await store.listKeys();
      assert(
        !keys.includes(herroepenEmailBucketKey('nieuw-na-ip@example.test')),
        'IP-weigering maakte een nieuwe e-mailsleutel',
      );
      results.push('db-ip-limiet');
    }

    // Databasetest: e-maillimiet verbruikt de algemene limiet niet
    await resetTable(pool);
    {
      const email = 'herhaal@example.test';
      for (let i = 0; i < HERROEPEN_LIMITS.emailMax; i += 1) {
        const reserved = await store.reserve({
          ipKey: herroepenIpBucketKey(`198.51.100.${i + 1}`),
          emailKey: herroepenEmailBucketKey(email),
        });
        assert(reserved.status === 'allowed', `db e-mailvulling ${i} faalde`);
      }
      const blocked = await store.reserve({
        ipKey: herroepenIpBucketKey('198.51.100.90'),
        emailKey: herroepenEmailBucketKey(email),
      });
      assert(blocked.status === 'blocked_email', 'db e-maillimiet niet geraakt');
      assert(
        (await store.readCount(HERROEPEN_GLOBAL_KEY)) === HERROEPEN_LIMITS.emailMax,
        'e-mailweigering verbruikte de algemene limiet',
      );
      const keys = await store.listKeys();
      assert(
        !keys.includes(herroepenIpBucketKey('198.51.100.90')),
        'e-mailweigering maakte een nieuwe IP-sleutel',
      );
      results.push('db-email-limiet');
    }

    // Databasetest: algemene limiet maakt geen nieuwe sleutels
    await resetTable(pool);
    {
      for (let i = 0; i < HERROEPEN_LIMITS.globalMax; i += 1) {
        const reserved = await store.reserve({
          ipKey: herroepenIpBucketKey(`192.0.2.${(i % 200) + 1}`),
          emailKey: herroepenEmailBucketKey(`quota${i}@example.test`),
        });
        assert(reserved.status === 'allowed', `db quotumvulling ${i} faalde`);
      }
      const before = await store.countRows();
      const blocked = await store.reserve({
        ipKey: herroepenIpBucketKey('192.0.2.250'),
        emailKey: herroepenEmailBucketKey('quota-extra@example.test'),
      });
      assert(blocked.status === 'blocked_global', 'db algemene limiet ontbreekt');
      assert((await store.countRows()) === before, 'algemene limiet maakte nieuwe sleutels');
      assert(
        (await store.readCount(HERROEPEN_GLOBAL_KEY)) === HERROEPEN_LIMITS.globalMax,
        'algemene teller liep door na blokkade',
      );
      results.push('db-quotum');
    }

    // Databasetest: verspreide aanvragen
    await resetTable(pool);
    {
      let allowed = 0;
      let blocked = 0;
      for (let i = 0; i < HERROEPEN_LIMITS.globalMax + 5; i += 1) {
        const reserved = await store.reserve({
          ipKey: herroepenIpBucketKey(`203.0.113.${(i % 50) + 1}`),
          emailKey: herroepenEmailBucketKey(`spread${i}@example.test`),
        });
        if (reserved.status === 'allowed') allowed += 1;
        else blocked += 1;
      }
      assert(allowed === HERROEPEN_LIMITS.globalMax, `verspreid allowed=${allowed}`);
      assert(blocked === 5, `verspreid blocked=${blocked}`);
      results.push('db-verspreid');
    }

    // Databasetest: gelijktijdige aanvragen
    await resetTable(pool);
    {
      const responses = await Promise.all(
        Array.from({ length: 8 }, (_, i) =>
          store.reserve({
            ipKey: herroepenIpBucketKey(`198.51.100.${i + 10}`),
            emailKey: herroepenEmailBucketKey('samen@example.test'),
          }),
        ),
      );
      const allowed = responses.filter((item) => item.status === 'allowed').length;
      const blocked = responses.filter((item) => item.status === 'blocked_email').length;
      assert(allowed === HERROEPEN_LIMITS.emailMax, `db gelijktijdig allowed=${allowed}`);
      assert(blocked === 8 - HERROEPEN_LIMITS.emailMax, `db gelijktijdig blocked=${blocked}`);
      assert(
        (await store.readCount(HERROEPEN_GLOBAL_KEY)) === HERROEPEN_LIMITS.emailMax,
        'gelijktijdige e-mailweigering verbruikte extra algemene limiet',
      );
      results.push('db-gelijktijdig');
    }

    // Databasetest: laatste algemene plek bij gelijktijdigheid
    await resetTable(pool);
    {
      for (let i = 0; i < HERROEPEN_LIMITS.globalMax - 1; i += 1) {
        await store.reserve({
          ipKey: herroepenIpBucketKey(`192.0.2.${i + 1}`),
          emailKey: herroepenEmailBucketKey(`last${i}@example.test`),
        });
      }
      const responses = await Promise.all([
        store.reserve({
          ipKey: herroepenIpBucketKey('192.0.2.201'),
          emailKey: herroepenEmailBucketKey('last-a@example.test'),
        }),
        store.reserve({
          ipKey: herroepenIpBucketKey('192.0.2.202'),
          emailKey: herroepenEmailBucketKey('last-b@example.test'),
        }),
      ]);
      const allowed = responses.filter((item) => item.status === 'allowed').length;
      assert(allowed === 1, `laatste plek allowed=${allowed}`);
      assert(
        (await store.readCount(HERROEPEN_GLOBAL_KEY)) === HERROEPEN_LIMITS.globalMax,
        'laatste plek gaf een verkeerde algemene teller',
      );
      results.push('db-laatste-plek');
    }

    // Databasetest: verlopen gegevens verdwijnen
    await resetTable(pool);
    {
      await store.reserve({
        ipKey: herroepenIpBucketKey('203.0.113.70'),
        emailKey: herroepenEmailBucketKey('expire@example.test'),
      });
      await pool.query(
        `UPDATE lesmateriaal_herroepen_limits SET reset_at = now() - interval '1 second'`,
      );
      const removed = await store.purgeExpired();
      assert(removed >= 3, `verlopen rijen niet verwijderd: ${removed}`);
      assert((await store.countRows()) === 0, 'verlopen rijen bleven staan');
      const reserved = await store.reserve({
        ipKey: herroepenIpBucketKey('203.0.113.70'),
        emailKey: herroepenEmailBucketKey('expire@example.test'),
      });
      assert(reserved.status === 'allowed', 'na verwijdering geen nieuwe reservering');
      results.push('db-bewaartermijn');
    }

    // Databasetest: opslaggroei blijft begrensd
    await resetTable(pool);
    {
      for (let i = 0; i < HERROEPEN_LIMITS.globalMax; i += 1) {
        await store.reserve({
          ipKey: herroepenIpBucketKey(`198.51.100.${(i % 40) + 1}`),
          emailKey: herroepenEmailBucketKey(`grow${i}@example.test`),
        });
      }
      const filled = await store.countRows();
      assert(filled <= 1 + HERROEPEN_LIMITS.globalMax * 2, `opslag na vulling ${filled}`);
      for (let i = 0; i < 40; i += 1) {
        const reserved = await store.reserve({
          ipKey: herroepenIpBucketKey(`203.0.113.${(i % 40) + 80}`),
          emailKey: herroepenEmailBucketKey(`grow-extra${i}@example.test`),
        });
        assert(reserved.status === 'blocked_global', 'extra verspreide aanvraag niet geblokkeerd');
      }
      assert((await store.countRows()) === filled, 'opslag groeide na algemene limiet');
      await pool.query(
        `UPDATE lesmateriaal_herroepen_limits SET reset_at = now() - interval '1 second'`,
      );
      await store.purgeExpired();
      assert((await store.countRows()) === 0, 'opslag bleef na bewaartermijn');
      results.push('db-opslag');
    }

    setHerroepenLimitStoreForTests(store);

    // Routetest met echte database en gesimuleerde mail: geldig
    await resetTable(pool);
    mailShouldFail = false;
    mailCalls.length = 0;
    {
      const response = await POST(makeRequest(validBody(), '203.0.113.10'));
      const data = await readJson(response);
      assert(response.status === 200 && data.ok === true, 'geldige aanvraag faalde');
      assert(mailCalls.length === 2, 'geldige aanvraag moet twee mails simuleren');
      results.push('geldig');
    }

    // Herhaald e-mailadres
    await resetTable(pool);
    {
      mailCalls.length = 0;
      let lastStatus = 0;
      let lastError = '';
      for (let i = 0; i < HERROEPEN_LIMITS.emailMax + 1; i += 1) {
        const response = await POST(
          makeRequest(validBody({ email: 'herhaal@example.test' }), `203.0.113.${20 + i}`),
        );
        lastStatus = response.status;
        lastError = (await readJson(response)).error || '';
      }
      assert(lastStatus === 429, 'herhaald e-mailadres is niet geblokkeerd');
      assert(lastError.includes('support@seniorease.nl'), 'blokkade mist supportadres');
      assert(mailCalls.length === HERROEPEN_LIMITS.emailMax * 2, 'e-maillimiet stuurde te veel mail');
      assert(
        (await store.readCount(HERROEPEN_GLOBAL_KEY)) === HERROEPEN_LIMITS.emailMax,
        'route-e-mailweigering verbruikte de algemene limiet',
      );
      results.push('herhaald-email');
    }

    // Herhaald IP
    await resetTable(pool);
    {
      mailCalls.length = 0;
      let lastStatus = 0;
      for (let i = 0; i < HERROEPEN_LIMITS.ipMax + 1; i += 1) {
        const response = await POST(
          makeRequest(validBody({ email: `ip${i}@example.test` }), '203.0.113.40'),
        );
        lastStatus = response.status;
      }
      assert(lastStatus === 429, 'herhaald IP is niet geblokkeerd');
      assert(mailCalls.length === HERROEPEN_LIMITS.ipMax * 2, 'IP-limiet stuurde te veel mail');
      assert(
        (await store.readCount(HERROEPEN_GLOBAL_KEY)) === HERROEPEN_LIMITS.ipMax,
        'route-IP-weigering verbruikte de algemene limiet',
      );
      results.push('herhaald-ip');
    }

    // Gelijktijdige routeaanvragen
    await resetTable(pool);
    {
      mailCalls.length = 0;
      const responses = await Promise.all(
        Array.from({ length: 8 }, (_, i) =>
          POST(makeRequest(validBody({ email: 'samen@example.test' }), `198.51.100.${i + 1}`)),
        ),
      );
      const statuses = responses.map((response) => response.status);
      const accepted = statuses.filter((status) => status === 200).length;
      const blocked = statuses.filter((status) => status === 429).length;
      assert(accepted === HERROEPEN_LIMITS.emailMax, `gelijktijdig accepted=${accepted}`);
      assert(blocked === 8 - HERROEPEN_LIMITS.emailMax, `gelijktijdig blocked=${blocked}`);
      assert(mailCalls.length === HERROEPEN_LIMITS.emailMax * 2, 'gelijktijdig te veel mail');
      results.push('gelijktijdig');
    }

    // Automatisering
    await resetTable(pool);
    {
      mailCalls.length = 0;
      const honeypot = await POST(
        makeRequest(validBody({ website: 'https://spam.example' }), '203.0.113.50'),
      );
      const honeypotData = await readJson(honeypot);
      assert(honeypot.status === 200 && honeypotData.ok === true, 'honeypot gaf geen stille ok');
      const fast = await POST(
        makeRequest(validBody({ formStartedAt: Date.now() - 200 }), '203.0.113.51'),
      );
      const fastData = await readJson(fast);
      assert(fast.status === 400, 'te snelle inzending is niet geweigerd');
      assert((fastData.error || '').includes('support@seniorease.nl'), 'snelle inzending mist supportadres');
      assert(mailCalls.length === 0, 'geautomatiseerde inzending verstuurde mail');
      results.push('automatisering');
    }

    // Quotum via de route
    await resetTable(pool);
    {
      mailCalls.length = 0;
      let lastStatus = 0;
      let lastError = '';
      for (let i = 0; i < HERROEPEN_LIMITS.globalMax + 1; i += 1) {
        const response = await POST(
          makeRequest(
            validBody({ email: `quota${i}@example.test` }),
            `192.0.2.${(i % 200) + 1}`,
          ),
        );
        lastStatus = response.status;
        lastError = (await readJson(response)).error || '';
      }
      assert(lastStatus === 429, 'globale mailbegrenzing ontbreekt');
      assert(lastError.includes('support@seniorease.nl'), 'quotumblokkade mist supportadres');
      assert(mailCalls.length === HERROEPEN_LIMITS.globalMax * 2, 'quotum stuurde te veel mail');
      results.push('quotum');
    }

    // Databasestoring
    {
      mailCalls.length = 0;
      setHerroepenLimitStoreForTests({
        async reserve() {
          throw new Error('database down');
        },
        async purgeExpired() {
          throw new Error('database down');
        },
        async countRows() {
          throw new Error('database down');
        },
        async readCount() {
          throw new Error('database down');
        },
        async listKeys() {
          throw new Error('database down');
        },
      });
      const response = await POST(makeRequest(validBody({ email: 'storing@example.test' }), '203.0.113.60'));
      const data = await readJson(response);
      assert(response.status === 503, 'databasestoring gaf geen 503');
      assert((data.error || '').includes('support@seniorease.nl'), 'databasestoring mist supportadres');
      assert(mailCalls.length === 0, 'databasestoring verstuurde mail');
      results.push('databasestoring');
    }

    // Mailstoring
    await resetTable(pool);
    setHerroepenLimitStoreForTests(store);
    {
      mailShouldFail = true;
      mailCalls.length = 0;
      const response = await POST(makeRequest(validBody({ email: 'mailstoring@example.test' }), '203.0.113.61'));
      const data = await readJson(response);
      assert(response.status === 503, 'mailstoring gaf geen 503');
      assert((data.error || '').includes('support@seniorease.nl'), 'mailstoring mist supportadres');
      assert(mailCalls.length >= 1, 'mailstoring probeerde geen verzending');
      mailShouldFail = false;
      results.push('mailstoring');
    }

    // Ontbrekende tabel
    {
      mailCalls.length = 0;
      await pool.query('DROP TABLE lesmateriaal_herroepen_limits');
      setHerroepenLimitStoreForTests(store);
      const response = await POST(makeRequest(validBody({ email: 'geentabel@example.test' }), '203.0.113.62'));
      const data = await readJson(response);
      assert(response.status === 503, 'ontbrekende tabel gaf geen 503');
      assert((data.error || '').includes('support@seniorease.nl'), 'ontbrekende tabel mist supportadres');
      assert(mailCalls.length === 0, 'ontbrekende tabel verstuurde mail');
      await pool.query(migration);
      results.push('ontbrekende-tabel');
    }

    console.log(`HERROEPEN_PROTECT_DB_OK ${results.join(',')}`);
  } finally {
    setHerroepenLimitStoreForTests(null);
    globalThis.fetch = originalFetch;
    await pool.end();
  }
}

main().catch((err) => {
  globalThis.fetch = originalFetch;
  setHerroepenLimitStoreForTests(null);
  console.error(err);
  process.exit(1);
});
