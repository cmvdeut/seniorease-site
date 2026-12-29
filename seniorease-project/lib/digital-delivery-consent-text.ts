/**
 * Client-veilige consentteksten (geen Node crypto).
 * Versie verhogen wanneer de checkbox-tekst juridisch wijzigt.
 */

export const DIGITAL_CONSENT_VERSION = '2026-12-27-v2';

export const DIGITAL_CONSENT_CONSUMER_DIRECT =
  'Ik verzoek SeniorEase om de digitale inhoud direct na betaling beschikbaar te stellen, vóór het einde van mijn bedenktijd van 14 dagen, en stem daarmee uitdrukkelijk in.';

export const DIGITAL_CONSENT_CONSUMER_WITHDRAWAL =
  'Ik begrijp dat mijn herroepingsrecht vervalt zodra SeniorEase met de levering van de digitale inhoud begint.';

export const DIGITAL_CONSENT_BUSINESS =
  'Ik bestel namens de organisatie die ik vertegenwoordig en ben bevoegd om deze bestelling te plaatsen. Ik ga akkoord met de algemene voorwaarden en de licentievoorwaarden voor dit product en met levering van de digitale inhoud direct na betaling.';

export const DIGITAL_CONSENT_TERMS_LABEL =
  'Ik ga akkoord met de algemene voorwaarden en de licentievoorwaarden voor dit product.';

export type ConsentBuyerType = 'consumer' | 'organization';

export type ConsentDeclarations = {
  consumerDirect?: boolean;
  consumerWithdrawal?: boolean;
  terms?: boolean;
  business?: boolean;
};

export const EMPTY_CONSENT_DECLARATIONS: ConsentDeclarations = {
  consumerDirect: false,
  consumerWithdrawal: false,
  terms: false,
  business: false,
};

/** Vastgelegde tekst per kooptype. Nooit uit de browser overnemen. */
export function consentTextForBuyerType(buyerType: ConsentBuyerType): string {
  if (buyerType === 'organization') return DIGITAL_CONSENT_BUSINESS;
  return [
    DIGITAL_CONSENT_CONSUMER_DIRECT,
    DIGITAL_CONSENT_CONSUMER_WITHDRAWAL,
    DIGITAL_CONSENT_TERMS_LABEL,
  ].join('\n');
}

export function declarationsComplete(
  buyerType: ConsentBuyerType,
  declarations: ConsentDeclarations | null | undefined,
): boolean {
  const d = declarations ?? {};
  if (buyerType === 'organization') return d.business === true;
  return d.consumerDirect === true && d.consumerWithdrawal === true && d.terms === true;
}

export function parseConsentDeclarations(value: unknown): ConsentDeclarations {
  if (!value || typeof value !== 'object') return {};
  const raw = value as Record<string, unknown>;
  return {
    consumerDirect: raw.consumerDirect === true,
    consumerWithdrawal: raw.consumerWithdrawal === true,
    terms: raw.terms === true,
    business: raw.business === true,
  };
}

/** Oude enkele checkboxtekst blijft beschikbaar voor bestaande controles. */
export const DIGITAL_CONSENT_CHECKBOX_LABEL = DIGITAL_CONSENT_CONSUMER_DIRECT;

export const DIGITAL_CONSENT_ORG_NOTE =
  'Koopt u als organisatie of onderneming? Dan geldt het herroepingsrecht voor consumenten mogelijk niet. Wettelijke rechten bij gebrekkige digitale producten blijven bestaan.';

export const DIGITAL_CONSENT_EMAIL_CONFIRMATION_CONSUMER = [
  'U heeft vóór betaling verklaard:',
  DIGITAL_CONSENT_CONSUMER_DIRECT,
  DIGITAL_CONSENT_CONSUMER_WITHDRAWAL,
  DIGITAL_CONSENT_TERMS_LABEL,
  'U heeft 14 dagen bedenktijd, tenzij het herroepingsrecht is vervallen doordat de levering met uw instemming is begonnen.',
  'Wilt u herroepen waar dat recht nog geldt? Gebruik het modelformulier of de online herroepingsfunctie op https://www.seniorease.nl/herroepen.',
  'Hulp bij download: support@seniorease.nl.',
].join(' ');

export const DIGITAL_CONSENT_EMAIL_CONFIRMATION_BUSINESS = [
  'U heeft vóór betaling verklaard:',
  DIGITAL_CONSENT_BUSINESS,
  'Wettelijke rechten bij gebrekkige digitale producten blijven bestaan.',
  'Hulp bij download: support@seniorease.nl.',
].join(' ');

export const DIGITAL_CONSENT_EMAIL_CONFIRMATION =
  DIGITAL_CONSENT_EMAIL_CONFIRMATION_CONSUMER;

export function consentEmailConfirmationForBuyerType(
  buyerType: ConsentBuyerType | null | undefined,
  storedText?: string | null,
): string {
  const declarations = storedText?.trim()
    ? `U heeft vóór betaling verklaard: ${storedText.trim().replace(/\n+/g, ' ')}`
    : null;
  if (buyerType === 'organization') {
    return [
      declarations ?? `U heeft vóór betaling verklaard: ${DIGITAL_CONSENT_BUSINESS}`,
      'Wettelijke rechten bij gebrekkige digitale producten blijven bestaan.',
      'Hulp bij download: support@seniorease.nl.',
    ].join(' ');
  }
  return [
    declarations ??
      `U heeft vóór betaling verklaard: ${DIGITAL_CONSENT_CONSUMER_DIRECT} ${DIGITAL_CONSENT_CONSUMER_WITHDRAWAL} ${DIGITAL_CONSENT_TERMS_LABEL}`,
    'U heeft 14 dagen bedenktijd, tenzij het herroepingsrecht is vervallen doordat de levering met uw instemming is begonnen.',
    'Wilt u herroepen waar dat recht nog geldt? Gebruik het modelformulier of de online herroepingsfunctie op https://www.seniorease.nl/herroepen.',
    'Hulp bij download: support@seniorease.nl.',
  ].join(' ');
}
