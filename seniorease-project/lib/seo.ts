import type { Metadata } from 'next';

export const SITE_URL = 'https://www.seniorease.nl';
export const SITE_NAME = 'SeniorEase';

export const DEFAULT_DESCRIPTION =
  'Digitale hulp voor senioren en iedereen die digitaal zelfstandiger wil worden: gratis stap-voor-stap uitleg en tools, plus lesmateriaal voor organisaties.';

/** Organization JSON-LD only — niet gebruiken als page meta (los van DEFAULT_DESCRIPTION). */
export const ORGANIZATION_DESCRIPTION =
  'SeniorEase is een merk van EaseWorks. SeniorEase biedt digitale hulp voor senioren en andere volwassenen die digitaal zelfstandiger willen worden: gratis praktische uitleg en hulpmiddelen, én apart downloadbaar PDF-lesmateriaal (betaald) voor bibliotheken, buurthuizen, inloophuizen en andere organisaties die zelf digitale lessen geven.';

export const DEFAULT_OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'SeniorEase — Digitale hulp voor senioren',
};

type PageMetadataOptions = {
  path: string;
  title: string;
  description?: string;
  keywords?: string[];
  noIndex?: boolean;
  ogImage?: string;
  /** Bypass root title.template (e.g. homepage brand title) */
  absoluteTitle?: boolean;
};

/** Strip brand suffix so root template `%s | SeniorEase` does not double-append. */
export function cleanPageTitle(title: string): string {
  return title
    .replace(/\s*[|–—-]\s*SeniorEase\s*$/i, '')
    .trim();
}

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function buildPageMetadata({
  path,
  title,
  description = DEFAULT_DESCRIPTION,
  keywords,
  noIndex = false,
  ogImage = DEFAULT_OG_IMAGE.url,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const cleanTitle = cleanPageTitle(title);
  const displayTitle = absoluteTitle ? title : cleanTitle;
  const socialTitle = absoluteTitle ? title : `${cleanTitle} | ${SITE_NAME}`;
  const languages =
    path === '/'
      ? {
          'nl-NL': url,
          nl: url,
          en: absoluteUrl('/en'),
          'x-default': url,
        }
      : {
          'nl-NL': url,
          'x-default': url,
        };

  return {
    title: absoluteTitle ? { absolute: displayTitle } : displayTitle,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      type: 'website',
      locale: 'nl_NL',
      url,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: cleanTitle || title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [ogImage],
    },
    ...(noIndex
      ? { robots: { index: false, follow: false } }
      : {}),
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFAQSchema(
  items: Array<{ question: string; answer: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildHowToSchema(
  name: string,
  description: string,
  steps: Array<{ name: string; text: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

export function buildVideoObjectSchema({
  name,
  description,
  videoId,
  uploadDate,
  path,
}: {
  name: string;
  description: string;
  videoId: string;
  uploadDate: string;
  path: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    uploadDate,
    contentUrl: `https://www.youtube.com/watch?v=${videoId}`,
    embedUrl: `https://www.youtube.com/embed/${videoId}`,
    inLanguage: 'nl-NL',
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: absoluteUrl(path),
  };
}

export function buildItemListSchema(
  name: string,
  items: Array<{ name: string; path: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function buildCollectionPageSchema(
  name: string,
  description: string,
  path: string,
  items: Array<{ name: string; path: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
    // ItemList zonder geneste @context (parent CollectionPage heeft al context)
    mainEntity: {
      '@type': 'ItemList',
      name,
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    },
  };
}

export function buildArticleSchema({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: absoluteUrl(path),
    inLanguage: 'nl-NL',
    isAccessibleForFree: true,
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/heart-logo.png'),
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(path),
    },
    ...(keywords?.length ? { keywords: keywords.join(', ') } : {}),
  };
}

export type UitlegSchemaEntry = {
  pageName: string;
  howTo: {
    name: string;
    description: string;
    steps: Array<{ name: string; text: string }>;
  };
  faq?: Array<{ question: string; answer: string }>;
};

export function buildUitlegSchemas(
  slug: string,
  entry: UitlegSchemaEntry,
): Array<Record<string, unknown>> {
  const path = `/uitleg/${slug}`;
  const schemas: Array<Record<string, unknown>> = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Uitleg', path: '/uitleg' },
      { name: entry.pageName, path },
    ]),
    buildHowToSchema(
      entry.howTo.name,
      entry.howTo.description,
      entry.howTo.steps,
    ),
  ];

  if (entry.faq?.length) {
    schemas.push(buildFAQSchema(entry.faq));
  }

  return schemas;
}

export const founderPersonSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Carmen',
  jobTitle: 'Oprichter van SeniorEase',
  description:
    'Een senior die bijblijft met technologie en stap-voor-stap uitleg schrijft voor andere senioren — in gewone taal, zonder jargon.',
  url: absoluteUrl('/over-ons'),
  image: absoluteUrl('/easeworks-carmen-bellen.jpg'),
  worksFor: {
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
  },
  knowsAbout: [
    'digitale hulp voor senioren',
    'technologie-uitleg',
    'WhatsApp',
    'DigiD',
    'ChatGPT voor beginners',
  ],
};

/** Seller-fragment voor Product/Offer — SeniorEase als merk van EaseWorks. */
export const brandSellerSchema = {
  '@type': 'Organization' as const,
  name: SITE_NAME,
  legalName: 'EaseWorks',
  url: SITE_URL,
  description: 'SeniorEase is een merk van EaseWorks.',
};

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  legalName: 'EaseWorks',
  url: SITE_URL,
  logo: absoluteUrl('/heart-logo.png'),
  description: ORGANIZATION_DESCRIPTION,
  email: 'info@seniorease.nl',
  foundingDate: '2024',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Leimuiden',
    addressRegion: 'Zuid-Holland',
    addressCountry: 'NL',
  },
  vatID: 'NL05581413B67',
  identifier: {
    '@type': 'PropertyValue',
    name: 'KvK',
    value: '42201315',
  },
  founder: {
    '@type': 'Person',
    name: 'Oprichter van SeniorEase',
    url: absoluteUrl('/over-ons'),
  },
  sameAs: [
    'https://www.facebook.com/seniorease.nl',
    'https://www.youtube.com/@SeniorEaseNL',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'info@seniorease.nl',
    contactType: 'customer support',
    availableLanguage: ['Dutch', 'nl'],
  },
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
  description: DEFAULT_DESCRIPTION,
  inLanguage: 'nl-NL',
  publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/digitale-hulp?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

export const TOOLS_LIST_ITEMS = [
  { name: 'Foto Archief', path: '/foto-archief' },
  { name: 'Rekenmachine', path: '/rekenmachine' },
  { name: 'Afvinken maar!', path: '/afvinken' },
  { name: 'Verjaardagskalender', path: '/kalender' },
  { name: 'Grote Klok', path: '/klok' },
  { name: 'Dagelijkse Puzzel', path: '/puzzels' },
  { name: 'Mijn Bibliotheek', path: '/bibliotheek' },
] as const;

export const toolsCollectionSchema = buildCollectionPageSchema(
  'Gratis digitale tools voor senioren',
  'Overzicht van alle gratis SeniorEase tools: bibliotheek, rekenmachine, kalender, klok en puzzels.',
  '/tools',
  [...TOOLS_LIST_ITEMS],
);

export const DIGITALE_HULP_FAQ = [
  {
    question: 'Wat is digitale hulp voor senioren?',
    answer:
      'Digitale hulp voor senioren is uitleg over telefoon, computer en internet in gewone taal. Op SeniorEase vindt u stap-voor-stap artikelen over WhatsApp, wifi, phishing, DigiD en meer — zonder jargon.',
  },
  {
    question: 'Is SeniorEase gratis te gebruiken?',
    answer:
      'De uitleg, gidsen en tools op SeniorEase zijn gratis. Mijn Bibliotheek is gratis in de browser; de Android-app is gratis te downloaden via Google Play, met optionele eenmalige in-app-aankoop voor onbeperkt aantal items. Digitaal lesmateriaal (PDF/ZIP) voor organisaties en begeleiders is apart en betaald.',
  },
  {
    question: 'Waar vind ik uitleg over WhatsApp of DigiD?',
    answer:
      'Onder Alle uitleg (seniorease.nl/uitleg) en Digitale hulp (seniorease.nl/digitale-hulp). Zoek op het onderwerp of blader via de categorieën smartphone, computer en veilig internet.',
  },
  {
    question: 'Voor wie is SeniorEase bedoeld?',
    answer:
      'Voor senioren en ouderen in Nederland die rustig willen leren omgaan met smartphone, computer en internet — in hun eigen tempo, met grote teksten en duidelijke stappen.',
  },
] as const;

export const digitaleHulpFaqSchema = buildFAQSchema([...DIGITALE_HULP_FAQ]);

export const webApplicationSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'SeniorEase — gratis uitleg en hulpmiddelen',
  description:
    'Gratis stap-voor-stap uitleg, gidsen en digitale hulpmiddelen voor senioren. Betaald digitaal lesmateriaal voor organisaties staat apart op /lesmateriaal.',
  url: SITE_URL,
  applicationCategory: 'UtilityApplication',
  operatingSystem: 'Web, Android, iOS',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'EUR',
    category: 'Gratis uitleg, gidsen en tools',
    description:
      'Gratis in de browser: uitleg, gidsen en tools. Digitaal lesmateriaal voor organisaties is een apart, betaald product.',
  },
  audience: {
    '@type': 'Audience',
    audienceType: 'Senioren, Ouderen',
  },
};

/** Metadata for client-only pages (exported via layout.tsx) */
export const CLIENT_PAGE_METADATA = {
  bibliotheek: buildPageMetadata({
    path: '/bibliotheek',
    title: 'Mijn Bibliotheek — boeken bijhouden voor senioren',
    description:
      'Houd uw boekencollectie bij met Mijn Bibliotheek. Scan barcodes, voeg boeken toe en maak backups. Gratis in de browser, grote teksten.',
    keywords: ['bibliotheek app', 'boeken bijhouden', 'barcode scanner', 'senioren'],
  }),
  rekenmachine: buildPageMetadata({
    path: '/rekenmachine',
    title: 'Grote rekenmachine voor senioren',
    description:
      'Eenvoudige online rekenmachine met grote knoppen — en valuta omrekenen (euro, dollar, pond en meer). Gratis, geen account.',
    keywords: [
      'rekenmachine senioren',
      'grote rekenmachine',
      'valuta omrekenen',
      'wisselkoers',
      'online rekenmachine',
    ],
  }),
  kalender: buildPageMetadata({
    path: '/kalender',
    title: 'Verjaardagskalender — nooit meer een verjaardag vergeten',
    description:
      'Houd verjaardagen bij met de SeniorEase kalender. Grote teksten, eenvoudig te gebruiken. Gratis en zonder account.',
    keywords: ['verjaardagskalender', 'kalender senioren', 'verjaardagen bijhouden'],
  }),
  klok: buildPageMetadata({
    path: '/klok',
    title: 'Grote klok en aftellen voor senioren',
    description:
      'Een grote, duidelijke online klok — en een eenvoudige aftelklok. Leesbaar op elk scherm. Gratis te gebruiken.',
    keywords: ['grote klok', 'online klok', 'aftellen', 'timer senioren', 'klok senioren'],
  }),
  puzzels: buildPageMetadata({
    path: '/puzzels',
    title: 'Dagelijkse puzzels voor senioren',
    description:
      'Speel Sudoku, Memory of een korte quiz — maximaal twee per uur. Daarna even iets sociaals doen. Gratis en in uw eigen tempo.',
    keywords: ['puzzels senioren', 'sudoku', 'memory', 'quiz', 'hersentraining'],
  }),
  afvinken: buildPageMetadata({
    path: '/afvinken',
    title: 'Takenlijst — dingen afvinken en onthouden',
    description:
      'Maak eenvoudige takenlijsten en vink af wat u gedaan heeft. Grote teksten, geen account nodig.',
    keywords: ['takenlijst', 'to-do lijst senioren', 'afvinken'],
  }),
  contact: buildPageMetadata({
    path: '/contact',
    title: 'Contact',
    description:
      'Neem contact op met SeniorEase. Vragen over digitale hulp, Mijn Bibliotheek of technische ondersteuning? Wij helpen graag.',
    keywords: ['contact SeniorEase', 'hulp senioren'],
  }),
  hulp: buildPageMetadata({
    path: '/hulp',
    title: 'Hulp & veelgestelde vragen',
    description:
      'Antwoorden op veelgestelde vragen over Mijn Bibliotheek, de Android app en SeniorEase. Neem contact op als u hulp nodig heeft.',
    keywords: ['FAQ', 'hulp', 'Mijn Bibliotheek', 'SeniorEase support'],
  }),
  privacy: buildPageMetadata({
    path: '/privacy',
    title: 'Privacybeleid',
    description: 'Privacybeleid van SeniorEase. Hoe wij omgaan met uw gegevens.',
    noIndex: false,
  }),
  voorwaarden: buildPageMetadata({
    path: '/voorwaarden',
    title: 'Algemene voorwaarden',
    description:
      'Algemene voorwaarden voor SeniorEase: website, Mijn Bibliotheek (Google Play) en digitaal lesmateriaal (A–H en ChatGPT).',
  }),
  tools: buildPageMetadata({
    path: '/tools',
    title: 'Gratis digitale tools voor senioren',
    description:
      'Overzicht van alle gratis SeniorEase tools: bibliotheek, rekenmachine, kalender, klok en puzzels. Grote teksten, eenvoudig te gebruiken.',
    keywords: ['digitale tools senioren', 'gratis apps ouderen'],
  }),
  'zo-werkt-het': buildPageMetadata({
    path: '/zo-werkt-het',
    title: 'Zo werkt Mijn Bibliotheek',
    description:
      'Uitleg over hoe Mijn Bibliotheek werkt: boeken toevoegen, barcode scannen, backup maken en meer. Stap voor stap uitgelegd.',
  }),
  'nuttige-links': buildPageMetadata({
    path: '/nuttige-links',
    title: 'Nuttige links voor senioren',
    description:
      'Handige websites en links voor senioren: overheid, zorgverzekering, consumentenbond en meer.',
  }),
  animaties: buildPageMetadata({
    path: '/animaties',
    title: 'Animaties — zo werken de SeniorEase tools',
    description:
      'Bekijk korte animaties die laten zien hoe de SeniorEase tools werken: bibliotheek, rekenmachine, kalender en meer.',
  }),
  extras: buildPageMetadata({
    path: '/extras',
    title: 'Extra\'s',
    description: 'Extra functies en hulpmiddelen van SeniorEase.',
  }),
} as const;

export const HULP_FAQ_SCHEMA = buildFAQSchema([
  {
    question: 'Moet ik betalen voor Mijn Bibliotheek?',
    answer:
      'Mijn Bibliotheek is gratis in de browser op desktop, laptop, iPhone en iPad. De Android-app is gratis te downloaden via Google Play; u kunt uitproberen in de app. Voor onbeperkt aantal items is een eenmalige in-app-aankoop via Google Play nodig. Geen abonnement. De actuele prijs ziet u in Google Play.',
  },
  {
    question: 'Hoe voeg ik een boek toe?',
    answer:
      'Met barcode scanner: klik op Barcode scannen, houd de barcode in het kader, wacht 4 seconden en klik Opslaan. Handmatig: klik op Item handmatig toevoegen, vul de gegevens in en klik Opslaan.',
  },
  {
    question: 'Hoe werkt de barcode scanner?',
    answer:
      'De barcode scanner werkt het beste op telefoon of tablet met achtercamera. Houd de barcode in het kader, wacht 4 seconden en controleer de automatisch ingevulde informatie.',
  },
  {
    question: 'Hoe maak ik een backup?',
    answer:
      'Open Mijn Bibliotheek, klik op het Opties menu rechtsboven, kies Backup maken en sla het bestand op. Terugzetten kan via Backup terugzetten in hetzelfde menu.',
  },
  {
    question: 'Kan ik Mijn Bibliotheek op meerdere apparaten gebruiken?',
    answer:
      'Ja. Mijn Bibliotheek is gratis in de browser op alle apparaten. Maak een backup op het ene apparaat en zet die terug op het andere.',
  },
  {
    question: 'Wat als de barcode niet wordt herkend?',
    answer:
      'Probeer opnieuw met beter licht, houd de barcode volledig in het kader en houd de camera stil. Werkt het niet? Voeg het item handmatig toe.',
  },
]);
