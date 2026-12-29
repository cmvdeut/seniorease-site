import { createHash } from 'crypto';
import { getNeonSql, isNeonConfigured } from '@/lib/db/neon';

export const HERROEPEN_LIMITS = {
  ipMax: 5,
  ipWindowSec: 15 * 60,
  emailMax: 3,
  emailWindowSec: 60 * 60,
  globalMax: 20,
  globalWindowSec: 24 * 60 * 60,
  minFillMs: 3000,
} as const;

export const HERROEPEN_LIMIT_LOCK = 87291001;
export const HERROEPEN_GLOBAL_KEY = 'global:herroepen';

export const HERROEPEN_RESERVE_SQL = `
WITH current AS (
  SELECT
    COALESCE((SELECT hit_count FROM lesmateriaal_herroepen_limits WHERE bucket_key = $1), 0) AS ip_count,
    COALESCE((SELECT hit_count FROM lesmateriaal_herroepen_limits WHERE bucket_key = $2), 0) AS email_count,
    COALESCE((SELECT hit_count FROM lesmateriaal_herroepen_limits WHERE bucket_key = $3), 0) AS global_count
),
decision AS (
  SELECT
    ip_count,
    email_count,
    global_count,
    CASE
      WHEN global_count >= $4 THEN 'blocked_global'
      WHEN ip_count >= $5 THEN 'blocked_ip'
      WHEN email_count >= $6 THEN 'blocked_email'
      ELSE 'allowed'
    END AS status
  FROM current
),
ip_write AS (
  INSERT INTO lesmateriaal_herroepen_limits (bucket_key, hit_count, reset_at)
  SELECT $1, 1, now() + ($7::text || ' seconds')::interval
  FROM decision
  WHERE status IN ('allowed', 'blocked_ip')
  ON CONFLICT (bucket_key) DO UPDATE
    SET hit_count = lesmateriaal_herroepen_limits.hit_count + 1
  RETURNING hit_count
),
email_write AS (
  INSERT INTO lesmateriaal_herroepen_limits (bucket_key, hit_count, reset_at)
  SELECT $2, 1, now() + ($8::text || ' seconds')::interval
  FROM decision
  WHERE status IN ('allowed', 'blocked_email')
  ON CONFLICT (bucket_key) DO UPDATE
    SET hit_count = lesmateriaal_herroepen_limits.hit_count + 1
  RETURNING hit_count
),
global_write AS (
  INSERT INTO lesmateriaal_herroepen_limits (bucket_key, hit_count, reset_at)
  SELECT $3, 1, now() + ($9::text || ' seconds')::interval
  FROM decision
  WHERE status = 'allowed'
  ON CONFLICT (bucket_key) DO UPDATE
    SET hit_count = lesmateriaal_herroepen_limits.hit_count + 1
  RETURNING hit_count
)
SELECT
  d.status,
  d.ip_count,
  d.email_count,
  d.global_count,
  (SELECT COUNT(*)::int FROM ip_write) AS ip_written,
  (SELECT COUNT(*)::int FROM email_write) AS email_written,
  (SELECT COUNT(*)::int FROM global_write) AS global_written
FROM decision d
`;

export const HERROEPEN_PURGE_SQL = `
WITH deleted AS (
  DELETE FROM lesmateriaal_herroepen_limits
  WHERE reset_at <= now()
  RETURNING bucket_key
)
SELECT COUNT(*)::int AS removed FROM deleted
`;

export type HerroepenLimitStatus =
  | 'allowed'
  | 'blocked_ip'
  | 'blocked_email'
  | 'blocked_global';

export type HerroepenReserveResult = {
  status: HerroepenLimitStatus;
  ipCount: number;
  emailCount: number;
  globalCount: number;
};

export type HerroepenLimitStore = {
  reserve: (params: { ipKey: string; emailKey: string }) => Promise<HerroepenReserveResult>;
  purgeExpired: () => Promise<number>;
  countRows: () => Promise<number>;
  readCount: (key: string) => Promise<number>;
  listKeys: () => Promise<string[]>;
};

export type HerroepenProtectDecision =
  | { ok: true }
  | { ok: false; status: 400 | 429 | 503; error: string; silentOk?: boolean };

const SUPPORT_FALLBACK = 'Mail uw verzoek naar support@seniorease.nl.';

let testStore: HerroepenLimitStore | null = null;

export function setHerroepenLimitStoreForTests(store: HerroepenLimitStore | null): void {
  testStore = store;
}

function nextReset(nowMs: number, windowSec: number): number {
  return nowMs + windowSec * 1000;
}

export function createMemoryHerroepenLimitStore(): HerroepenLimitStore {
  const rows = new Map<string, { count: number; resetAtMs: number }>();
  let chain = Promise.resolve();

  const serialize = <T>(fn: () => T): Promise<T> => {
    const run = chain.then(fn);
    chain = run.then(
      () => undefined,
      () => undefined,
    );
    return run;
  };

  const purgeUnlocked = (nowMs: number) => {
    let removed = 0;
    for (const [key, row] of rows) {
      if (row.resetAtMs <= nowMs) {
        rows.delete(key);
        removed += 1;
      }
    }
    return removed;
  };

  const liveCount = (key: string, nowMs: number) => {
    const row = rows.get(key);
    if (!row || row.resetAtMs <= nowMs) return 0;
    return row.count;
  };

  const bump = (key: string, windowSec: number, nowMs: number) => {
    const current = liveCount(key, nowMs);
    const existing = rows.get(key);
    rows.set(key, {
      count: current + 1,
      resetAtMs: current === 0 || !existing ? nextReset(nowMs, windowSec) : existing.resetAtMs,
    });
  };

  return {
    reserve({ ipKey, emailKey }) {
      return serialize(() => {
        const nowMs = Date.now();
        purgeUnlocked(nowMs);
        const ipCount = liveCount(ipKey, nowMs);
        const emailCount = liveCount(emailKey, nowMs);
        const globalCount = liveCount(HERROEPEN_GLOBAL_KEY, nowMs);
        if (globalCount >= HERROEPEN_LIMITS.globalMax) {
          return { status: 'blocked_global' as const, ipCount, emailCount, globalCount };
        }
        if (ipCount >= HERROEPEN_LIMITS.ipMax) {
          bump(ipKey, HERROEPEN_LIMITS.ipWindowSec, nowMs);
          return {
            status: 'blocked_ip' as const,
            ipCount: ipCount + 1,
            emailCount,
            globalCount,
          };
        }
        if (emailCount >= HERROEPEN_LIMITS.emailMax) {
          bump(emailKey, HERROEPEN_LIMITS.emailWindowSec, nowMs);
          return {
            status: 'blocked_email' as const,
            ipCount,
            emailCount: emailCount + 1,
            globalCount,
          };
        }
        bump(ipKey, HERROEPEN_LIMITS.ipWindowSec, nowMs);
        bump(emailKey, HERROEPEN_LIMITS.emailWindowSec, nowMs);
        bump(HERROEPEN_GLOBAL_KEY, HERROEPEN_LIMITS.globalWindowSec, nowMs);
        return {
          status: 'allowed' as const,
          ipCount: ipCount + 1,
          emailCount: emailCount + 1,
          globalCount: globalCount + 1,
        };
      });
    },
    purgeExpired() {
      return serialize(() => purgeUnlocked(Date.now()));
    },
    countRows() {
      return serialize(() => {
        purgeUnlocked(Date.now());
        return rows.size;
      });
    },
    readCount(key) {
      return serialize(() => liveCount(key, Date.now()));
    },
    listKeys() {
      return serialize(() => {
        purgeUnlocked(Date.now());
        return [...rows.keys()];
      });
    },
  };
}

function hashBucket(kind: string, value: string): string {
  const secret =
    process.env.LESMATERIAAL_DOWNLOAD_SECRET?.trim() ||
    process.env.STRIPE_WEBHOOK_SECRET?.trim() ||
    '';
  if (!secret) {
    throw new Error('Herroepen-limietgeheim ontbreekt');
  }
  return createHash('sha256').update(`${secret}\n${kind}\n${value}`, 'utf8').digest('hex');
}

export function herroepenIpBucketKey(ip: string): string {
  return `ip:${hashBucket('ip', ip)}`;
}

export function herroepenEmailBucketKey(email: string): string {
  return `email:${hashBucket('email', email)}`;
}

export function getHerroepenClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (forwarded) return forwarded;
  const realIp = headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return 'unknown';
}

export function inspectHerroepenAutomation(params: {
  website?: unknown;
  formStartedAt?: unknown;
  nowMs?: number;
}): HerroepenProtectDecision {
  const website = typeof params.website === 'string' ? params.website.trim() : '';
  if (website) {
    return { ok: false, status: 400, error: '', silentOk: true };
  }

  const started =
    typeof params.formStartedAt === 'number'
      ? params.formStartedAt
      : typeof params.formStartedAt === 'string'
        ? Number(params.formStartedAt)
        : NaN;
  const nowMs = params.nowMs ?? Date.now();
  if (!Number.isFinite(started) || nowMs - started < HERROEPEN_LIMITS.minFillMs) {
    return {
      ok: false,
      status: 400,
      error: `Het verzoek kon niet worden verzonden. ${SUPPORT_FALLBACK}`,
    };
  }
  return { ok: true };
}

type SqlRows = Array<Record<string, unknown>>;

export type HerroepenSqlTx = {
  query: (text: string, params?: unknown[]) => Promise<SqlRows>;
};

function asNumber(value: unknown): number {
  return Number(value ?? 0);
}

function asStatus(value: unknown): HerroepenLimitStatus {
  if (
    value === 'allowed' ||
    value === 'blocked_ip' ||
    value === 'blocked_email' ||
    value === 'blocked_global'
  ) {
    return value;
  }
  throw new Error('Herroepen-limiet gaf een onbekende status');
}

export function reserveSqlParams(ipKey: string, emailKey: string): unknown[] {
  return [
    ipKey,
    emailKey,
    HERROEPEN_GLOBAL_KEY,
    HERROEPEN_LIMITS.globalMax,
    HERROEPEN_LIMITS.ipMax,
    HERROEPEN_LIMITS.emailMax,
    String(HERROEPEN_LIMITS.ipWindowSec),
    String(HERROEPEN_LIMITS.emailWindowSec),
    String(HERROEPEN_LIMITS.globalWindowSec),
  ];
}

export function parseReserveRow(row: Record<string, unknown> | undefined): HerroepenReserveResult {
  if (!row) throw new Error('Herroepen-limiet gaf geen rij terug');
  return {
    status: asStatus(row.status),
    ipCount: asNumber(row.ip_count),
    emailCount: asNumber(row.email_count),
    globalCount: asNumber(row.global_count),
  };
}

export async function reserveHerroepenLimitsInSql(
  tx: HerroepenSqlTx,
  ipKey: string,
  emailKey: string,
): Promise<HerroepenReserveResult> {
  await tx.query('SELECT pg_advisory_xact_lock($1)', [HERROEPEN_LIMIT_LOCK]);
  await tx.query('DELETE FROM lesmateriaal_herroepen_limits WHERE reset_at <= now()');
  const rows = await tx.query(HERROEPEN_RESERVE_SQL, reserveSqlParams(ipKey, emailKey));
  return parseReserveRow(rows[0]);
}

export async function purgeExpiredHerroepenLimitsInSql(tx: HerroepenSqlTx): Promise<number> {
  await tx.query('SELECT pg_advisory_xact_lock($1)', [HERROEPEN_LIMIT_LOCK]);
  const rows = await tx.query(HERROEPEN_PURGE_SQL);
  return asNumber(rows[0]?.removed);
}

export function createSqlHerroepenLimitStore(
  withTx: <T>(fn: (tx: HerroepenSqlTx) => Promise<T>) => Promise<T>,
  query: (text: string, params?: unknown[]) => Promise<SqlRows>,
): HerroepenLimitStore {
  return {
    reserve({ ipKey, emailKey }) {
      return withTx((tx) => reserveHerroepenLimitsInSql(tx, ipKey, emailKey));
    },
    purgeExpired() {
      return withTx((tx) => purgeExpiredHerroepenLimitsInSql(tx));
    },
    async countRows() {
      await this.purgeExpired();
      const rows = await query('SELECT COUNT(*)::int AS n FROM lesmateriaal_herroepen_limits');
      return asNumber(rows[0]?.n);
    },
    async readCount(key) {
      const rows = await query(
        `SELECT COALESCE(
           (SELECT hit_count FROM lesmateriaal_herroepen_limits WHERE bucket_key = $1 AND reset_at > now()),
           0
         ) AS n`,
        [key],
      );
      return asNumber(rows[0]?.n);
    },
    async listKeys() {
      await this.purgeExpired();
      const rows = await query(
        'SELECT bucket_key FROM lesmateriaal_herroepen_limits ORDER BY bucket_key',
      );
      return rows.map((row) => String(row.bucket_key));
    },
  };
}

function createNeonHerroepenLimitStore(): HerroepenLimitStore {
  const sql = getNeonSql();

  return {
    async reserve({ ipKey, emailKey }) {
      const results = await sql.transaction((txn) => [
        txn`SELECT pg_advisory_xact_lock(${HERROEPEN_LIMIT_LOCK})`,
        txn`DELETE FROM lesmateriaal_herroepen_limits WHERE reset_at <= now()`,
        txn.query(HERROEPEN_RESERVE_SQL, reserveSqlParams(ipKey, emailKey)),
      ]);
      const rows = results[2] as SqlRows;
      return parseReserveRow(rows[0]);
    },
    async purgeExpired() {
      const results = await sql.transaction((txn) => [
        txn`SELECT pg_advisory_xact_lock(${HERROEPEN_LIMIT_LOCK})`,
        txn.query(HERROEPEN_PURGE_SQL, []),
      ]);
      return asNumber((results[1] as SqlRows)[0]?.removed);
    },
    async countRows() {
      await this.purgeExpired();
      const rows = (await sql`SELECT COUNT(*)::int AS n FROM lesmateriaal_herroepen_limits`) as SqlRows;
      return asNumber(rows[0]?.n);
    },
    async readCount(key) {
      const rows = (await sql`
        SELECT COALESCE(
          (SELECT hit_count FROM lesmateriaal_herroepen_limits WHERE bucket_key = ${key} AND reset_at > now()),
          0
        ) AS n
      `) as SqlRows;
      return asNumber(rows[0]?.n);
    },
    async listKeys() {
      await this.purgeExpired();
      const rows = (await sql`SELECT bucket_key FROM lesmateriaal_herroepen_limits ORDER BY bucket_key`) as SqlRows;
      return rows.map((row) => String(row.bucket_key));
    },
  };
}

function getStore(): HerroepenLimitStore {
  if (testStore) return testStore;
  if (!isNeonConfigured()) {
    throw new Error('Neon ontbreekt voor herroepen-limieten');
  }
  return createNeonHerroepenLimitStore();
}

export async function purgeExpiredHerroepenLimits(): Promise<number> {
  return getStore().purgeExpired();
}

export async function enforceHerroepenLimits(params: {
  ip: string;
  email: string;
}): Promise<HerroepenProtectDecision> {
  try {
    const reserved = await getStore().reserve({
      ipKey: herroepenIpBucketKey(params.ip),
      emailKey: herroepenEmailBucketKey(params.email),
    });
    if (reserved.status !== 'allowed') {
      return {
        ok: false,
        status: 429,
        error:
          'U heeft te vaak een herroepingsverzoek ingediend. Probeer het later opnieuw of mail uw verzoek naar support@seniorease.nl.',
      };
    }
    return { ok: true };
  } catch (err) {
    console.error('Herroepen-limietcontrole mislukt:', err);
    return {
      ok: false,
      status: 503,
      error: `Het formulier is tijdelijk niet beschikbaar. ${SUPPORT_FALLBACK}`,
    };
  }
}
