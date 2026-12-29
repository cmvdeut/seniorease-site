/**
 * Publieke winkelcatalogus. Prijzen komen uit bestaande productconstanten.
 * De server blijft bepalend voor de verkoopstatus.
 */

import type { LucideIcon } from 'lucide-react';
import { Laptop, Layers, Sparkles } from 'lucide-react';
import {
  LESMATERIAAL_PAKKETTEN,
  LOSSE_LES_PRIJS,
  PAKKET_PRIJS,
  lessonDisplayCode,
  type LesmateriaalPakket,
} from '@/app/lesmateriaal/lesmateriaal-data';
import {
  CHATGPT_LESSONS,
  CHATGPT_LESPAKKET_PRIJS,
} from '@/app/lesmateriaal/chatgpt/chatgpt-data';
import {
  PAKKET_B_AR_NL_VOORBEELDEN,
  PAKKET_B_B5_VOORBEELD,
  PAKKET_B_INKIJK_BEELDEN,
  PAKKET_B_LESSEN,
  PAKKET_B_PATH,
  PAKKET_B_BASIS_PATH,
} from '@/app/lesmateriaal/pakket-b/pakket-b-data';
import { PAKKET_B_NL_PRIJS } from '@/lib/pakket-b-zelfredzaamheid';
import { BASISBUNDEL_AG_PRIJS, BASISBUNDEL_AG_SLUGS } from '@/lib/lesmateriaal-bundle-slugs';
import previewRecords from '@/app/lesmateriaal/winkel-voorbeelden.json';
import {
  LICENTIE_EIGEN_GEBRUIK,
  LICENTIE_ORGANISATIE,
  NAAM_AI_DAGELIJKS,
  NAAM_BASISBUNDEL,
  NAAM_COMPUTER_BASIS,
  NAAM_ZELFREDZAAMHEID,
  TAAL_LABEL,
  extraTalen,
  isMeertaligAanbod,
  meertaligeMarkerTekst,
  themapakketNaam,
  taalLabelVoorTalen,
  ARABISCH_SCHRIJFWIJZE,
  type Taaluitvoering,
} from '@/app/lesmateriaal/winkel-namen';

export type WinkelKind = 'los' | 'thema' | 'cursus' | 'bundel';
export type WinkelDevice = 'pc' | 'laptop' | 'tablet' | 'smartphone';
export type WinkelLanguage = Taaluitvoering;
export type WinkelSystem = 'Windows' | 'Android' | 'iOS' | 'iPadOS' | 'macOS';
export type WinkelCompatStatus =
  | 'getest'
  | 'beschreven'
  | 'beperkt'
  | 'onbevestigd'
  | 'niet ondersteund';

export type WinkelPreview = {
  src: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
  lesson: string;
  kind: string;
};

export type WinkelCompat = {
  device: WinkelDevice;
  system?: WinkelSystem;
  version?: string;
  browserOrApp?: string;
  status: WinkelCompatStatus;
  note?: string;
};

export type WinkelProduct = {
  id: string;
  kind: WinkelKind;
  name: string;
  href: string;
  summary: string;
  /** Korte winkeltekst, bedoeld voor twee regels zonder afkapping. */
  shopSummary: string;
  Icon: LucideIcon;
  lessonCount: number;
  durationLabel: string;
  audience: string;
  priceEur: number | null;
  license: string;
  /** Weergavetekst bij "Taal". */
  language: string;
  /** Taaluitvoeringen die de koper ontvangt. Bepaalt het taalfilter. */
  languages: WinkelLanguage[];
  orderable: boolean;
  announced: boolean;
  topics: string[];
  devices: WinkelDevice[];
  deviceNote: string;
  compatibility: WinkelCompat[];
  previews: WinkelPreview[];
  languagePair?: boolean;
  includedProductIds?: string[];
  familyId?: string;
};

export type WinkelAvailability = {
  pakketBNlOrderable: boolean;
  pakketBArOrderable: boolean;
  pakketBCombinatieOrderable: boolean;
  basisAgOrderable: boolean;
};

const KIND_LABEL: Record<WinkelKind, string> = {
  los: 'Losse les',
  thema: 'Themapakket',
  cursus: 'Uitgebreide cursus',
  bundel: 'Bundel voor organisaties',
};

export function winkelKindLabel(kind: WinkelKind): string {
  return KIND_LABEL[kind];
}

export const WINKEL_DEVICE_LABEL: Record<WinkelDevice, string> = {
  pc: 'Computer (pc)',
  laptop: 'Laptop',
  tablet: 'Tablet',
  smartphone: 'Telefoon',
};

export const WINKEL_LANGUAGE_COMPACT: Record<WinkelLanguage, string> = {
  nl: TAAL_LABEL.nl,
  'ar-nl': TAAL_LABEL.tweetalig,
};

export const WINKEL_TOPICS = [
  { id: 'telefoon', label: 'Telefoon en tablet' },
  { id: 'computer', label: 'Computer en laptop' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'veilig', label: 'Veilig online' },
  { id: 'digid', label: 'DigiD' },
  { id: 'internet', label: 'Internet' },
  { id: 'ai', label: 'AI en ChatGPT' },
] as const;

const PREVIEWS = previewRecords as Array<
  WinkelPreview & { id: string }
>;

function previewById(id: string): WinkelPreview {
  const found = PREVIEWS.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Winkelvoorbeeld ontbreekt: ${id}`);
  }
  return found;
}

function pakketPath(pakket: LesmateriaalPakket): string {
  return pakket.slug === 'pakket-b' ? PAKKET_B_BASIS_PATH : `/lesmateriaal/${pakket.slug}`;
}

const THEME_META: Record<
  string,
  {
    previewId: string;
    topics: string[];
    devices: WinkelDevice[];
    deviceNote: string;
    compatibility: WinkelCompat[];
    audience: string;
  }
> = {
  'pakket-a': {
    previewId: 'a',
    topics: ['telefoon'],
    devices: ['smartphone', 'tablet'],
    deviceNote: 'Telefoon of tablet. Android, iPhone en iPad zijn in de lessen beschreven.',
    compatibility: [
      { device: 'smartphone', system: 'Android', status: 'beschreven' },
      { device: 'smartphone', system: 'iOS', status: 'beschreven' },
      { device: 'tablet', system: 'Android', status: 'beschreven' },
      { device: 'tablet', system: 'iPadOS', status: 'beschreven' },
    ],
    audience: 'Voor begeleiders van senioren en andere beginners die hun eigen telefoon of tablet gebruiken.',
  },
  'pakket-b': {
    previewId: 'b-basis',
    topics: ['computer'],
    devices: ['pc', 'laptop'],
    deviceNote: 'Computer of laptop met Windows.',
    compatibility: [
      { device: 'pc', system: 'Windows', status: 'beschreven' },
      { device: 'laptop', system: 'Windows', status: 'beschreven' },
    ],
    audience: 'Voor begeleiders van senioren en andere beginners die een Windows-computer of laptop gebruiken.',
  },
  'pakket-c': {
    previewId: 'c',
    topics: ['whatsapp', 'telefoon'],
    devices: ['smartphone'],
    deviceNote: 'Telefoon. Android en iPhone zijn in de lessen beschreven.',
    compatibility: [
      { device: 'smartphone', system: 'Android', status: 'beschreven' },
      { device: 'smartphone', system: 'iOS', status: 'beschreven' },
    ],
    audience: 'Voor begeleiders van senioren en andere beginners die WhatsApp op hun telefoon gebruiken.',
  },
  'pakket-d': {
    previewId: 'd',
    topics: ['veilig', 'telefoon'],
    devices: ['smartphone'],
    deviceNote: 'Telefoon. Android en iPhone zijn in de lessen beschreven.',
    compatibility: [
      { device: 'smartphone', system: 'Android', status: 'beschreven' },
      { device: 'smartphone', system: 'iOS', status: 'beschreven' },
    ],
    audience: 'Voor begeleiders van senioren en andere deelnemers die veiliger online willen zijn.',
  },
  'pakket-e': {
    previewId: 'e',
    topics: ['digid', 'telefoon'],
    devices: ['smartphone'],
    deviceNote: 'Telefoon. Android en iPhone zijn in de lessen beschreven.',
    compatibility: [
      { device: 'smartphone', system: 'Android', status: 'beschreven' },
      { device: 'smartphone', system: 'iOS', status: 'beschreven' },
    ],
    audience: 'Voor begeleiders van senioren en andere deelnemers die DigiD en overheidszaken willen oefenen.',
  },
  'pakket-f-computer': {
    previewId: 'f',
    topics: ['internet', 'computer'],
    devices: ['pc', 'laptop'],
    deviceNote: 'Computer of laptop met Windows.',
    compatibility: [
      { device: 'pc', system: 'Windows', status: 'beschreven' },
      { device: 'laptop', system: 'Windows', status: 'beschreven' },
    ],
    audience: 'Voor begeleiders van senioren en andere beginners die internet op de computer gebruiken.',
  },
  'pakket-g-telefoon': {
    previewId: 'g',
    topics: ['internet', 'telefoon'],
    devices: ['smartphone', 'tablet'],
    deviceNote: 'Telefoon of tablet. Android, iPhone en iPad zijn in de lessen beschreven.',
    compatibility: [
      { device: 'smartphone', system: 'Android', status: 'beschreven' },
      { device: 'smartphone', system: 'iOS', status: 'beschreven' },
      { device: 'tablet', system: 'Android', status: 'beschreven' },
      { device: 'tablet', system: 'iPadOS', status: 'beschreven' },
    ],
    audience: 'Voor begeleiders van senioren en andere beginners die internet op telefoon of tablet gebruiken.',
  },
  'pakket-h-ai': {
    previewId: 'h',
    topics: ['ai'],
    devices: ['smartphone', 'tablet', 'pc', 'laptop'],
    deviceNote: 'Telefoon, tablet of computer met een internetbrowser.',
    compatibility: [
      { device: 'smartphone', status: 'beschreven' },
      { device: 'tablet', status: 'beschreven' },
      { device: 'pc', status: 'beschreven' },
      { device: 'laptop', status: 'beschreven' },
    ],
    audience: 'Voor begeleiders van senioren en andere deelnemers die AI in het dagelijks leven willen leren.',
  },
};

const THEMA_KORTE_OMSCHRIJVING: Record<string, string> = {
  'pakket-a': 'Startscherm, apps, wifi en foto’s op het eigen toestel.',
  'pakket-b': 'Muis, toetsenbord, vensters, bestanden en downloaden.',
  'pakket-c': 'Berichten, foto’s, bellen en veilig WhatsApp gebruiken.',
  'pakket-d': 'Verdachte berichten, links, bellers en veilig betalen.',
  'pakket-e': 'DigiD, MijnOverheid en berichten van de overheid.',
  'pakket-f-computer': 'Zoeken, websites, downloaden en formulieren op de computer.',
  'pakket-g-telefoon': 'Zoeken, websites, QR-codes en formulieren op telefoon of tablet.',
  'pakket-h-ai': 'AI gebruiken, betere vragen stellen en antwoorden beoordelen.',
};

const THEMA_VOLGORDE = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

function themaVolgorde(pakket: LesmateriaalPakket): number {
  const index = THEMA_VOLGORDE.indexOf(pakket.code);
  return index === -1 ? THEMA_VOLGORDE.length : index;
}

function themeProducts(): WinkelProduct[] {
  return [...LESMATERIAAL_PAKKETTEN].sort((a, b) => themaVolgorde(a) - themaVolgorde(b)).map((pakket) => {
    const meta = THEME_META[pakket.slug];
    return {
      id: `pakket_${pakket.slug}`,
      kind: 'thema' as const,
      name: themapakketNaam(pakket),
      href: pakketPath(pakket),
      summary: pakket.description,
      shopSummary: THEMA_KORTE_OMSCHRIJVING[pakket.slug] ?? pakket.description,
      Icon: pakket.Icon,
      lessonCount: pakket.lessons.length,
      durationLabel: '4 lessen van ongeveer 90 minuten',
      audience: meta.audience,
      priceEur: PAKKET_PRIJS,
      license: LICENTIE_EIGEN_GEBRUIK,
      language: WINKEL_LANGUAGE_COMPACT.nl,
      languages: ['nl'],
      orderable: pakket.status === 'klaar',
      announced: false,
      topics: meta.topics,
      devices: meta.devices,
      deviceNote: meta.deviceNote,
      compatibility: meta.compatibility,
      previews: [previewById(meta.previewId)],
      familyId: pakket.slug,
    };
  });
}

function looseProducts(): WinkelProduct[] {
  return LESMATERIAAL_PAKKETTEN.flatMap((pakket) => {
    const meta = THEME_META[pakket.slug];
    return pakket.lessons.map((les) => ({
      id: `los_${les.code.toLowerCase()}`,
      kind: 'los' as const,
      name: `Losse les ${lessonDisplayCode(les)}: ${les.title}`,
      href: `${pakketPath(pakket)}?bestel=los&les=${encodeURIComponent(les.code)}`,
      summary: `Eén les uit ${themapakketNaam(pakket)}. Het voorbeeld komt uit les ${meta.previewId === 'c' ? 'C2' : meta.previewId === 'a' ? 'A1' : previewById(meta.previewId).lesson} van hetzelfde pakket.`,
      shopSummary: `Eén les uit ${themapakketNaam(pakket)}.`,
      Icon: pakket.Icon,
      lessonCount: 1,
      durationLabel: 'Ongeveer 90 minuten',
      audience: meta.audience,
      priceEur: LOSSE_LES_PRIJS,
      license: LICENTIE_EIGEN_GEBRUIK,
      language: WINKEL_LANGUAGE_COMPACT.nl,
      languages: ['nl'],
      orderable: pakket.status === 'klaar',
      announced: false,
      topics: meta.topics,
      devices: meta.devices,
      deviceNote: meta.deviceNote,
      compatibility: meta.compatibility,
      previews: [previewById(meta.previewId)],
      familyId: pakket.slug,
    }));
  });
}

export function listWinkelProducten(availability: WinkelAvailability): WinkelProduct[] {
  const themes = themeProducts();
  const included = BASISBUNDEL_AG_SLUGS.map((slug) => `pakket_${slug}`);

  const pakketBNl: WinkelProduct = {
    id: 'pakket_b_zelfredzaamheid_nl',
    kind: 'cursus',
    name: NAAM_ZELFREDZAAMHEID,
    href: PAKKET_B_PATH,
    summary: `Acht lessen om zelfstandig een laptop te leren gebruiken, in het Nederlands. Een andere cursus dan het vierlessenpakket ${NAAM_COMPUTER_BASIS}.`,
    shopSummary: 'Acht lessen om zelfstandig een laptop te leren gebruiken.',
    Icon: Laptop,
    lessonCount: PAKKET_B_LESSEN.length,
    durationLabel: '8 lessen, samen 12 uur',
    audience:
      'Voor bibliotheken, buurthuizen, inloophuizen en andere organisaties die volwassenen zonder computerervaring begeleiden.',
    priceEur: PAKKET_B_NL_PRIJS,
    license: LICENTIE_ORGANISATIE,
    language: WINKEL_LANGUAGE_COMPACT.nl,
    languages: ['nl'],
    orderable: availability.pakketBNlOrderable,
    announced: false,
    topics: ['computer'],
    devices: ['laptop'],
    deviceNote: 'Laptop met Windows 11, Nederlandse schermtaal, muis en touchpad.',
    compatibility: [
      {
        device: 'laptop',
        system: 'Windows',
        version: 'Windows 11',
        status: 'getest',
        note: 'Nederlandse schermtaal, muis en touchpad.',
      },
    ],
    previews: [
      {
        src: PAKKET_B_B5_VOORBEELD.src,
        width: PAKKET_B_B5_VOORBEELD.width,
        height: PAKKET_B_B5_VOORBEELD.height,
        caption: PAKKET_B_B5_VOORBEELD.caption,
        alt: PAKKET_B_B5_VOORBEELD.alt,
        lesson: 'B5',
        kind: 'Deelnemerskaart',
      },
      ...PAKKET_B_INKIJK_BEELDEN.filter((beeld) => beeld.id === '05').map((beeld) => ({
        src: beeld.src,
        width: beeld.width,
        height: beeld.height,
        caption: beeld.caption,
        alt: beeld.alt,
        lesson: 'B5',
        kind: beeld.label,
      })),
    ],
    familyId: 'digitale-zelfredzaamheid',
  };

  const pakketBAr: WinkelProduct = {
    ...pakketBNl,
    id: 'pakket_b_zelfredzaamheid_ar_nl',
    name: NAAM_ZELFREDZAAMHEID,
    href: `${PAKKET_B_PATH}#bestellen-ar`,
    summary:
      'Dezelfde acht lessen, tweetalig: groot Arabisch en daaronder Nederlands, met dezelfde afbeeldingen en stapnummers. Voor deelnemers die het Nederlands nog leren.',
    shopSummary: 'Dezelfde acht lessen, met groot Arabisch en daaronder Nederlands.',
    audience:
      'Voor organisaties met Arabischsprekende deelnemers, zoals inloophuizen, taalhuizen en bibliotheken.',
    priceEur: 299,
    language: WINKEL_LANGUAGE_COMPACT['ar-nl'],
    languages: ['ar-nl'],
    languagePair: true,
    orderable: availability.pakketBArOrderable,
    announced: false,
    previews: PAKKET_B_AR_NL_VOORBEELDEN.map((beeld) => ({
      src: beeld.src,
      width: beeld.width,
      height: beeld.height,
      caption: beeld.caption,
      alt: beeld.alt,
      lesson: 'B5',
      kind: beeld.label,
    })),
  };

  const chatgpt: WinkelProduct = {
    id: 'chatgpt_lespakket',
    kind: 'cursus',
    name: 'Praktisch werken met ChatGPT',
    href: '/lesmateriaal/chatgpt',
    summary:
      'Acht lessen om ChatGPT rustig te leren gebruiken. Compleet lespakket voor één locatie.',
    shopSummary: 'Acht lessen om ChatGPT rustig te leren gebruiken.',
    Icon: Sparkles,
    lessonCount: CHATGPT_LESSONS.length,
    durationLabel: '8 lessen van ongeveer 90 minuten',
    audience:
      'Voor organisaties die deelnemers ChatGPT willen laten oefenen, ook senioren en anderen zonder ervaring.',
    priceEur: CHATGPT_LESPAKKET_PRIJS,
    license: LICENTIE_ORGANISATIE,
    language: WINKEL_LANGUAGE_COMPACT.nl,
    languages: ['nl'],
    orderable: true,
    announced: false,
    topics: ['ai'],
    devices: ['pc', 'laptop', 'smartphone'],
    deviceNote: 'Getest op Windows 11 met Chrome, op Android-telefoons en op iPhones.',
    compatibility: [
      {
        device: 'pc',
        system: 'Windows',
        version: 'Windows 11',
        browserOrApp: 'Chrome',
        status: 'getest',
        note: 'Getest op Windows 11 met Chrome.',
      },
      {
        device: 'laptop',
        system: 'Windows',
        version: 'Windows 11',
        browserOrApp: 'Chrome',
        status: 'getest',
        note: 'Getest op Windows 11 met Chrome.',
      },
      {
        device: 'smartphone',
        system: 'Android',
        browserOrApp: 'browser en officiële app',
        status: 'getest',
      },
      {
        device: 'smartphone',
        system: 'iOS',
        browserOrApp: 'Safari en officiële app',
        status: 'getest',
      },
    ],
    previews: [previewById('chatgpt-deelnemerskaart'), previewById('chatgpt-beamer')],
    familyId: 'chatgpt',
  };

  const bundel: WinkelProduct = {
    id: 'basis_ag',
    kind: 'bundel',
    name: NAAM_BASISBUNDEL,
    href: '/lesmateriaal#organisatie-bestellen',
    summary: `De zeven themapakketten A tot en met G, waaronder het vierlessenpakket ${NAAM_COMPUTER_BASIS}. Niet inbegrepen: de achtlessencursus ${NAAM_ZELFREDZAAMHEID} en ${NAAM_AI_DAGELIJKS}.`,
    shopSummary: 'Zeven themapakketten A tot en met G voor één locatie.',
    Icon: Layers,
    lessonCount: 28,
    durationLabel: '7 themapakketten (A–G), elk 4 lessen',
    audience: 'Voor organisaties met één locatie.',
    priceEur: BASISBUNDEL_AG_PRIJS,
    license: LICENTIE_ORGANISATIE,
    language: WINKEL_LANGUAGE_COMPACT.nl,
    languages: ['nl'],
    orderable: availability.basisAgOrderable,
    announced: false,
    topics: ['telefoon', 'computer', 'whatsapp', 'veilig', 'digid', 'internet'],
    devices: ['pc', 'laptop', 'tablet', 'smartphone'],
    deviceNote: 'Elk inbegrepen pakket heeft eigen apparaatvereisten. Open de pakketten voor de details.',
    compatibility: [],
    previews: BASISBUNDEL_AG_SLUGS.map((slug) => previewById(THEME_META[slug].previewId)),
    includedProductIds: included,
    familyId: 'basisbundel',
  };

  const pakketBCombinatie: WinkelProduct = {
    ...pakketBNl,
    id: 'pakket_b_zelfredzaamheid_combinatie',
    name: NAAM_ZELFREDZAAMHEID,
    href: `${PAKKET_B_PATH}#combinatie`,
    summary:
      'Twee complete uitvoeringen van dezelfde acht lessen: de Nederlandse en de Arabisch-Nederlandse. Handig voor gemengde groepen. Eén organisatielicentie voor één locatie.',
    shopSummary: 'De Nederlandse en de tweetalige uitvoering, voor gemengde groepen.',
    audience:
      'Voor organisaties met zowel Nederlandstalige als Arabischsprekende deelnemers.',
    priceEur: 399,
    language: TAAL_LABEL.beide,
    languages: ['nl', 'ar-nl'],
    orderable: availability.pakketBCombinatieOrderable,
    announced: false,
    languagePair: true,
  };

  // Volgorde: complete cursussen, bundel, themapakketten, losse lessen.
  return [pakketBNl, pakketBAr, pakketBCombinatie, chatgpt, bundel, ...themes, ...looseProducts()];
}

export function productMatchesDevice(product: WinkelProduct, device: WinkelDevice): boolean {
  if (product.kind === 'bundel') {
    return product.devices.includes(device);
  }
  if (product.compatibility.length === 0) {
    return product.devices.includes(device);
  }
  return product.compatibility.some(
    (item) =>
      item.device === device &&
      (item.status === 'getest' || item.status === 'beschreven' || item.status === 'beperkt'),
  );
}

export type WinkelFilter = {
  device?: WinkelDevice | '';
  topic?: string;
  kind?: WinkelKind | '';
  language?: WinkelLanguage | '';
  includeLoose?: boolean;
};

export function themaPaginaDetails(slug: string): {
  audience: string;
  deviceNote: string;
  preview: WinkelPreview;
} | null {
  const meta = THEME_META[slug];
  if (!meta) return null;
  return {
    audience: meta.audience,
    deviceNote: meta.deviceNote,
    preview: previewById(meta.previewId),
  };
}

export function productIsMeertalig(product: WinkelProduct): boolean {
  return isMeertaligAanbod(product.languages);
}

export function productTaalMarker(product: WinkelProduct): string | null {
  return meertaligeMarkerTekst(product.languages);
}

export function topicHeeftMeertaligeUitvoering(
  topicId: string,
  products: WinkelProduct[],
): boolean {
  return products.some(
    (product) => product.topics.includes(topicId) && extraTalen(product.languages).length > 0,
  );
}

export function zoekWinkelProducten(products: WinkelProduct[], zoek: string): WinkelProduct[] {
  const vraag = zoek.trim().toLowerCase();
  if (!vraag) return products;
  return products.filter((product) => {
    const topicLabels = product.topics.map(
      (id) => WINKEL_TOPICS.find((item) => item.id === id)?.label ?? id,
    );
    const tekst = [
      product.name,
      product.summary,
      product.shopSummary,
      product.language,
      taalLabelVoorTalen(product.languages).tekst,
      product.audience,
      product.durationLabel,
      productIsMeertalig(product) ? `tweetalig meertalig arabisch ${ARABISCH_SCHRIJFWIJZE}` : '',
      ...product.topics,
      ...topicLabels,
    ]
      .join(' ')
      .toLowerCase();
    return tekst.includes(vraag);
  });
}

export function filterWinkelProducten(
  products: WinkelProduct[],
  filter: WinkelFilter,
): WinkelProduct[] {
  return products.filter((product) => {
    if (filter.kind) {
      if (product.kind !== filter.kind) return false;
    } else if (product.kind === 'los' && !filter.includeLoose) {
      return false;
    }
    if (filter.device && !productMatchesDevice(product, filter.device)) return false;
    if (filter.topic && !product.topics.includes(filter.topic)) return false;
    if (filter.language && !product.languages.includes(filter.language)) return false;
    return true;
  });
}
