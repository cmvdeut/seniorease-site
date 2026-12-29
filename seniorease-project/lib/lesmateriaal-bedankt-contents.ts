/**
 * Inhoud voor “Wat zit erin?” op de bedankpagina.
 * Fail-safe: bij ontbrekende orderstatus géén pakket-default.
 */

export type BedanktContentsKind =
  | 'chatgpt'
  | 'compleet'
  | 'basis_ag'
  | 'pakket_b_nl'
  | 'pakket_b_ar_nl'
  | 'pakket_b_combinatie'
  | 'los'
  | 'pakket'
  | 'unknown';

export type BedanktContentsInput = {
  orderKind?: string | null;
  orderStatus?: string | null;
  localProductType?: string | null;
  hasChatgptLocalSession?: boolean;
};

const KNOWN_KINDS = new Set<BedanktContentsKind>([
  'chatgpt',
  'compleet',
  'basis_ag',
  'pakket_b_nl',
  'pakket_b_ar_nl',
  'pakket_b_combinatie',
  'los',
  'pakket',
]);

export function resolveBedanktContentsKind(
  input: BedanktContentsInput,
): BedanktContentsKind {
  const orderKind = input.orderKind?.trim();
  if (orderKind && KNOWN_KINDS.has(orderKind as BedanktContentsKind)) {
    return orderKind as BedanktContentsKind;
  }

  const local = input.localProductType?.trim();
  if (local === 'los' || local === 'compleet' || local === 'pakket') {
    return local;
  }

  if (input.hasChatgptLocalSession) {
    return 'chatgpt';
  }

  // Geen order.kind en geen betrouwbare lokale sessie → nooit pakket aannemen.
  return 'unknown';
}

export function bedanktContentsBullets(
  kind: BedanktContentsKind,
  options?: { lessonLabel?: string | null },
): string[] {
  switch (kind) {
    case 'chatgpt':
      return [
        'Het complete lespakket Praktisch werken met ChatGPT (ZIP)',
        '8 lessen: draaiboeken, beamer, deelnemersmateriaal en afdruklijsten',
        'Startklaar, stappenkaarten, Hulp bij vastlopen en Mijn 6 AI-regels',
      ];
    case 'compleet':
      return [
        'Alle themapakketten A–H (draaiboeken + oefentaken)',
        'Begeleidersgids en printrechten voor uw organisatie',
        'Beamer-PDF waar beschikbaar',
      ];
    case 'basis_ag':
      return [
        'Themapakketten A–G, inclusief Computer & laptop — basis',
        'Locatielicentie en printrechten voor uw organisatie',
        'De nieuwe achtlessencursus Digitale zelfredzaamheid zit niet in deze bundel',
      ];
    case 'pakket_b_nl':
      return [
        'De Nederlandse cursus Digitale zelfredzaamheid (ZIP, NL-P1.0)',
        'Acht lessen: Start hier, draaiboeken, beamer en deelnemersmateriaal',
        'Open na het uitpakken eerst Start hier',
      ];
    case 'pakket_b_ar_nl':
      return [
        'De Arabisch-Nederlandse cursus Digitale zelfredzaamheid (ZIP, AR-NL-P1.0)',
        'Acht lessen: Start hier, draaiboeken, beamer en deelnemersmateriaal',
        'Open na het uitpakken eerst Start hier',
      ];
    case 'pakket_b_combinatie':
      return [
        'Beide taaluitvoeringen van Digitale zelfredzaamheid (ZIP NL-P1.0 en ZIP AR-NL-P1.0)',
        'Acht lessen in het Nederlands en dezelfde acht lessen tweetalig',
        'Open na het uitpakken in elke map eerst Start hier',
      ];
    case 'los': {
      const label = options?.lessonLabel?.trim();
      return [
        label
          ? `Materiaal voor ${label}`
          : 'Materiaal voor de bestelde losse les',
        'Draaiboek voor één lesmiddag',
        'Deelnemerskaart en oefentaken voor die les',
        'Zaalchecklist en nazorgkaart',
      ];
    }
    case 'pakket':
      return [
        'Draaiboek voor de begeleider',
        'Deelnemerskaart en oefentaken (4 lessen)',
        'Zaalchecklist en nazorgkaart',
        'Beamer-PDF waar beschikbaar',
      ];
    case 'unknown':
    default:
      return [
        'Het bestelde lesmateriaal volgt per e-mail of via de downloadknoppen hierboven',
        'Controleer ook uw map ongewenste e-mail',
        'Vragen? Mail support@seniorease.nl',
      ];
  }
}
