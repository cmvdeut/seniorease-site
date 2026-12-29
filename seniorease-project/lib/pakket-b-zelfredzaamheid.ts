/**
 * Pakket B – Digitale zelfredzaamheid.
 * Apart van het vierlessenpakket pakket_pakket-b en van ChatGPT.
 * Geen Node fs/path: deze module mag in checkout-helpers belanden.
 */

import type { DownloadAsset, FulfillmentOrder } from '@/lib/lesmateriaal-fulfillment';
import { BASISBUNDEL_AG_REFERENCE } from '@/lib/lesmateriaal-bundle-slugs';

export const PAKKET_B_NL_REFERENCE = 'pakket_b_zelfredzaamheid_nl';
export const PAKKET_B_NL_PRIJS = 199;
export const PAKKET_B_NL_LABEL =
  'Pakket B – Digitale zelfredzaamheid — organisatielicentie Nederlands';
export const PAKKET_B_NL_PRICE_ENV = 'STRIPE_PRICE_PAKKET_B_ZELFREDZAAMHEID_NL';
export const PAKKET_B_NL_FILE_ID = 'pakket-b-zelfredzaamheid-nl';
export const PAKKET_B_NL_ZIP_FILENAME =
  'SeniorEase-Digitale-zelfredzaamheid-praktijklevering-NL-P1.0.zip';
export const PAKKET_B_NL_ZIP_SHA256 =
  '133f6ac6d4fc38954913054cc92e776b74271a5d0aeb0cbd6392727cb7973ed3';

export const PAKKET_B_AR_NL_REFERENCE = 'pakket_b_zelfredzaamheid_ar_nl';
export const PAKKET_B_AR_NL_PRIJS = 299;
export const PAKKET_B_AR_NL_LABEL =
  'Pakket B – Digitale zelfredzaamheid — organisatielicentie Arabisch-Nederlands';
export const PAKKET_B_AR_NL_PRICE_ENV = 'STRIPE_PRICE_PAKKET_B_ZELFREDZAAMHEID_AR_NL';
export const PAKKET_B_AR_NL_FILE_ID = 'pakket-b-zelfredzaamheid-ar-nl';
export const PAKKET_B_AR_NL_ZIP_FILENAME =
  'SeniorEase-Digitale-zelfredzaamheid-praktijklevering-AR-NL-P1.0.zip';
export const PAKKET_B_AR_NL_ZIP_SHA256 =
  'f9375e783432b6cd1d561165bb403cc1fb8f9871cf6a882558d016cd68a34727';

export const PAKKET_B_COMBINATIE_REFERENCE = 'pakket_b_zelfredzaamheid_combinatie';
export const PAKKET_B_COMBINATIE_PRIJS = 399;
export const PAKKET_B_COMBINATIE_LABEL =
  'Pakket B – Digitale zelfredzaamheid — organisatielicentie beide taaluitvoeringen';
export const PAKKET_B_COMBINATIE_PRICE_ENV =
  'STRIPE_PRICE_PAKKET_B_ZELFREDZAAMHEID_COMBINATIE';

export const PAKKET_B_NL_PRIVATE_DIR = 'pakket-b-zelfredzaamheid';

/**
 * Release 1: nieuwe verkoop van alle cursusuitvoeringen blijft dicht.
 * Levering van reeds betaalde bestellingen hangt niet van deze vlaggen af.
 */
export const PAKKET_B_NL_SALES_ENABLED = false;
export const PAKKET_B_AR_NL_SALES_ENABLED = false;
export const PAKKET_B_COMBINATIE_SALES_ENABLED = false;

/** Aliassen blijven dicht. Alleen de canonieke productcodes zijn geldig. */
export const PAKKET_B_BLOCKED_REFERENCES = [
  'pakket_b_ar_nl',
  'pakket_b_combinatie',
] as const;

export type PakketBCatalogKind =
  | 'pakket_b_nl'
  | 'pakket_b_ar_nl'
  | 'pakket_b_combinatie';

export function isPakketBNlReference(value: string | null | undefined): boolean {
  return value?.trim() === PAKKET_B_NL_REFERENCE;
}

export function isPakketBArNlReference(value: string | null | undefined): boolean {
  return value?.trim() === PAKKET_B_AR_NL_REFERENCE;
}

export function isPakketBCombinatieReference(
  value: string | null | undefined,
): boolean {
  return value?.trim() === PAKKET_B_COMBINATIE_REFERENCE;
}

export function isPakketBCourseReference(value: string | null | undefined): boolean {
  return (
    isPakketBNlReference(value) ||
    isPakketBArNlReference(value) ||
    isPakketBCombinatieReference(value)
  );
}

export function isPakketBNlSalesEnabled(): boolean {
  return PAKKET_B_NL_SALES_ENABLED;
}

export function isPakketBArNlSalesEnabled(): boolean {
  return PAKKET_B_AR_NL_SALES_ENABLED;
}

export function isPakketBCombinatieSalesEnabled(): boolean {
  return PAKKET_B_COMBINATIE_SALES_ENABLED;
}

export function isPakketBSalesEnabled(): boolean {
  return PAKKET_B_NL_SALES_ENABLED;
}

function salesEnabledForReference(ref: string): boolean {
  if (ref === PAKKET_B_NL_REFERENCE) return PAKKET_B_NL_SALES_ENABLED;
  if (ref === PAKKET_B_AR_NL_REFERENCE) return PAKKET_B_AR_NL_SALES_ENABLED;
  if (ref === PAKKET_B_COMBINATIE_REFERENCE) return PAKKET_B_COMBINATIE_SALES_ENABLED;
  return false;
}

/** Onbekende of alias-referenties blijven dicht voor levering. */
export function isBlockedPakketBReference(value: string | null | undefined): boolean {
  const ref = value?.trim().toLowerCase() ?? '';
  if (!ref) return false;
  if ((PAKKET_B_BLOCKED_REFERENCES as readonly string[]).includes(ref)) return true;
  if (!ref.includes('zelfredzaamheid')) return false;
  return !isPakketBCourseReference(value);
}

/** Nieuwe checkout: alleen als de eigen verkoopvlag aan staat. */
export function isPakketBCheckoutBlocked(value: string | null | undefined): boolean {
  const ref = value?.trim() ?? '';
  if (!ref) return false;
  if (isBlockedPakketBReference(ref)) return true;
  if (isPakketBCourseReference(ref) && !salesEnabledForReference(ref)) return true;
  return ref.toLowerCase().includes('zelfredzaamheid') && !isPakketBCourseReference(ref);
}

export function isProductSpecificSessionsReference(
  value: string | null | undefined,
): boolean {
  const ref = value?.trim() ?? '';
  return isPakketBCourseReference(ref) || ref === BASISBUNDEL_AG_REFERENCE;
}

export function pakketBNlAsset(): DownloadAsset {
  return {
    fileId: PAKKET_B_NL_FILE_ID,
    relativePath: `${PAKKET_B_NL_PRIVATE_DIR}/${PAKKET_B_NL_ZIP_FILENAME}`,
    label: 'Download ZIP — Digitale zelfredzaamheid NL-P1.0',
  };
}

export function pakketBArNlAsset(): DownloadAsset {
  return {
    fileId: PAKKET_B_AR_NL_FILE_ID,
    relativePath: `${PAKKET_B_NL_PRIVATE_DIR}/${PAKKET_B_AR_NL_ZIP_FILENAME}`,
    label: 'Download ZIP — Digitale zelfredzaamheid AR-NL-P1.0',
  };
}

export function findPakketBNlAssetByFileId(fileId: string): DownloadAsset | null {
  if (fileId !== PAKKET_B_NL_FILE_ID) return null;
  return pakketBNlAsset();
}

export function findPakketBArNlAssetByFileId(fileId: string): DownloadAsset | null {
  if (fileId !== PAKKET_B_AR_NL_FILE_ID) return null;
  return pakketBArNlAsset();
}

export function pakketBNlDownloadFilename(fileId: string): string | null {
  return fileId === PAKKET_B_NL_FILE_ID ? PAKKET_B_NL_ZIP_FILENAME : null;
}

export function pakketBArNlDownloadFilename(fileId: string): string | null {
  return fileId === PAKKET_B_AR_NL_FILE_ID ? PAKKET_B_AR_NL_ZIP_FILENAME : null;
}

export function resolvePakketBFulfillmentCatalog(referenceId: string): {
  referenceId: string;
  productLabel: string;
  amountEur: number;
  priceEnvKey: string;
  kind: PakketBCatalogKind;
} | null {
  const ref = referenceId.trim();
  if (ref === PAKKET_B_NL_REFERENCE) {
    return {
      referenceId: ref,
      productLabel: PAKKET_B_NL_LABEL,
      amountEur: PAKKET_B_NL_PRIJS,
      priceEnvKey: PAKKET_B_NL_PRICE_ENV,
      kind: 'pakket_b_nl',
    };
  }
  if (ref === PAKKET_B_AR_NL_REFERENCE) {
    return {
      referenceId: ref,
      productLabel: PAKKET_B_AR_NL_LABEL,
      amountEur: PAKKET_B_AR_NL_PRIJS,
      priceEnvKey: PAKKET_B_AR_NL_PRICE_ENV,
      kind: 'pakket_b_ar_nl',
    };
  }
  if (ref === PAKKET_B_COMBINATIE_REFERENCE) {
    return {
      referenceId: ref,
      productLabel: PAKKET_B_COMBINATIE_LABEL,
      amountEur: PAKKET_B_COMBINATIE_PRIJS,
      priceEnvKey: PAKKET_B_COMBINATIE_PRICE_ENV,
      kind: 'pakket_b_combinatie',
    };
  }
  return null;
}

export function resolvePakketBNlFulfillmentOrder(
  raw: string | null | undefined,
  email: string,
): FulfillmentOrder | null {
  return resolvePakketBFulfillmentOrder(raw, email);
}

export function resolvePakketBFulfillmentOrder(
  raw: string | null | undefined,
  email: string,
): FulfillmentOrder | null {
  const trimmed = email.trim().toLowerCase();
  if (!trimmed.includes('@')) return null;
  const catalog = resolvePakketBFulfillmentCatalog(raw?.trim() ?? '');
  if (!catalog) return null;

  const assets =
    catalog.kind === 'pakket_b_nl'
      ? [pakketBNlAsset()]
      : catalog.kind === 'pakket_b_ar_nl'
        ? [pakketBArNlAsset()]
        : [pakketBNlAsset(), pakketBArNlAsset()];

  return {
    kind: catalog.kind,
    email: trimmed,
    label: catalog.productLabel,
    price: catalog.amountEur,
    assets,
  };
}
