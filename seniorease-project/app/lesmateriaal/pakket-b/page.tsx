import Link from 'next/link';
import { redirect } from 'next/navigation';
import JsonLd from '@/app/components/JsonLd';
import { seniorBtnPrimary, seniorBtnSecondary } from '@/app/components/SeniorButton';
import { brandSellerSchema, buildFAQSchema, buildPageMetadata, SITE_URL } from '@/lib/seo';
import { Check } from 'lucide-react';
import { PakketBHeroBeelden } from './PakketBHeroBeelden';
import { WinkelTerugLink } from '@/app/lesmateriaal/WinkelTerugLink';
import { TaalLabel } from '@/app/lesmateriaal/TaalMarkering';
import { PakketBInkijk } from './PakketBInkijk';
import { PakketBProductVergelijking } from './PakketBProductVergelijking';
import ProductSpecificCheckout from '@/app/components/ProductSpecificCheckout';
import {
  PAKKET_B_AR_NL_PRICE_ENV,
  PAKKET_B_AR_NL_PRIJS,
  PAKKET_B_AR_NL_REFERENCE,
  PAKKET_B_COMBINATIE_PRICE_ENV,
  PAKKET_B_COMBINATIE_PRIJS,
  PAKKET_B_COMBINATIE_REFERENCE,
  PAKKET_B_NL_PRICE_ENV,
  PAKKET_B_NL_REFERENCE,
  isPakketBArNlSalesEnabled,
  isPakketBCombinatieSalesEnabled,
  isPakketBNlSalesEnabled,
} from '@/lib/pakket-b-zelfredzaamheid';
import { isProductSpecificTestCheckoutReady } from '@/lib/lesmateriaal-checkout-catalog';
import {
  NAAM_BASISBUNDEL,
  NAAM_COMPUTER_BASIS,
  NAAM_ZELFREDZAAMHEID,
} from '@/app/lesmateriaal/winkel-namen';
import {
  PAKKET_B_BASIS_PATH,
  getPakketBFaq,
  PAKKET_B_INKIJK_BEELDEN,
  PAKKET_B_INKIJK_BESTAND,
  PAKKET_B_INKIJK_PDF,
  PAKKET_B_LESSEN,
  PAKKET_B_PATH,
  PAKKET_B_PRIJS,
} from './pakket-b-data';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  path: PAKKET_B_PATH,
  title: 'Digitale zelfredzaamheid – Computergebruik · cursus van acht lessen, Nederlands of Arabisch + Nederlands',
  description:
    'Van eerste muisklik naar zelfstandig computergebruik. Complete cursus van acht lessen voor bibliotheken, buurthuizen, inloophuizen en andere organisaties. Nederlands €199, tweetalig Arabisch + Nederlands €299, beide €399. Incl. btw, één locatie. Gratis inkijkexemplaar.',
  keywords: [
    'digitale zelfredzaamheid',
    'computerles senioren',
    'laptopcursus beginners',
    'lesmateriaal bibliotheek',
    'lesmateriaal buurthuis',
    'inloophuis computerles',
    'Windows 11 lesmateriaal',
    'computerles Arabisch Nederlands',
    'tweetalig lesmateriaal',
    'SeniorEase Pakket B',
  ],
});

const PAGE_URL = `${SITE_URL}${PAKKET_B_PATH}`;

function productSchema(orderable: boolean, arOrderable: boolean, combinatieOrderable: boolean) {
  const offer = (name: string, price: number, available: boolean, anchor: string) => ({
    '@type': 'Offer',
    name,
    price: price.toFixed(2),
    priceCurrency: 'EUR',
    availability: available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    url: `${PAGE_URL}${anchor}`,
    seller: brandSellerSchema,
  });
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `SeniorEase ${NAAM_ZELFREDZAAMHEID}`,
    description:
      'Complete, kant-en-klare cursus van acht begeleide lessen van 90 minuten. Van eerste muisklik naar zelfstandig computergebruik. Verkrijgbaar in het Nederlands en in Arabisch + Nederlands. Organisatielicentie voor één locatie.',
    brand: { '@type': 'Brand', name: 'SeniorEase' },
    sku: 'pakket-b-digitale-zelfredzaamheid-nl',
    offers: [
      offer('Nederlands', PAKKET_B_PRIJS, orderable, '#bestellen'),
      offer('Arabisch + Nederlands', PAKKET_B_AR_NL_PRIJS, arOrderable, '#bestellen-ar'),
      offer('Beide taaluitvoeringen', PAKKET_B_COMBINATIE_PRIJS, combinatieOrderable, '#combinatie'),
    ],
  };
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Lesmateriaal', item: `${SITE_URL}/lesmateriaal` },
    { '@type': 'ListItem', position: 2, name: NAAM_ZELFREDZAAMHEID, item: PAGE_URL },
  ],
};

type Props = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function firstParam(value: string | string[] | undefined): string {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value[0] ?? '';
  return '';
}

export default async function PakketBPage({ searchParams }: Props) {
  const sp = (await searchParams) ?? {};
  const bestel = firstParam(sp.bestel);
  const les = firstParam(sp.les);
  if (bestel === 'los' || /^b[1-4]$/i.test(les)) {
    const query = new URLSearchParams();
    if (bestel) query.set('bestel', bestel);
    if (les) query.set('les', les);
    const suffix = query.toString();
    redirect(`${PAKKET_B_BASIS_PATH}${suffix ? `?${suffix}` : ''}#bestellen-los`);
  }

  const orderable =
    isPakketBNlSalesEnabled() && isProductSpecificTestCheckoutReady(PAKKET_B_NL_PRICE_ENV);
  const arOrderable =
    isPakketBArNlSalesEnabled() && isProductSpecificTestCheckoutReady(PAKKET_B_AR_NL_PRICE_ENV);
  const combinatieOrderable =
    isPakketBCombinatieSalesEnabled() &&
    isProductSpecificTestCheckoutReady(PAKKET_B_COMBINATIE_PRICE_ENV);
  const faq = getPakketBFaq(orderable, { arOrderable, combinatieOrderable });

  return (
    <main className="min-h-screen bg-cream">
      <JsonLd data={[productSchema(orderable, arOrderable, combinatieOrderable), breadcrumbSchema, buildFAQSchema([...faq])]} />

      <section className="bg-cream">
        <div className="max-w-senior mx-auto px-5 sm:px-6 pt-8 md:pt-20 pb-10 md:pb-14">
          <WinkelTerugLink />

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div>
              <p className="text-gold font-bold text-senior-sm uppercase tracking-wide mb-2">
                Complete cursus · organisatielicentie
              </p>
              <h1 className="font-serif text-navy text-[1.75rem] sm:text-[2.35rem] font-semibold leading-tight mb-3">
                {NAAM_ZELFREDZAAMHEID}
              </h1>
              <div className="flex flex-wrap gap-2 mb-4">
                <TaalLabel talen={['nl']} />
                <TaalLabel talen={['ar-nl']} />
                <TaalLabel talen={['nl', 'ar-nl']} />
              </div>
              <p className="text-navy/80 text-senior-base font-semibold leading-relaxed mb-5">
                Van eerste muisklik naar zelfstandig computergebruik. Acht lessen van 90 minuten.
              </p>
              <div
                aria-labelledby="pakket-b-uitvoeringen"
                className="rounded-xl border-2 border-gold/50 bg-paper p-4 sm:p-5 mb-5"
              >
                <h2 id="pakket-b-uitvoeringen" className="text-navy text-senior-sm font-semibold mb-3">
                  Kies uw taaluitvoering
                </h2>
                <ul className="list-none p-0 m-0 space-y-2.5">
                  {[
                    {
                      href: '#bestellen',
                      talen: ['nl'] as const,
                      prijs: `€${PAKKET_B_PRIJS}`,
                      uitleg: 'Alles in het Nederlands.',
                      beschikbaar: orderable,
                    },
                    {
                      href: '#bestellen-ar',
                      talen: ['ar-nl'] as const,
                      prijs: `€${PAKKET_B_AR_NL_PRIJS}`,
                      uitleg: 'Groot Arabisch, daaronder Nederlands.',
                      beschikbaar: arOrderable,
                    },
                    {
                      href: '#combinatie',
                      talen: ['nl', 'ar-nl'] as const,
                      prijs: `€${PAKKET_B_COMBINATIE_PRIJS}`,
                      uitleg: 'Twee complete uitvoeringen: beide hierboven.',
                      beschikbaar: combinatieOrderable,
                    },
                  ].map((optie) => (
                    <li key={optie.href}>
                      <a
                        href={optie.href}
                        className="flex items-center justify-between gap-3 rounded-lg border border-navy/15 bg-cream hover:border-gold px-4 py-3 min-h-[56px]"
                      >
                        <span className="min-w-0">
                          <TaalLabel talen={optie.talen} />
                          <span className="block text-navy/70 text-senior-xs leading-snug mt-1.5">
                            {optie.beschikbaar ? optie.uitleg : 'Nu niet te bestellen.'}
                          </span>
                        </span>
                        <span className="shrink-0 font-semibold text-navy text-senior-base">
                          {optie.prijs} <span aria-hidden>→</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="text-navy/70 text-senior-xs leading-relaxed mt-3 mb-0">
                  Eenmalig, inclusief btw, voor één locatie. Onbeperkt hergebruik en afdrukrechten.
                </p>
              </div>
              <p className="text-navy/75 text-senior-base leading-relaxed mb-5">
                Een complete, kant-en-klare cursus waarmee bibliotheken, buurthuizen,
                inloophuizen en andere organisaties volwassenen zonder computerervaring
                begeleiden: senioren, nieuwkomers en iedereen die digitaal zelfstandiger wil worden.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center flex-wrap gap-3">
                <a href={PAKKET_B_INKIJK_PDF} target="_blank" rel="noopener noreferrer" className={seniorBtnSecondary}>
                  Bekijk de gratis inkijk
                </a>
                <a href={PAKKET_B_INKIJK_PDF} download={PAKKET_B_INKIJK_BESTAND} className={seniorBtnSecondary}>
                  Download de inkijk
                </a>
              </div>
              <p className="mt-4 text-navy/70 text-senior-sm leading-relaxed mb-0">
                Het inkijkexemplaar is gratis en in het Nederlands. Voorbeelden van de tweetalige
                uitvoering ziet u verderop op deze pagina.
              </p>
            </div>
            <PakketBHeroBeelden />
          </div>
        </div>
      </section>

      <section aria-labelledby="pakket-b-voordelen" className="bg-paper border-y border-navy/10">
        <div className="max-w-senior mx-auto px-5 sm:px-6 py-10 md:py-12">
          <h2 id="pakket-b-voordelen" className="sr-only">
            Belangrijkste voordelen
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 list-none p-0 m-0">
            {[
              'Acht lessen van 90 minuten',
              'Onbeperkt hergebruik',
              'Inclusief afdrukrechten',
              'Geen abonnement',
            ].map((item) => (
              <li
                key={item}
                className="rounded-xl bg-cream border border-navy/8 px-4 py-4 text-navy text-senior-sm font-semibold"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="pakket-b-doel" className="bg-cream py-12 md:py-14">
        <div className="max-w-senior mx-auto px-5 sm:px-6">
          <h2 id="pakket-b-doel" className="font-serif text-navy text-[1.45rem] sm:text-[1.65rem] font-semibold leading-tight mb-4">
            Digitale zelfstandigheid, met meer vertrouwen
          </h2>
          <p className="text-navy/75 text-senior-base leading-relaxed max-w-3xl mb-0">
            De cursus helpt deelnemers zelfstandiger te worden op de computer. Elke les bouwt
            vertrouwen op, stap voor stap. Vrijwilligers hoeven de uitleg niet zelf te bedenken: het
            draaiboek, de beamer en de kaarten nemen dat werk uit handen.
          </p>
        </div>
      </section>

      <section aria-labelledby="pakket-b-voor-wie" className="bg-paper border-y border-navy/10 py-12 md:py-14">
        <div className="max-w-senior mx-auto px-5 sm:px-6">
          <h2 id="pakket-b-voor-wie" className="font-serif text-navy text-[1.45rem] sm:text-[1.65rem] font-semibold leading-tight mb-4">
            Voor organisaties die zelf lesgeven
          </h2>
          <p className="text-navy/75 text-senior-base leading-relaxed max-w-3xl mb-6">
            De cursus is gemaakt voor begeleiders en vrijwilligers. U volgt het draaiboek. Deelnemers
            kijken, doen na en voeren de handeling daarna zelf uit.
          </p>
          <ul className="grid sm:grid-cols-2 gap-3 list-none p-0 m-0 max-w-3xl">
            {[
              'Bibliotheken kunnen een vaste laptopreeks aanbieden, les na les.',
              'Buurthuizen kunnen dezelfde lessen opnieuw gebruiken voor een volgende groep.',
              'Inloophuizen krijgen eenvoudige taal, grote stappen en tijd om te oefenen.',
              'Taalhuizen en inloophuizen met Arabischsprekende deelnemers gebruiken de tweetalige uitvoering.',
              'Andere organisaties gebruiken het materiaal op één locatie, met meerdere begeleiders.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-navy/80 text-senior-sm leading-relaxed">
                <Check className="text-gold shrink-0 mt-0.5" size={18} aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="pakket-b-lessen" className="bg-slate py-12 md:py-14">
        <div className="max-w-senior mx-auto px-5 sm:px-6">
          <h2 id="pakket-b-lessen" className="font-serif text-navy text-[1.45rem] sm:text-[1.65rem] font-semibold leading-tight mb-3">
            Acht lessen, in een vaste volgorde
          </h2>
          <p className="text-navy/70 text-senior-sm leading-relaxed max-w-2xl mb-6">
            Elke les duurt 90 minuten: 75 minuten kernles en 15 minuten reserve.
          </p>
          <ol className="grid sm:grid-cols-2 gap-3 list-none p-0 m-0">
            {PAKKET_B_LESSEN.map((lesItem) => (
              <li key={lesItem.code} className="flex gap-3 rounded-xl bg-paper border border-navy/8 px-4 py-3">
                <span className="font-bold text-gold shrink-0">{lesItem.code}</span>
                <span className="text-navy text-senior-sm">{lesItem.title}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="pakket-b-inhoud" className="bg-cream py-12 md:py-14">
        <div className="max-w-senior mx-auto px-5 sm:px-6">
          <h2 id="pakket-b-inhoud" className="font-serif text-navy text-[1.45rem] sm:text-[1.65rem] font-semibold leading-tight mb-4">
            Wat zit er in de download
          </h2>
          <p className="text-navy/75 text-senior-base leading-relaxed max-w-3xl mb-6">
            Meer dan 500 pagina&apos;s zorgvuldig ontwikkeld lesmateriaal, inclusief presentaties,
            draaiboeken, deelnemerskaarten en praktische oefeningen.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: 'Voor de begeleider',
                items: [
                  'Start hier',
                  'Bestandenoverzicht',
                  'Draaiboeken',
                  'Beamerpresentaties',
                  'Startklaar',
                  'Afdruklijsten',
                ],
              },
              {
                title: 'Voor de deelnemer',
                items: [
                  'Deelnemerskaarten',
                  'Oefenkaarten',
                  'Begrippenkaarten',
                  'Stappenkaarten',
                  'Ik-kan-kaarten',
                  'Hulp bij vastlopen',
                ],
              },
              {
                title: 'Om te oefenen',
                items: [
                  'Lokale oefenbestanden',
                  'Eindmissies',
                  'Pincodevarianten waar die nodig zijn',
                  'Les 6: oefenen met het printvenster',
                  'Les 7: downloaden en lokaal uploaden oefenen',
                ],
              },
            ].map((groep) => (
              <article key={groep.title} className="rounded-xl bg-paper border border-navy/8 px-5 py-5">
                <h3 className="font-serif text-navy font-semibold text-senior-base mb-3">{groep.title}</h3>
                <ul className="space-y-2 list-none p-0 m-0">
                  {groep.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-navy/75 text-senior-sm">
                      <Check className="text-gold shrink-0 mt-0.5" size={16} aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="pakket-b-nodig" className="bg-paper border-y border-navy/10 py-12 md:py-14">
        <div className="max-w-senior mx-auto px-5 sm:px-6">
          <h2 id="pakket-b-nodig" className="font-serif text-navy text-[1.45rem] sm:text-[1.65rem] font-semibold leading-tight mb-4">
            Wat u vooraf nodig heeft
          </h2>
          <ul className="space-y-2 list-none p-0 m-0 max-w-3xl">
            {[
              'Windows 11 met Nederlandse schermtaal.',
              'Een laptop, oplader, muis en touchpad.',
              'Een werkend locatie-oefenaccount en de lokale oefenbestanden.',
              'Een beamer, en toegang tot afdrukken voor de kaarten.',
              'De vrijwilliger controleert vooraf de Windows-taal, de toetsenbordindeling, de rechten van het account en de pincodevariant.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-navy/80 text-senior-sm leading-relaxed">
                <Check className="text-gold shrink-0 mt-0.5" size={18} aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="inkijk" aria-labelledby="pakket-b-inkijk" className="bg-cream py-12 md:py-14 scroll-mt-24">
        <div className="max-w-senior mx-auto px-5 sm:px-6">
          <h2 id="pakket-b-inkijk" className="font-serif text-navy text-[1.45rem] sm:text-[1.65rem] font-semibold leading-tight mb-3">
            Bekijk het gratis inkijkexemplaar
          </h2>
          <p className="text-navy/70 text-senior-base leading-relaxed max-w-2xl mb-6">
            Eerst dezelfde deelnemerskaart van les B5 in het Nederlands en in Arabisch + Nederlands.
            Daarna de overige voorbeelden. Tik of klik op een voorbeeld om het groter te bekijken.
          </p>
          <div className="mb-8">
            <PakketBProductVergelijking />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center flex-wrap gap-3 mb-8">
            <a href={PAKKET_B_INKIJK_PDF} target="_blank" rel="noopener noreferrer" className={seniorBtnPrimary}>
              Bekijk de inkijk
            </a>
            <a href={PAKKET_B_INKIJK_PDF} download={PAKKET_B_INKIJK_BESTAND} className={seniorBtnSecondary}>
              Download de inkijk
            </a>
          </div>
          <PakketBInkijk beelden={PAKKET_B_INKIJK_BEELDEN} />
        </div>
      </section>

      <section id="licentie" aria-labelledby="pakket-b-licentie" className="bg-slate py-12 md:py-14 scroll-mt-24">
        <div className="max-w-senior mx-auto px-5 sm:px-6">
          <h2 id="pakket-b-licentie" className="font-serif text-navy text-[1.45rem] sm:text-[1.65rem] font-semibold leading-tight mb-4">
            Licentie en prijs
          </h2>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <TaalLabel talen={['nl']} />
            <span className="text-navy text-senior-base font-semibold">€{PAKKET_B_PRIJS}</span>
            <TaalLabel talen={['ar-nl']} />
            <span className="text-navy text-senior-base font-semibold">€{PAKKET_B_AR_NL_PRIJS}</span>
            <TaalLabel talen={['nl', 'ar-nl']} />
            <span className="text-navy text-senior-base font-semibold">€{PAKKET_B_COMBINATIE_PRIJS}</span>
          </div>
          <p className="text-navy text-senior-base font-semibold mb-4">
            Eenmalig inclusief btw, voor één locatie.
          </p>
          <ul className="space-y-2 list-none p-0 m-0 max-w-3xl mb-6">
            {[
              'Onbeperkt hergebruik voor eigen lesgroepen op die locatie.',
              'Afdrukrechten voor de eigen deelnemers.',
              'Gebruik door meerdere vrijwilligers en lesbegeleiders op die locatie.',
              'Geen abonnement en geen bedrag per deelnemer.',
              'Doorverkoop en verspreiding naar andere organisaties of vestigingen zijn niet toegestaan.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-navy/80 text-senior-sm leading-relaxed">
                <Check className="text-gold shrink-0 mt-0.5" size={18} aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div id="bestellen" className="rounded-xl bg-paper border border-navy/8 px-5 py-5 max-w-2xl scroll-mt-24">
            <p className="mb-2">
              <TaalLabel talen={['nl']} />
            </p>
            <p className="text-navy text-senior-sm font-semibold mb-2">
              {orderable
                ? 'Nederlandse uitvoering bestellen'
                : 'Het lespakket is binnenkort te bestellen'}
            </p>
            <p className="text-navy/75 text-senior-sm leading-relaxed mb-4">
              {orderable
                ? 'Eenmalig €199 inclusief btw. Na betaling ontvangt u de ZIP per e-mail. Pak het bestand uit en open eerst Start hier.'
                : 'Bekijk alvast het gratis inkijkexemplaar om te zien hoe de lessen zijn opgebouwd.'}
            </p>
            <ProductSpecificCheckout
              checkoutEnabled={orderable}
              referenceId={PAKKET_B_NL_REFERENCE}
              price={PAKKET_B_PRIJS}
              productLabel={`${NAAM_ZELFREDZAAMHEID} — Nederlands`}
              emailFieldId="pakket-b-nl-email"
              consentFieldId="pakket-b-nl-consent"
              submitLabel="Bestel de Nederlandse uitvoering — €199"
              unavailableText="Online bestellen is tijdelijk niet beschikbaar. Neem contact op via support@seniorease.nl."
            />
            <p className="text-navy/75 text-senior-sm leading-relaxed mt-4 mb-4">
              Heeft uw organisatie meer dan één locatie? Vraag dan een offerte aan.
            </p>
            <Link href="/contact" className={seniorBtnSecondary}>
              Offerte aanvragen
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="pakket-b-arabisch" className="bg-paper border-y border-navy/10 py-12 md:py-16">
        <div className="max-w-senior mx-auto px-5 sm:px-6">
          <p className="text-gold font-bold text-senior-sm uppercase tracking-wide mb-2">Tweetalige uitvoering</p>
          <h2 id="pakket-b-arabisch" className="font-serif text-navy text-[1.45rem] sm:text-[1.75rem] font-semibold leading-tight mb-3">
            Tweetalig: Arabisch + Nederlands
          </h2>
          <p className="mb-4">
            <TaalLabel talen={['ar-nl']} />
          </p>
          <p className="text-navy/80 text-senior-base leading-relaxed max-w-3xl mb-4">
            Dezelfde acht lessen, met groot Arabisch en daaronder Nederlands.
          </p>
          <p className="text-navy/75 text-senior-base leading-relaxed max-w-3xl mb-4">
            Beide talen staan op dezelfde pagina, met dezelfde afbeeldingen en dezelfde stapnummers.
            Zo kunnen deelnemers en vrijwilligers samen werken, ook als de deelnemer het Nederlands
            nog aan het leren is.
          </p>
          <p className="text-navy text-senior-base font-semibold leading-relaxed max-w-3xl mb-6">
            Eenmalig €{PAKKET_B_AR_NL_PRIJS} inclusief btw voor één locatie.
          </p>
          <PakketBProductVergelijking />
          <div id="bestellen-ar" className="rounded-xl bg-cream border border-navy/8 px-5 py-5 max-w-2xl scroll-mt-24 mt-8">
            <p className="mb-2">
              <TaalLabel talen={['ar-nl']} />
            </p>
            <p className="text-navy text-senior-sm font-semibold mb-2">
              {arOrderable
                ? 'Tweetalige uitvoering bestellen'
                : 'Tweetalig bestellen is nu niet beschikbaar'}
            </p>
            <p className="text-navy/75 text-senior-sm leading-relaxed mb-4">
              {arOrderable
                ? 'Eenmalig €299 inclusief btw. Na betaling ontvangt u de ZIP per e-mail. Pak het bestand uit en open eerst Start hier.'
                : 'De bestelling opent zodra de prijsconfiguratie voor deze uitvoering beschikbaar is.'}
            </p>
            <ProductSpecificCheckout
              checkoutEnabled={arOrderable}
              referenceId={PAKKET_B_AR_NL_REFERENCE}
              price={PAKKET_B_AR_NL_PRIJS}
              productLabel={`${NAAM_ZELFREDZAAMHEID} — Arabisch + Nederlands`}
              emailFieldId="pakket-b-ar-email"
              consentFieldId="pakket-b-ar-consent"
              submitLabel="Bestel de tweetalige uitvoering — €299"
              unavailableText="Online bestellen is tijdelijk niet beschikbaar. Neem contact op via support@seniorease.nl."
            />
          </div>
          <div id="combinatie" className="rounded-xl bg-cream border border-navy/8 px-5 py-5 max-w-2xl scroll-mt-24 mt-6">
            <p className="mb-2">
              <TaalLabel talen={['nl', 'ar-nl']} />
            </p>
            <p className="text-navy text-senior-sm font-semibold mb-2">
              {combinatieOrderable
                ? 'Beide taaluitvoeringen bestellen'
                : 'De combinatie is nu niet te bestellen'}
            </p>
            <p className="text-navy/75 text-senior-sm leading-relaxed mb-4">
              {combinatieOrderable
                ? 'U ontvangt twee complete uitvoeringen van alle acht lessen: de Nederlandse en de Arabisch-Nederlandse, elk als eigen ZIP. Eenmalig €399 inclusief btw voor één locatie.'
                : 'De combinatie opent zodra de prijsconfiguratie beschikbaar is.'}
            </p>
            <ProductSpecificCheckout
              checkoutEnabled={combinatieOrderable}
              referenceId={PAKKET_B_COMBINATIE_REFERENCE}
              price={PAKKET_B_COMBINATIE_PRIJS}
              productLabel={`${NAAM_ZELFREDZAAMHEID} — beide taaluitvoeringen`}
              emailFieldId="pakket-b-combinatie-email"
              consentFieldId="pakket-b-combinatie-consent"
              submitLabel="Bestel beide taaluitvoeringen — €399"
              unavailableText="Online bestellen is tijdelijk niet beschikbaar. Neem contact op via support@seniorease.nl."
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="pakket-b-verschil" className="bg-cream py-12 md:py-14">
        <div className="max-w-senior mx-auto px-5 sm:px-6">
          <h2 id="pakket-b-verschil" className="font-serif text-navy text-[1.45rem] sm:text-[1.65rem] font-semibold leading-tight mb-6">
            Niet te verwarren met {NAAM_COMPUTER_BASIS}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <article className="rounded-xl border-2 border-gold/40 bg-paper px-5 py-6">
              <p className="text-gold font-bold text-senior-xs uppercase tracking-wide mb-2">Nieuwe cursus</p>
              <h3 className="font-serif text-navy text-senior-base font-semibold mb-3">
                {NAAM_ZELFREDZAAMHEID}
              </h3>
              <p className="text-navy/75 text-senior-sm leading-relaxed mb-0">
                Acht volledig voorbereide lessen van 90 minuten, met uitgebreide visuele lesmaterialen, draaiboeken, beamerpresentaties en praktische oefeningen. Inclusief organisatielicentie voor onbeperkt hergebruik op één locatie.
              </p>
            </article>
            <article className="rounded-xl border border-navy/10 bg-paper px-5 py-6">
              <p className="text-gold font-bold text-senior-xs uppercase tracking-wide mb-2">Bestaand themapakket</p>
              <h3 className="font-serif text-navy text-senior-base font-semibold mb-3">
                {NAAM_COMPUTER_BASIS}
              </h3>
              <p className="text-navy/75 text-senior-sm leading-relaxed mb-4">
                Vier lessen van 90 minuten. €19,95 voor eigen gebruik of één lesgroep. Losse lessen
                blijven €6,95. Ook onderdeel van de {NAAM_BASISBUNDEL}.
              </p>
              <Link
                href={PAKKET_B_BASIS_PATH}
                className="text-gold hover:text-gold-light font-semibold text-senior-sm min-h-[44px] inline-flex items-center"
              >
                Bekijk het vierlessenpakket →
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="pakket-b-faq" className="bg-slate py-12 md:py-14">
        <div className="max-w-senior mx-auto px-5 sm:px-6">
          <h2 id="pakket-b-faq" className="font-serif text-navy text-[1.45rem] sm:text-[1.65rem] font-semibold leading-tight mb-6">
            Veelgestelde vragen
          </h2>
          <div className="max-w-2xl space-y-4">
            {faq.map((item) => (
              <details key={item.question} className="group rounded-xl bg-paper border border-navy/8 px-5 py-4">
                <summary className="font-semibold text-navy text-senior-sm cursor-pointer list-none flex items-center justify-between gap-3 min-h-[44px]">
                  {item.question}
                  <span className="text-gold text-xl leading-none group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-navy/70 text-senior-sm leading-relaxed mt-3 mb-1">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
