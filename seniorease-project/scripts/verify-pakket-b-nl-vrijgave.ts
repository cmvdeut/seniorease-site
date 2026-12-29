import { createHash } from 'crypto';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import {
  PAKKET_B_AR_NL_FILE_ID,
  PAKKET_B_AR_NL_PRICE_ENV,
  PAKKET_B_AR_NL_PRIJS,
  PAKKET_B_AR_NL_REFERENCE,
  PAKKET_B_AR_NL_ZIP_FILENAME,
  PAKKET_B_AR_NL_ZIP_SHA256,
  PAKKET_B_COMBINATIE_PRICE_ENV,
  PAKKET_B_COMBINATIE_PRIJS,
  PAKKET_B_COMBINATIE_REFERENCE,
  PAKKET_B_NL_FILE_ID,
  PAKKET_B_NL_PRICE_ENV,
  PAKKET_B_NL_PRIJS,
  PAKKET_B_NL_REFERENCE,
  PAKKET_B_NL_ZIP_FILENAME,
  PAKKET_B_NL_ZIP_SHA256,
  isBlockedPakketBReference,
  isPakketBArNlSalesEnabled,
  isPakketBCheckoutBlocked,
  isPakketBCombinatieSalesEnabled,
  isPakketBNlSalesEnabled,
} from '../lib/pakket-b-zelfredzaamheid';
import {
  resolveCheckoutCatalogEntry,
  resolveFulfillmentCatalogEntry,
} from '../lib/lesmateriaal-checkout-catalog';
import { resolveOrderFromClientReferenceId } from '../lib/lesmateriaal-order-resolve';
import { downloadUrlForOrderAsset } from '../lib/lesmateriaal-fulfillment';
import { BASISBUNDEL_AG_PRIJS, BASISBUNDEL_AG_REFERENCE } from '../lib/lesmateriaal-bundle-slugs';

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const salesExpected = process.env.PAKKET_B_EXPECT_SALES === '1';
const email = 'koper@example.test';

assert(isPakketBNlSalesEnabled() === salesExpected, 'NL-verkoopvlag wijkt af');
assert(isPakketBArNlSalesEnabled() === salesExpected, 'AR-NL-verkoopvlag wijkt af');
assert(isPakketBCombinatieSalesEnabled() === salesExpected, 'combinatie-verkoopvlag wijkt af');

assert(isBlockedPakketBReference('pakket_b_ar_nl'), 'alias AR moet dicht blijven');
assert(isBlockedPakketBReference('pakket_b_combinatie'), 'alias combinatie moet dicht blijven');
assert(!isBlockedPakketBReference(PAKKET_B_NL_REFERENCE), 'NL-levering mag niet geblokkeerd zijn');
assert(!isBlockedPakketBReference(PAKKET_B_AR_NL_REFERENCE), 'AR-NL-levering mag niet geblokkeerd zijn');
assert(
  !isBlockedPakketBReference(PAKKET_B_COMBINATIE_REFERENCE),
  'combinatielevering mag niet geblokkeerd zijn',
);

const products = [
  {
    ref: PAKKET_B_NL_REFERENCE,
    price: PAKKET_B_NL_PRIJS,
    env: PAKKET_B_NL_PRICE_ENV,
    kind: 'pakket_b_nl',
    files: [PAKKET_B_NL_FILE_ID],
  },
  {
    ref: PAKKET_B_AR_NL_REFERENCE,
    price: PAKKET_B_AR_NL_PRIJS,
    env: PAKKET_B_AR_NL_PRICE_ENV,
    kind: 'pakket_b_ar_nl',
    files: [PAKKET_B_AR_NL_FILE_ID],
  },
  {
    ref: PAKKET_B_COMBINATIE_REFERENCE,
    price: PAKKET_B_COMBINATIE_PRIJS,
    env: PAKKET_B_COMBINATIE_PRICE_ENV,
    kind: 'pakket_b_combinatie',
    files: [PAKKET_B_NL_FILE_ID, PAKKET_B_AR_NL_FILE_ID],
  },
] as const;

for (const product of products) {
  const salesCatalog = resolveCheckoutCatalogEntry(product.ref);
  const fulfillmentCatalog = resolveFulfillmentCatalogEntry(product.ref);
  assert(fulfillmentCatalog?.amountEur === product.price, `${product.ref} leverprijs wijkt af`);
  assert(fulfillmentCatalog?.priceEnvKey === product.env, `${product.ref} prijsvariabele wijkt af`);
  assert(fulfillmentCatalog?.buyerType === 'organization', `${product.ref} blijft organisatielicentie`);

  if (salesExpected) {
    assert(salesCatalog?.referenceId === product.ref, `release 2 catalogus mist ${product.ref}`);
    assert(!isPakketBCheckoutBlocked(product.ref), `${product.ref} checkout is nog dicht`);
  } else {
    assert(salesCatalog === null, `release 1 catalogus mag ${product.ref} niet verkopen`);
    assert(isPakketBCheckoutBlocked(product.ref), `release 1 checkout moet ${product.ref} weigeren`);
  }

  const order = resolveOrderFromClientReferenceId(product.ref, email);
  assert(order?.kind === product.kind, `betaalde bestelling ${product.ref} is niet leverbaar`);
  assert(order?.price === product.price, `leverprijs ${product.ref} wijkt af`);
  assert(order?.assets.length === product.files.length, `${product.ref} levert niet de juiste ZIP’s`);
  product.files.forEach((fileId, index) => {
    assert(order?.assets[index]?.fileId === fileId, `${product.ref} downloadcode wijkt af`);
  });
}

const basis = resolveFulfillmentCatalogEntry(BASISBUNDEL_AG_REFERENCE);
assert(basis?.amountEur === BASISBUNDEL_AG_PRIJS, 'A–G blijft €149');
assert(resolveOrderFromClientReferenceId('pakket_b_ar_nl', email) === null, 'alias mag niet leveren');
assert(
  resolveOrderFromClientReferenceId('pakket_b_combinatie', email) === null,
  'alias combinatie mag niet leveren',
);

const comboNlUrl = downloadUrlForOrderAsset(
  'https://www.seniorease.nl',
  'token',
  'pakket_b_combinatie',
  PAKKET_B_NL_FILE_ID,
);
const comboArUrl = downloadUrlForOrderAsset(
  'https://www.seniorease.nl',
  'token',
  'pakket_b_combinatie',
  PAKKET_B_AR_NL_FILE_ID,
);
assert(comboNlUrl.includes('/api/lesmateriaal/pakket-b-nl-download'), 'combinatie mist NL-downloadroute');
assert(
  comboArUrl.includes('/api/lesmateriaal/pakket-b-ar-nl-download'),
  'combinatie mist AR-NL-downloadroute',
);

function zipHash(filename: string): string {
  const zipPath = resolve(
    __dirname,
    '../private/lesmateriaal-downloads/pakket-b-zelfredzaamheid',
    filename,
  );
  return createHash('sha256').update(readFileSync(zipPath)).digest('hex');
}

assert(zipHash(PAKKET_B_NL_ZIP_FILENAME) === PAKKET_B_NL_ZIP_SHA256, 'NL-P1.0-ZIP hash wijkt af');
assert(zipHash(PAKKET_B_AR_NL_ZIP_FILENAME) === PAKKET_B_AR_NL_ZIP_SHA256, 'AR-NL-P1.0-ZIP hash wijkt af');

console.log(
  `PAKKET_B_VIER_PRODUCTEN_OK sales=${salesExpected} fulfillment=nl+ar+combinatie zip=ok`,
);
