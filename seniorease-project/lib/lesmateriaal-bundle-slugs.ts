/**
 * Vaste pakketlijsten voor organisatiebundels.
 * Historische A–H-levering blijft bevroren, ook als het nieuwe aanbod A–G is.
 */

export const HISTORICAL_COMPLEET_AH_SLUGS = [
  'pakket-a',
  'pakket-b',
  'pakket-c',
  'pakket-d',
  'pakket-e',
  'pakket-f-computer',
  'pakket-g-telefoon',
  'pakket-h-ai',
] as const;

/** Nieuwe basisbundel: bestaande A–G, inclusief Computer & laptop — basis. Geen H, geen achtlessencursus. */
export const BASISBUNDEL_AG_SLUGS = [
  'pakket-a',
  'pakket-b',
  'pakket-c',
  'pakket-d',
  'pakket-e',
  'pakket-f-computer',
  'pakket-g-telefoon',
] as const;

export const BASISBUNDEL_AG_REFERENCE = 'basis_ag';
export const BASISBUNDEL_AG_PRIJS = 149;
export const BASISBUNDEL_AG_LABEL = 'Basisbundel A–G';
export const BASISBUNDEL_AG_PRICE_ENV = 'STRIPE_PRICE_BASIS_AG';
