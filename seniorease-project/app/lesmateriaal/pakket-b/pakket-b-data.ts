export const PAKKET_B_PATH = '/lesmateriaal/pakket-b';
export const PAKKET_B_BASIS_PATH = '/lesmateriaal/computer-laptop-basis';
export const PAKKET_B_PRIJS = 199;
export const PAKKET_B_TWEETALIG_MELDING =
  'Tweetalig lesmateriaal: Arabisch en Nederlands. Beide talen staan op dezelfde pagina.';
export const PAKKET_B_AR_NL_PRIJS = 299;
export const PAKKET_B_COMBINATIE_PRIJS = 399;
export const PAKKET_B_INKIJK_PDF =
  '/lesmateriaal/pakket-b/SeniorEase-Pakket-B-inkijkexemplaar-NL.pdf';
export const PAKKET_B_INKIJK_BESTAND = 'SeniorEase-Pakket-B-inkijkexemplaar-NL.pdf';

export const PAKKET_B_LESSEN = [
  { code: 'B1', title: 'De laptop leren kennen' },
  { code: 'B2', title: 'Werken met de muis en het touchpad' },
  { code: 'B3', title: 'Werken met het toetsenbord' },
  { code: 'B4', title: 'Werken met programma’s en vensters' },
  { code: 'B5', title: 'Bestanden en mappen' },
  { code: 'B6', title: 'Documenten openen en printen' },
  { code: 'B7', title: 'Downloaden en uploaden' },
  { code: 'B8', title: 'Zelfstandig digitaal aan de slag' },
] as const;

export const PAKKET_B_B5_VOORBEELD = {
  id: 'b5',
  src: '/lesmateriaal/voorbeelden/pakket-b-zelfredzaamheid-b5-deelnemerskaart-p1.png',
  width: 1190,
  height: 1684,
  label: 'Voor de deelnemer · Deelnemerskaart B5',
  caption: 'Deelnemerskaart uit les B5: Verkenner en Documenten, met drie genummerde stappen en Windows-schermen.',
  alt: 'Eerste pagina van de deelnemerskaart van les B5, met drie genummerde stappen en Windows-schermen van het bureaublad, Verkenner en Documenten.',
} as const;

export const PAKKET_B_INKIJK_BEELDEN = [
  {
    id: '01',
    src: '/lesmateriaal/pakket-b/seniorease-pakket-b-inkijk-01-start-hier-omslag.webp',
    width: 1200,
    height: 1699,
    label: 'Voor de begeleider · Start hier',
    caption:
      'Start hier leidt organisaties en lesbegeleiders door de cursus, de bestanden en de voorbereiding.',
    alt: 'Eerste pagina van Start hier, de handleiding voor organisaties en lesbegeleiders van SeniorEase Pakket B – Digitale zelfredzaamheid.',
  },
  {
    id: '02',
    src: '/lesmateriaal/pakket-b/seniorease-pakket-b-inkijk-02-start-hier-lesvolgorde.webp',
    width: 1200,
    height: 1699,
    label: 'Voor de begeleider · Start hier',
    caption: 'Acht lessen in een vaste volgorde. Elke les heeft een eigen map met dezelfde opbouw.',
    alt: 'Pagina uit Start hier met de volgorde van de acht lessen, van De laptop leren kennen tot Zelfstandig digitaal aan de slag.',
  },
  {
    id: '03',
    src: '/lesmateriaal/pakket-b/seniorease-pakket-b-inkijk-03-draaiboek-b1.webp',
    width: 1200,
    height: 1699,
    label: 'Voor de begeleider · Draaiboek',
    caption: 'Lesdoel en planning per onderdeel: 75 minuten kernles en 15 minuten reserve.',
    alt: 'Eerste pagina van het draaiboek voor les 1 met het lesdoel en een planning per onderdeel in minuten.',
  },
  {
    id: '04',
    src: '/lesmateriaal/pakket-b/seniorease-pakket-b-inkijk-04-deelnemerskaart-b1.webp',
    width: 1200,
    height: 1699,
    label: 'Voor de deelnemer · Deelnemerskaart',
    caption: 'Grote letters, korte zinnen en een illustratie bij elke stap.',
    alt: 'Deelnemerskaart De laptop openen, met drie genummerde stappen en bij elke stap een illustratie van de laptop.',
  },
  {
    id: '05',
    src: '/lesmateriaal/pakket-b/seniorease-pakket-b-inkijk-05-beamer-b1.webp',
    width: 1600,
    height: 900,
    label: 'In de les · Beamerpresentatie',
    caption: 'Dezelfde handeling als op de deelnemerskaart, op een rustige dia in 16:9.',
    alt: 'Beamerdia met stap 3: Open de laptop langzaam. Het scherm mag nog zwart zijn. Rechts een illustratie van een opengeklapte laptop.',
    wide: true,
  },
  {
    id: '06',
    src: '/lesmateriaal/pakket-b/seniorease-pakket-b-inkijk-06-stappenkaart-b3.webp',
    width: 1200,
    height: 1699,
    label: 'Voor de deelnemer · Stappenkaart',
    caption: 'Een geheugensteuntje voor Enter, Backspace en Shift.',
    alt: 'Stappenkaart uit les 3 met Enter, Backspace en Shift, elk met een uitvergrote toets op het toetsenbord.',
  },
] as const;

export const PAKKET_B_VOORBEELDEN = [PAKKET_B_B5_VOORBEELD, ...PAKKET_B_INKIJK_BEELDEN] as const;

export const PAKKET_B_AR_NL_VOORBEELDEN = [
  {
    id: 'ar-nl-b5',
    src: '/lesmateriaal/voorbeelden/pakket-b-zelfredzaamheid-b5-deelnemerskaart-ar-nl-p1.png',
    width: 1190,
    height: 1684,
    label: 'Tweetalig · Deelnemerskaart B5',
    caption:
      'Deelnemerskaart uit les B5, Arabisch + Nederlands: groot Arabisch, daaronder kleiner Nederlands, dezelfde Windows-schermen en stapnummers.',
    alt: 'Eerste pagina van de tweetalige deelnemerskaart van les B5, met groot Arabisch, kleiner Nederlands, drie genummerde stappen en Windows-schermen van Verkenner en Documenten.',
  },
  {
    id: 'ar-nl-b1-beamer',
    src: '/lesmateriaal/voorbeelden/pakket-b-zelfredzaamheid-b1-beamer-ar-nl-p5.png',
    width: 2160,
    height: 1215,
    label: 'Tweetalig · Beamerpresentatie B1',
    caption:
      'Beamerdia uit les B1, Arabisch + Nederlands: stap 3, open de laptop langzaam. Groot Arabisch, daaronder Nederlands.',
    alt: 'Tweetalige beamerdia met stap 3: groot Arabisch en daaronder Open de laptop langzaam. Het scherm mag nog zwart zijn. Rechts een illustratie van een opengeklapte laptop.',
    wide: true,
  },
] as const;

export const PAKKET_B_OVERZICHT = {
  src: '/lesmateriaal/pakket-b/seniorease-pakket-b-inkijk-00-overzicht.webp',
  width: 1600,
  height: 608,
  alt: 'Vier voorbeeldpagina’s uit Pakket B: Start hier, het draaiboek, een deelnemerskaart en een stappenkaart.',
} as const;

export function getPakketBFaq(
  orderable: boolean,
  extras?: { arOrderable?: boolean; combinatieOrderable?: boolean },
) {
  const arOrderable = extras?.arOrderable === true;
  const combinatieOrderable = extras?.combinatieOrderable === true;
  return [
  ...PAKKET_B_FAQ_BASE.filter(
    (item) => item.question !== 'Is tweetalig lesmateriaal: Arabisch en Nederlands al te bestellen?',
  ),
  {
    question: 'Kan ik de cursus nu al bestellen?',
    answer: orderable
      ? 'Ja. Lesmateriaal in het Nederlands kost eenmalig €199 inclusief btw voor één locatie. U vult uw e-mailadres in, geeft aan of u als organisatie of als consument koopt, en bevestigt de toestemming voor directe digitale levering. Daarna betaalt u via Stripe. Na geslaagde betaling ontvangt u een bevestigingsmail. De download start u zelf via die mail of op de bedanktpagina. Pak het ZIP-bestand uit en open eerst Start hier. Voor meer dan één locatie vraagt u een offerte aan.'
      : 'Lesmateriaal in het Nederlands is binnenkort te bestellen. U kunt het gratis inkijkexemplaar alvast bekijken. Voor meer dan één locatie kunt u nu al een offerte aanvragen.',
  },
  {
    question: 'Is tweetalig lesmateriaal: Arabisch en Nederlands al te bestellen?',
    answer: arOrderable
      ? 'Ja. Tweetalig lesmateriaal: Arabisch en Nederlands kost eenmalig €299 inclusief btw voor één locatie. Beide talen staan op dezelfde pagina, met dezelfde afbeeldingen en stapnummers. Beide taaluitvoeringen samen kosten €399 inclusief btw.'
      : 'Tweetalig lesmateriaal: Arabisch en Nederlands is nu niet te bestellen. Beide talen staan op dezelfde pagina, met dezelfde afbeeldingen en stapnummers.',
  },
  {
    question: 'Kan ik beide taaluitvoeringen samen bestellen?',
    answer: combinatieOrderable
      ? 'Ja. Beide taaluitvoeringen samen kosten eenmalig €399 inclusief btw voor één locatie. Na betaling ontvangt u de Nederlandse ZIP en de Arabisch-Nederlandse ZIP.'
      : 'Beide taaluitvoeringen samen zijn nu niet te bestellen.',
  },
] as const;
}

const PAKKET_B_FAQ_BASE = [
  {
    question: 'Wat is Pakket B – Digitale zelfredzaamheid?',
    answer:
      'Pakket B – Digitale zelfredzaamheid is lesmateriaal in het Nederlands: acht begeleide lessen van 90 minuten. Samen is dat twaalf uur lesprogramma. Elke les heeft 75 minuten kernles en 15 minuten reserve. Deelnemers oefenen op een laptop met Windows 11 in het Nederlands.',
  },
  {
    question: 'Wat is het verschil met Computer & laptop — basis?',
    answer:
      'Computer & laptop — basis is het bestaande themapakket van vier lessen, voor €19,95 en eigen gebruik of één lesgroep. Pakket B – Digitale zelfredzaamheid is de nieuwe cursus van acht lessen, met draaiboeken, beamer, deelnemersmateriaal, oefenbestanden, Start hier en Mijn Ik-kan-kaart. Die cursus is een aparte organisatielicentie van eenmalig €199 inclusief btw voor één locatie.',
  },
  {
    question: 'Voor wie is deze cursus bedoeld?',
    answer:
      'Voor bibliotheken, buurthuizen, inloophuizen en andere organisaties die volwassenen zonder computerervaring zelfstandiger willen laten werken met een laptop. Een begeleider of vrijwilliger geeft de lessen met het draaiboek. Deelnemers hoeven geen computerervaring te hebben.',
  },
  {
    question: 'Wat kost lesmateriaal in het Nederlands?',
    answer:
      'Lesmateriaal in het Nederlands kost eenmalig €199 inclusief btw. De licentie geldt voor één locatie, met onbeperkt hergebruik op die locatie en afdrukrechten voor de eigen deelnemers. Er is geen abonnement en geen bedrag per deelnemer. Voor meerdere locaties vraagt u een offerte aan.',
  },
  {
    question: 'Kan ik het materiaal eerst bekijken?',
    answer:
      'Ja. Het inkijkexemplaar is gratis. U kunt de PDF op deze pagina bekijken en downloaden. Op deze pagina ziet u ook de deelnemerskaart van les B5, Verkenner en Documenten. In de inkijk ziet u Start hier, een draaiboek, een deelnemerskaart, een beamerdia en een stappenkaart.',
  },
  {
    question: 'Wat heeft de locatie nodig?',
    answer:
      'Windows 11 met Nederlandse schermtaal, een laptop per deelnemer, oplader, muis en touchpad, een werkend locatie-oefenaccount, de lokale oefenbestanden en een beamer. Toegang tot afdrukken is nodig voor de kaarten. Een fysieke printer is voor les 6 niet nodig: daar oefent de deelnemer met het printvenster en kiest Annuleren.',
  },
  {
    question: 'Is tweetalig lesmateriaal: Arabisch en Nederlands al te bestellen?',
    answer:
      'Binnenkort beschikbaar – de vertaling wordt nog gecontroleerd. Tweetalig lesmateriaal: Arabisch en Nederlands is nog niet te bestellen. Beide talen staan op dezelfde pagina, met dezelfde afbeeldingen en stapnummers.',
  },
] as const;

/** Standaard-FAQ zonder open bestelroute, voor bestaande imports. */
export const PAKKET_B_FAQ = getPakketBFaq(false);
