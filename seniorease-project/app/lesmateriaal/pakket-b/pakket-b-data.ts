export const PAKKET_B_PATH = '/lesmateriaal/pakket-b';
export const PAKKET_B_BASIS_PATH = '/lesmateriaal/computer-laptop-basis';
export const PAKKET_B_PRIJS = 199;
export const PAKKET_B_TWEETALIG_MELDING =
  'In de tweetalige uitvoering staan Arabisch en Nederlands op dezelfde pagina. De Nederlandse uitvoering is alleen in het Nederlands.';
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
    src: '/lesmateriaal/pakket-b/seniorease-pakket-b-inkijk-03-draaiboek-b5.webp',
    width: 1200,
    height: 1699,
    label: 'Voor de begeleider · Draaiboek',
    caption: 'Lesdoel en planning per onderdeel: 75 minuten kernles en 15 minuten reserve.',
    alt: 'Eerste pagina van het draaiboek voor les 5, Bestanden en mappen, met het lesdoel en een planning per onderdeel in minuten.',
  },
  {
    id: '04',
    src: '/lesmateriaal/pakket-b/seniorease-pakket-b-inkijk-04-deelnemerskaart-b5.webp',
    width: 1200,
    height: 1699,
    label: 'Voor de deelnemer · Deelnemerskaart',
    caption: 'Grote letters, korte zinnen en een illustratie bij elke stap.',
    alt: 'Deelnemerskaart Verkenner en Documenten, met drie genummerde stappen en Windows-schermen van het bureaublad, Verkenner en Documenten.',
  },
  {
    id: '05',
    src: '/lesmateriaal/pakket-b/seniorease-pakket-b-inkijk-05-beamer-b5.webp',
    width: 1600,
    height: 900,
    label: 'In de les · Beamerpresentatie',
    caption: 'Eén handeling per dia, schermvullend in 16:9. Hier: klik twee keer op Verkenner.',
    alt: 'Beamerdia uit les 5 met stap 2: Klik twee keer op Verkenner. Rechts een Windows-scherm van Verkenner.',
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
    id: 'ar-nl-b5-beamer',
    src: '/lesmateriaal/voorbeelden/pakket-b-zelfredzaamheid-b5-beamer-ar-nl-p5.png',
    width: 2160,
    height: 1215,
    label: 'Tweetalig · Beamerpresentatie B5',
    caption:
      'Beamerdia uit les B5, Arabisch + Nederlands: stap 2, klik twee keer op Verkenner. Groot Arabisch, daaronder Nederlands.',
    alt: 'Tweetalige beamerdia met stap 2: groot Arabisch en daaronder Klik twee keer op Verkenner. Rechts een Windows-scherm van Verkenner.',
    wide: true,
  },
] as const;

export const PAKKET_B_OVERZICHT = {
  src: '/lesmateriaal/pakket-b/seniorease-pakket-b-inkijk-00-overzicht.webp',
  width: 1600,
  height: 608,
  alt: 'Vier voorbeeldpagina’s uit de cursus: Start hier, het draaiboek, een deelnemerskaart en een stappenkaart.',
} as const;

export function getPakketBFaq(
  orderable: boolean,
  extras?: { arOrderable?: boolean; combinatieOrderable?: boolean },
) {
  const arOrderable = extras?.arOrderable === true;
  const combinatieOrderable = extras?.combinatieOrderable === true;
  return [
  ...PAKKET_B_FAQ_BASE.filter(
    (item) => item.question !== 'Is de tweetalige uitvoering (Arabisch + Nederlands) te bestellen?',
  ),
  {
    question: 'Kan ik de cursus nu al bestellen?',
    answer: orderable
      ? (arOrderable && combinatieOrderable
          ? 'Ja, alle drie de uitvoeringen: Nederlands € 199, Arabisch + Nederlands € 299 en beide samen € 399, eenmalig inclusief btw voor één locatie. '
          : 'Ja. De Nederlandse uitvoering kost eenmalig € 199 inclusief btw voor één locatie. ') +
        'U vult uw e-mailadres in, geeft aan of u als organisatie of als consument koopt, en bevestigt de toestemming voor directe digitale levering. Daarna betaalt u via Stripe. Na geslaagde betaling ontvangt u een bevestigingsmail. De download start u zelf via die mail of op de bedanktpagina. Pak het ZIP-bestand uit en open eerst Start hier. Voor meer dan één locatie vraagt u een offerte aan.'
      : 'Lesmateriaal in het Nederlands is binnenkort te bestellen. U kunt het gratis inkijkexemplaar alvast bekijken. Voor meer dan één locatie kunt u nu al een offerte aanvragen.',
  },
  {
    question: 'Is de tweetalige uitvoering (Arabisch + Nederlands) te bestellen?',
    answer: arOrderable
      ? 'Ja. De tweetalige uitvoering kost eenmalig € 299 inclusief btw voor één locatie. Op elke pagina staat groot Arabisch met daaronder Nederlands, met dezelfde afbeeldingen en stapnummers. Beide taaluitvoeringen samen kosten € 399 inclusief btw.'
      : 'De tweetalige uitvoering is nu niet te bestellen. Op elke pagina staat groot Arabisch met daaronder Nederlands, met dezelfde afbeeldingen en stapnummers.',
  },
  {
    question: 'Kan ik beide taaluitvoeringen samen bestellen?',
    answer: combinatieOrderable
      ? 'Ja. U ontvangt dan twee complete uitvoeringen van alle acht lessen: de Nederlandse en de Arabisch-Nederlandse, elk als eigen ZIP. Samen eenmalig € 399 inclusief btw voor één locatie.'
      : 'Beide taaluitvoeringen samen zijn nu niet te bestellen.',
  },
] as const;
}

const PAKKET_B_FAQ_BASE = [
  {
    question: 'Wat is Digitale zelfredzaamheid – Computergebruik?',
    answer:
      'Digitale zelfredzaamheid – Computergebruik is een cursus van acht begeleide lessen van 90 minuten, verkrijgbaar in het Nederlands en in Arabisch + Nederlands. Samen is dat twaalf uur lesprogramma. Elke les heeft 75 minuten kernles en 15 minuten reserve. Deelnemers oefenen op een laptop met Windows 11 in het Nederlands.',
  },
  {
    question: 'Wat is het verschil met Computer & laptop – basis?',
    answer:
      'Computer & laptop – basis is het bestaande themapakket van vier lessen, voor € 19,95 en eigen gebruik of één lesgroep. Het zit ook in de Complete basisbundel. Digitale zelfredzaamheid – Computergebruik is de nieuwe cursus van acht lessen, met draaiboeken, beamer, deelnemersmateriaal, oefenbestanden, Start hier en Mijn Ik-kan-kaart. Die cursus heeft een eigen organisatielicentie voor één locatie en zit niet in de bundel.',
  },
  {
    question: 'Voor wie is deze cursus bedoeld?',
    answer:
      'Voor bibliotheken, buurthuizen, inloophuizen en andere organisaties die volwassenen zonder computerervaring zelfstandiger willen laten werken met een laptop: senioren, nieuwkomers en iedereen die opnieuw of voor het eerst begint. Met de tweetalige uitvoering kunnen ook deelnemers meedoen die het Nederlands nog leren. Een begeleider of vrijwilliger geeft de lessen met het draaiboek. Deelnemers hoeven geen computerervaring te hebben.',
  },
  {
    question: 'Wat kost de cursus?',
    answer:
      'De Nederlandse uitvoering kost eenmalig € 199, de tweetalige uitvoering (Arabisch + Nederlands) € 299 en beide uitvoeringen samen € 399, inclusief btw. De licentie geldt voor één locatie, met onbeperkt hergebruik op die locatie en afdrukrechten voor de eigen deelnemers. Er is geen abonnement en geen bedrag per deelnemer. Voor meerdere locaties vraagt u een offerte aan.',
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
    question: 'Is de tweetalige uitvoering (Arabisch + Nederlands) te bestellen?',
    answer:
      'Binnenkort beschikbaar – de vertaling wordt nog gecontroleerd. Tweetalig lesmateriaal: Arabisch en Nederlands is nog niet te bestellen. Beide talen staan op dezelfde pagina, met dezelfde afbeeldingen en stapnummers.',
  },
] as const;

/** Standaard-FAQ zonder open bestelroute, voor bestaande imports. */
export const PAKKET_B_FAQ = getPakketBFaq(false);
