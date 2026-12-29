/**
 * Publieke productnamen en taaluitvoeringen.
 *
 * Alleen voor weergave. Interne productcodes, URL's, checkoutlabels, Stripe-namen,
 * levermails en bestandsnamen blijven ongewijzigd in hun eigen modules.
 */

export const NAAM_COMPUTER_BASIS = 'Computer & laptop – basis';
export const NAAM_TELEFOON_BASIS = 'Telefoon & tablet – basis';
export const NAAM_ZELFREDZAAMHEID = 'Digitale zelfredzaamheid – Computergebruik';
export const NAAM_BASISBUNDEL = 'Complete basisbundel';
export const NAAM_AI_DAGELIJKS = 'AI in het dagelijks leven';

/** Eén vaste formulering voor alle organisatieproducten. Inhoud van de licentie verandert niet. */
export const LICENTIE_ORGANISATIE = 'Organisatielicentie voor één locatie.';
export const LICENTIE_EIGEN_GEBRUIK = 'Voor eigen gebruik of één lesgroep.';

/**
 * Taaluitvoeringen. Een nieuwe taal is één regel hier en een taalcode bij het product.
 * Het patroon voor tweetalig materiaal is "[taal] + Nederlands".
 */
export const TAALUITVOERINGEN = {
  nl: { kort: 'Nederlands', lang: 'Lesmateriaal in het Nederlands' },
  'ar-nl': {
    kort: 'Arabisch + Nederlands',
    lang: 'Tweetalig – groot Arabisch, daaronder Nederlands',
  },
} as const;

export type Taaluitvoering = keyof typeof TAALUITVOERINGEN;

export const TAALUITVOERING_VOLGORDE: Taaluitvoering[] = ['nl', 'ar-nl'];

/** Publieke taallabels op kaarten en productpagina’s. De producttitel blijft zonder taal. */
export const TAAL_LABEL = {
  nl: 'Nederlands',
  tweetalig: 'Tweetalig – Arabisch + Nederlands',
  beide: 'Beide taaluitvoeringen',
} as const;

/** Arabische schrijfwijze voor directe herkenning door Arabischtalige bezoekers. */
export const ARABISCH_SCHRIJFWIJZE = 'العربية';

export type TaalLabelSoort = keyof typeof TAAL_LABEL;

export type TaalLabelGegevens = {
  soort: TaalLabelSoort;
  tekst: string;
  toonArabisch: boolean;
};

/** Extra talen naast Nederlands. Leeg als het product alleen Nederlands is. */
export function extraTalen(talen: readonly Taaluitvoering[]): Taaluitvoering[] {
  return talen.filter((taal) => taal !== 'nl');
}

export function isMeertaligAanbod(talen: readonly Taaluitvoering[]): boolean {
  return extraTalen(talen).length > 0 || talen.length > 1;
}

export function taalLabelSoort(talen: readonly Taaluitvoering[]): TaalLabelSoort {
  if (talen.includes('nl') && talen.includes('ar-nl')) return 'beide';
  if (talen.includes('ar-nl')) return 'tweetalig';
  return 'nl';
}

export function taalLabelVoorTalen(talen: readonly Taaluitvoering[]): TaalLabelGegevens {
  const soort = taalLabelSoort(talen);
  return {
    soort,
    tekst: TAAL_LABEL[soort],
    // Alleen bij de tweetalige uitvoering; bij "Beide" zou Arabisch alleen misleiden.
    toonArabisch: soort === 'tweetalig',
  };
}

export function meertaligeMarkerTekst(talen: readonly Taaluitvoering[]): string | null {
  if (!isMeertaligAanbod(talen)) return null;
  return taalLabelVoorTalen(talen).tekst;
}

/**
 * Weergavenaam van een themapakket, zonder dubbele letter.
 * Op de website steeds een kort streepje (–); de interne titel in lesmateriaal-data blijft ongewijzigd.
 */
export function themapakketNaam(pakket: { slug: string; title: string }): string {
  if (pakket.slug === 'pakket-a') return NAAM_TELEFOON_BASIS;
  if (pakket.slug === 'pakket-b') return NAAM_COMPUTER_BASIS;
  if (pakket.slug === 'pakket-h-ai') return NAAM_AI_DAGELIJKS;
  return pakket.title.replace(/ — /g, ' – ');
}

/** Korte aanduiding boven de naam. Het vierlessenpakket krijgt geen letter, om verwarring met de achtlessencursus te voorkomen. */
export function themapakketLabel(pakket: { slug: string; code: string }): string {
  if (pakket.slug === 'pakket-b') return 'Themapakket';
  return `Themapakket ${pakket.code}`;
}
