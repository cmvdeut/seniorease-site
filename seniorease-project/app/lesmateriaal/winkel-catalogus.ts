/**
 * Publieke winkelcatalogus. Prijzen komen uit bestaande productconstanten.
 * De server blijft bepalend voor de verkoopstatus.
 */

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

export type WinkelKind = 'los' | 'thema' | 'cursus' | 'bundel';
export type WinkelDevice = 'pc' | 'laptop' | 'tablet' | 'smartphone';
export type WinkelLanguage = 'nl' | 'ar-nl';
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
  lessonCount: number;
  durationLabel: string;
  audience: string;
  priceEur: number | null;
  license: string;
  language: string;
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
  nl: 'Nederlands',
  'ar-nl': 'Arabisch + Nederlands',
};

export const WINKEL_LANGUAGE_FULL: Record<WinkelLanguage, string> = {
  nl: 'Lesmateriaal in het Nederlands',
  'ar-nl': 'Tweetalig lesmateriaal: Arabisch en Nederlands',
};

export function winkelLanguageCode(language: string): WinkelLanguage {
  return language === WINKEL_LANGUAGE_COMPACT['ar-nl'] ? 'ar-nl' : 'nl';
}

export function winkelLanguageFull(language: string): string {
  return WINKEL_LANGUAGE_FULL[winkelLanguageCode(language)];
}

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
    audience: 'Voor begeleiders van senioren die hun eigen telefoon of tablet gebruiken.',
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
    audience: 'Voor begeleiders van senioren die een Windows-computer of laptop gebruiken.',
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
    audience: 'Voor begeleiders van senioren die WhatsApp op hun telefoon gebruiken.',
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
    audience: 'Voor begeleiders van senioren die veiliger online willen zijn.',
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
    audience: 'Voor begeleiders van senioren die DigiD en overheidszaken willen oefenen.',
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
    audience: 'Voor begeleiders van senioren die internet op de computer gebruiken.',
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
    audience: 'Voor begeleiders van senioren die internet op telefoon of tablet gebruiken.',
  },
  'pakket-h-ai': {
    previewId: 'h',
    topics: ['ai'],
    devices: ['smartphone', 'tablet', 'pc', 'laptop'],
    deviceNote: 'Telefoon, tablet of computer met een browser. Een besturingssysteem is niet apart vastgelegd.',
    compatibility: [
      { device: 'smartphone', status: 'beschreven' },
      { device: 'tablet', status: 'beschreven' },
      { device: 'pc', status: 'beschreven' },
      { device: 'laptop', status: 'beschreven' },
    ],
    audience: 'Voor begeleiders van senioren die AI in het dagelijks leven willen leren.',
  },
};

function themeProducts(): WinkelProduct[] {
  return LESMATERIAAL_PAKKETTEN.map((pakket) => {
    const meta = THEME_META[pakket.slug];
    return {
      id: `pakket_${pakket.slug}`,
      kind: 'thema' as const,
      name:
        pakket.slug === 'pakket-b'
          ? 'Computer & laptop — basis'
          : `Pakket ${pakket.code}: ${pakket.title}`,
      href: pakketPath(pakket),
      summary: pakket.description,
      lessonCount: pakket.lessons.length,
      durationLabel: '4 lessen van ongeveer 90 minuten',
      audience: meta.audience,
      priceEur: PAKKET_PRIJS,
      license: 'Voor eigen gebruik of één lesgroep.',
      language: WINKEL_LANGUAGE_COMPACT.nl,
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
      summary: `Eén les uit ${pakket.slug === 'pakket-b' ? 'Computer & laptop — basis' : pakket.title}. Het voorbeeld komt uit les ${meta.previewId === 'c' ? 'C2' : meta.previewId === 'a' ? 'A1' : previewById(meta.previewId).lesson} van hetzelfde pakket.`,
      lessonCount: 1,
      durationLabel: 'Ongeveer 90 minuten',
      audience: meta.audience,
      priceEur: LOSSE_LES_PRIJS,
      license: 'Voor eigen gebruik of één lesgroep.',
      language: WINKEL_LANGUAGE_COMPACT.nl,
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
    name: 'Pakket B – Digitale zelfredzaamheid',
    href: PAKKET_B_PATH,
    summary:
      'Acht lessen om een laptop zelfstandig te leren gebruiken. Dit is een andere cursus dan het vierlessenpakket Computer & laptop — basis.',
    lessonCount: PAKKET_B_LESSEN.length,
    durationLabel: '8 lessen, samen 12 uur',
    audience: 'Voor bibliotheken, buurthuizen, inloophuizen en andere organisaties.',
    priceEur: PAKKET_B_NL_PRIJS,
    license: 'Organisatielicentie voor één locatie.',
    language: WINKEL_LANGUAGE_COMPACT.nl,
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
        lesson: 'B1',
        kind: beeld.label,
      })),
    ],
    languagePair: true,
    familyId: 'digitale-zelfredzaamheid',
  };

  const pakketBAr: WinkelProduct = {
    ...pakketBNl,
    id: 'pakket_b_zelfredzaamheid_ar_nl',
    name: 'Pakket B – Digitale zelfredzaamheid',
    href: PAKKET_B_PATH,
    summary:
      'Tweetalig lesmateriaal: Arabisch en Nederlands. Dezelfde acht lessen, met groot Arabisch en daaronder Nederlands.',
    priceEur: 299,
    language: WINKEL_LANGUAGE_COMPACT['ar-nl'],
    orderable: availability.pakketBArOrderable,
    announced: false,
    previews: PAKKET_B_AR_NL_VOORBEELDEN.map((beeld) => ({
      src: beeld.src,
      width: beeld.width,
      height: beeld.height,
      caption: beeld.caption,
      alt: beeld.alt,
      lesson: beeld.id === 'ar-nl-b5' ? 'B5' : 'B1',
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
    lessonCount: CHATGPT_LESSONS.length,
    durationLabel: '8 lessen van ongeveer 90 minuten',
    audience: 'Voor organisaties die senioren ChatGPT willen laten oefenen.',
    priceEur: CHATGPT_LESPAKKET_PRIJS,
    license: 'Organisatielicentie voor één locatie.',
    language: WINKEL_LANGUAGE_COMPACT.nl,
    orderable: true,
    announced: false,
    topics: ['ai'],
    devices: ['pc', 'laptop', 'smartphone'],
    deviceNote:
      'Windows 11 met Chrome, Android-telefoon en iPhone met iOS zijn in de praktijk getest. Of de Windows-proef op een pc of laptop was, is niet apart vastgelegd.',
    compatibility: [
      {
        device: 'pc',
        system: 'Windows',
        version: 'Windows 11',
        browserOrApp: 'Chrome',
        status: 'getest',
        note: 'Windows 11 met Chrome is in de praktijk getest. Of de proef op een pc of laptop was, is niet apart vastgelegd.',
      },
      {
        device: 'laptop',
        system: 'Windows',
        version: 'Windows 11',
        browserOrApp: 'Chrome',
        status: 'getest',
        note: 'Windows 11 met Chrome is in de praktijk getest. Of de proef op een pc of laptop was, is niet apart vastgelegd.',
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
    name: 'Basisbundel A–G',
    href: '/lesmateriaal#organisatie-bestellen',
    summary:
      'De themapakketten A tot en met G, inclusief Computer & laptop — basis. De achtlessencursus Digitale zelfredzaamheid hoort hier niet bij.',
    lessonCount: 28,
    durationLabel: '7 themapakketten, elk 4 lessen',
    audience: 'Voor organisaties met één locatie.',
    priceEur: BASISBUNDEL_AG_PRIJS,
    license: 'Locatielicentie voor één vestiging.',
    language: WINKEL_LANGUAGE_COMPACT.nl,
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
    name: 'Pakket B – Digitale zelfredzaamheid',
    href: `${PAKKET_B_PATH}#combinatie`,
    summary:
      'Beide taaluitvoeringen samen: Nederlands en Arabisch + Nederlands. Eén organisatielicentie voor één locatie.',
    priceEur: 399,
    language: WINKEL_LANGUAGE_COMPACT.nl,
    orderable: availability.pakketBCombinatieOrderable,
    announced: false,
    languagePair: true,
  };

  return [...themes, pakketBNl, pakketBAr, pakketBCombinatie, chatgpt, bundel, ...looseProducts()];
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
    if (filter.language && winkelLanguageCode(product.language) !== filter.language) return false;
    return true;
  });
}
