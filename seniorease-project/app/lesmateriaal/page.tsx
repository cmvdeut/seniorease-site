import { Suspense } from 'react';
import Link from 'next/link';
import JsonLd from '@/app/components/JsonLd';
import LesmateriaalOrganisatieBestel from '@/app/components/LesmateriaalOrganisatieBestel';
import SeniorButton from '@/app/components/SeniorButton';
import { buildCollectionPageSchema, buildPageMetadata } from '@/lib/seo';
import { isProductSpecificTestCheckoutReady } from '@/lib/lesmateriaal-checkout-catalog';
import { BASISBUNDEL_AG_PRICE_ENV } from '@/lib/lesmateriaal-bundle-slugs';
import {
  PAKKET_B_AR_NL_PRICE_ENV,
  PAKKET_B_COMBINATIE_PRICE_ENV,
  PAKKET_B_NL_PRICE_ENV,
  isPakketBArNlSalesEnabled,
  isPakketBCombinatieSalesEnabled,
  isPakketBNlSalesEnabled,
} from '@/lib/pakket-b-zelfredzaamheid';
import { WinkelOverzicht } from './WinkelOverzicht';
import { LesmateriaalFaq } from './LesmateriaalFaq';
import { LesmateriaalFeedback } from './LesmateriaalFeedback';
import { LesmateriaalLicentieBlok } from './LesmateriaalLicentieBlok';
import { LESMATERIAAL_PAKKETTEN } from './lesmateriaal-data';
import {
  NAAM_BASISBUNDEL,
  NAAM_COMPUTER_BASIS,
  NAAM_ZELFREDZAAMHEID,
  themapakketNaam,
} from './winkel-namen';
import { Users } from 'lucide-react';
import NieuwsbriefBlok from '@/app/components/NieuwsbriefBlok';

/** Stripe-env op runtime (Vercel), niet alleen bij build inbakken */
export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  path: '/lesmateriaal',
  title: 'Lesmateriaal voor digitale vaardigheden · voor organisaties en begeleiders',
  description:
    'Kant-en-klaar lesmateriaal voor digitale vaardigheden van senioren, nieuwkomers en andere volwassenen. Voor bibliotheken, buurthuizen, inloophuizen en andere organisaties: Doe-Middag of cursus. PDF downloaden, printen en praktisch oefenen — geen online cursusplatform.',
  keywords: [
    'lesmateriaal digitale vaardigheden',
    'lesmateriaal senioren',
    'digitale vaardigheden senioren',
    'Doe-Middag voor ouderen',
    'activiteiten voor senioren',
    'activiteiten buurthuis',
    'computerles senioren',
    'lesmateriaal voor vrijwilligers',
    'bibliotheek',
    'buurthuis',
    'zelf lesgeven',
    'PDF',
    'printbaar lesmateriaal',
    'WhatsApp les',
    'DigiD les',
  ],
});

/** Alleen koopbare producten in CollectionPage ItemList (geen supportpagina’s). */
const hubProductItems = [
  ...LESMATERIAAL_PAKKETTEN.map((p) => ({
    name: themapakketNaam(p),
    path: p.slug === 'pakket-b' ? '/lesmateriaal/computer-laptop-basis' : `/lesmateriaal/${p.slug}`,
  })),
  {
    name: NAAM_ZELFREDZAAMHEID,
    path: '/lesmateriaal/pakket-b',
  },
  {
    name: 'Praktisch werken met ChatGPT',
    path: '/lesmateriaal/chatgpt',
  },
];

const collectionSchema = buildCollectionPageSchema(
  'Lesmateriaal voor digitale vaardigheden',
  'Kant-en-klaar activiteiten- en lesmateriaal (PDF) voor bibliotheken, buurthuizen, inloophuizen en andere organisaties: digitale lessen of een Doe-Middag voor senioren, met draaiboek en praktische oefeningen.',
  '/lesmateriaal',
  hubProductItems,
);

type HubProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LesmateriaalPage({ searchParams }: HubProps) {
  const params = (await searchParams) ?? {};
  const bestelRaw = params.bestel;
  const bestel =
    typeof bestelRaw === 'string' ? bestelRaw : Array.isArray(bestelRaw) ? bestelRaw[0] : '';
  const bestelLos = bestel === 'los';

  const pakketBNlOrderable =
    isPakketBNlSalesEnabled() && isProductSpecificTestCheckoutReady(PAKKET_B_NL_PRICE_ENV);
  const pakketBArOrderable =
    isPakketBArNlSalesEnabled() && isProductSpecificTestCheckoutReady(PAKKET_B_AR_NL_PRICE_ENV);
  const pakketBCombinatieOrderable =
    isPakketBCombinatieSalesEnabled() &&
    isProductSpecificTestCheckoutReady(PAKKET_B_COMBINATIE_PRICE_ENV);
  const basisAgOrderable = isProductSpecificTestCheckoutReady(BASISBUNDEL_AG_PRICE_ENV);

  return (
    <main className="min-h-screen bg-cream overflow-x-clip">
      <JsonLd data={collectionSchema} />

      <section className="bg-cream">
        <div className="max-w-senior mx-auto px-5 sm:px-6 pt-8 md:pt-12 pb-10 md:pb-12">
          <Link
            href="/"
            className="text-gold hover:text-gold-light font-semibold mb-8 inline-flex text-senior-sm min-h-[44px] items-center"
          >
            ← Terug naar home
          </Link>

          <h1 className="font-serif text-navy text-[1.85rem] sm:text-[2.35rem] font-semibold leading-tight mb-3 max-w-3xl">
            Lesmateriaal voor digitale vaardigheden
          </h1>
          <p className="text-navy/80 text-senior-base leading-relaxed max-w-2xl mb-8">
            Kant-en-klaar lesmateriaal voor bibliotheken, buurthuizen, inloophuizen en andere
            organisaties. Uw eigen begeleiders en vrijwilligers geven de lessen.
          </p>

          <Suspense fallback={<p className="text-navy/70 text-senior-sm">Het overzicht wordt geladen…</p>}>
            <WinkelOverzicht
              availability={{
                pakketBNlOrderable,
                pakketBArOrderable,
                pakketBCombinatieOrderable,
                basisAgOrderable,
              }}
              bestelLos={bestelLos}
            />
          </Suspense>

          <LesmateriaalFeedback variant="hub" className="mt-14 md:mt-16 mb-14 md:mb-16" />

          <LesmateriaalFaq />

          <div className="mb-16 md:mb-20">
            <LesmateriaalLicentieBlok />
          </div>
        </div>
      </section>

      <section id="organisatie-bestellen" className="bg-slate scroll-mt-24 py-16 md:py-20">
        <div className="max-w-senior mx-auto px-5 sm:px-6">
          <h2 className="font-serif text-navy text-[1.5rem] sm:text-[1.75rem] font-semibold mb-3">
            {NAAM_BASISBUNDEL} bestellen
          </h2>
          <p className="text-navy/80 text-senior-base leading-relaxed max-w-2xl mb-8">
            De zeven themapakketten A tot en met G, met een organisatielicentie voor één locatie en
            meerdere lesgroepen. Inclusief het oorspronkelijke vierlessenpakket {NAAM_COMPUTER_BASIS}.
            Niet inbegrepen: de achtlessencursus {NAAM_ZELFREDZAAMHEID} en het themapakket AI in het
            dagelijks leven.
          </p>
          <LesmateriaalOrganisatieBestel checkoutEnabled={basisAgOrderable} />
          <div className="flex flex-wrap gap-4 mt-8">
            <SeniorButton href="/lesmateriaal/begeleiders" icon={Users}>
              Voor begeleiders
            </SeniorButton>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="max-w-senior mx-auto px-5 sm:px-6">
          <h2 className="font-serif text-navy text-[1.5rem] font-semibold mb-6">Ook handig</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link
              href="/lesmateriaal/woordenlijst"
              className="rounded-senior bg-paper border border-navy/8 hover:border-gold p-6 transition-colors group"
            >
              <h3 className="font-serif text-navy font-semibold text-senior-base group-hover:text-gold mb-2">
                Woordenlijst
              </h3>
              <p className="text-navy/65 text-senior-sm">
                Downloaden = lokaal opslaan — digitale termen in gewone taal.
              </p>
            </Link>
            <Link
              href="/lesmateriaal/beamer"
              className="rounded-senior bg-paper border border-navy/8 hover:border-gold p-6 transition-colors group"
            >
              <h3 className="font-serif text-navy font-semibold text-senior-base group-hover:text-gold mb-2">
                Beamer (optioneel)
              </h3>
              <p className="text-navy/65 text-senior-sm">
                Oefentaken groot op scherm — print blijft altijd de basis.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="max-w-senior mx-auto px-5 sm:px-6 flex justify-center">
          <NieuwsbriefBlok />
        </div>
      </section>
    </main>
  );
}
