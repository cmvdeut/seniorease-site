/**
 * Officiële bedrijfsgegevens SeniorEase / EaseWorks.
 * Geen woon-/straatadres hier publiceren zonder expliciet akkoord.
 * Geen telefoonnummer op de website. Contact loopt via e-mail.
 */

export const COMPANY = {
  legalName: 'EaseWorks',
  brandName: 'SeniorEase',
  kvk: '42201315',
  city: 'Leimuiden',
  region: 'Zuid-Holland',
  /** Alleen publiceren als gevuld — geen fictief nummer. */
  btwId: 'NL05581413B67',
  emailGeneral: 'info@seniorease.nl',
  emailSupport: 'support@seniorease.nl',
  siteUrl: 'https://www.seniorease.nl',
} as const;

/** Vaste merkformulering — overal dezelfde zin gebruiken. */
export function companyBrandLine(): string {
  return `${COMPANY.brandName} is een merk van ${COMPANY.legalName}.`;
}

export function companyLocationLine(): string {
  return `${COMPANY.city}, ${COMPANY.region}`;
}

export function companyFooterLine(): string {
  return `${COMPANY.brandName} is een merk van ${COMPANY.legalName} · KvK ${COMPANY.kvk} · ${companyLocationLine()}`;
}

export function companyBtwLine(): string | null {
  const id = COMPANY.btwId?.trim();
  return id ? `Btw-id: ${id}` : null;
}
