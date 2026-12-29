'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Laptop, Monitor, Search, Smartphone, Tablet } from 'lucide-react';
import { formatPrijs } from '@/app/lesmateriaal/lesmateriaal-data';
import { NAAM_ZELFREDZAAMHEID } from '@/app/lesmateriaal/winkel-namen';
import { TaalLabel } from '@/app/lesmateriaal/TaalMarkering';
import { WINKEL_QUERY_KEY } from '@/app/lesmateriaal/WinkelTerugLink';
import {
  WINKEL_DEVICE_LABEL,
  WINKEL_LANGUAGE_COMPACT,
  WINKEL_TOPICS,
  filterWinkelProducten,
  listWinkelProducten,
  topicHeeftMeertaligeUitvoering,
  winkelKindLabel,
  zoekWinkelProducten,
  type WinkelAvailability,
  type WinkelDevice,
  type WinkelKind,
  type WinkelLanguage,
  type WinkelProduct,
} from '@/app/lesmateriaal/winkel-catalogus';

const DEVICE_CHOICES: WinkelDevice[] = ['pc', 'laptop', 'tablet', 'smartphone'];
const LANGUAGE_CHOICES: WinkelLanguage[] = ['nl', 'ar-nl'];
const KIND_CHOICES: { id: WinkelKind; help: string }[] = [
  { id: 'los', help: 'Eén les van ongeveer 90 minuten.' },
  { id: 'thema', help: 'Vier lessen over één onderwerp.' },
  { id: 'cursus', help: 'Een langere cursus van acht lessen.' },
  { id: 'bundel', help: 'Meerdere themapakketten voor één locatie.' },
];

const GROEP_VOLGORDE: { kind: WinkelKind; titel: string }[] = [
  { kind: 'cursus', titel: 'Complete cursussen' },
  { kind: 'bundel', titel: 'Bundel voor organisaties' },
  { kind: 'thema', titel: 'Themapakketten' },
  { kind: 'los', titel: 'Losse lessen' },
];

const TWEETALIG_HULPTEKST = `Op dit moment is alleen de cursus ${NAAM_ZELFREDZAAMHEID} tweetalig verkrijgbaar.`;

const DEVICE_ICON = {
  pc: Monitor,
  laptop: Laptop,
  tablet: Tablet,
  smartphone: Smartphone,
} as const;

function firstParam(value: string | null): string {
  return value?.trim() ?? '';
}

export function WinkelOverzicht({
  availability,
  bestelLos = false,
}: {
  availability: WinkelAvailability;
  bestelLos?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const products = useMemo(() => listWinkelProducten(availability), [availability]);

  const device = firstParam(searchParams.get('apparaat')) as WinkelDevice | '';
  const topic = firstParam(searchParams.get('onderwerp'));
  const kind = (firstParam(searchParams.get('soort')) as WinkelKind | '') || (bestelLos ? 'los' : '');
  const language = firstParam(searchParams.get('taal')) as WinkelLanguage | '';
  const zoek = firstParam(searchParams.get('zoek'));
  const [zoekVeld, setZoekVeld] = useState(zoek);
  const zoekActief = zoekVeld.trim();
  const toonLos = searchParams.get('los') === '1' || kind === 'los' || Boolean(zoekActief);
  const helpOpen = searchParams.get('hulp') === '1';
  const filtersOpen = searchParams.get('filters') === '1';
  const [helpStep, setHelpStep] = useState(0);
  const [helpTopic, setHelpTopic] = useState('');
  const [helpDevice, setHelpDevice] = useState<WinkelDevice | ''>('');
  const [helpKind, setHelpKind] = useState<WinkelKind | ''>('');
  const [helpLanguage, setHelpLanguage] = useState<WinkelLanguage | ''>('');

  const results = zoekWinkelProducten(
    filterWinkelProducten(products, {
      device,
      topic,
      kind,
      language,
      includeLoose: toonLos,
    }),
    zoekActief,
  );

  function updateQuery(next: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(next)) {
      if (!value) params.delete(key);
      else params.set(key, value);
    }
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  const helpResults = filterWinkelProducten(products, {
    topic: helpTopic,
    device: helpDevice,
    kind: helpKind,
    language: helpLanguage,
    includeLoose: helpKind === 'los' || helpLanguage === 'ar-nl',
  }).filter((product) => !product.announced || helpLanguage === 'ar-nl');

  const hasActiveChoice = Boolean(device || topic || kind || language || zoekActief);

  useEffect(() => {
    setZoekVeld(zoek);
  }, [zoek]);

  function voerZoekUit() {
    const waarde = zoekVeld.trim();
    updateQuery({ zoek: waarde || null, hulp: null, los: waarde ? '1' : searchParams.get('los') });
  }

  useEffect(() => {
    sessionStorage.setItem(WINKEL_QUERY_KEY, searchParams.toString());
  }, [searchParams]);

  return (
    <section aria-labelledby="winkel-heading" className="mb-14 md:mb-16">
      <h2 id="winkel-heading" className="font-serif text-navy text-[1.5rem] sm:text-[1.75rem] font-semibold mb-3">
        Het aanbod
      </h2>
      <p className="text-navy/75 text-senior-base leading-relaxed max-w-2xl mb-6">
        Kies hieronder een product. Zoeken of filteren is optioneel.
      </p>

      <label htmlFor="winkel-zoek" className="block text-navy text-senior-sm font-semibold mb-2">
        Zoeken in het lesmateriaal
      </label>
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gold pointer-events-none"
            size={22}
            strokeWidth={2}
            aria-hidden
          />
          <input
            id="winkel-zoek"
            type="search"
            value={zoekVeld}
            onChange={(event) => setZoekVeld(event.target.value)}
            placeholder="Bijvoorbeeld WhatsApp, ChatGPT of een losse les"
            className="w-full min-h-[52px] pl-12 pr-4 py-3 rounded-xl border-2 border-navy/15 bg-paper text-navy text-senior-sm placeholder:text-navy/45 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
            onKeyDown={(event) => {
              if (event.key !== 'Enter') return;
              event.preventDefault();
              voerZoekUit();
            }}
            onBlur={() => {
              if (zoekVeld.trim() === zoek) return;
              voerZoekUit();
            }}
          />
        </div>
        <button
          type="button"
          onClick={voerZoekUit}
          className="inline-flex items-center justify-center min-h-[52px] px-5 font-semibold text-white bg-gold rounded-full border-2 border-navy/25"
        >
          Zoeken
        </button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-5">
        <button
          type="button"
          onClick={() => updateQuery({ filters: filtersOpen ? null : '1' })}
          className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 font-semibold text-navy bg-paper rounded-full border-2 border-navy/20"
          aria-expanded={filtersOpen}
        >
          {filtersOpen ? 'Filters verbergen' : 'Filteren (optioneel)'}
        </button>
        <button
          type="button"
          onClick={() => updateQuery({ hulp: helpOpen ? null : '1' })}
          className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 font-semibold text-gold"
        >
          Help mij kiezen
        </button>
        {!toonLos && !kind ? (
          <button
            type="button"
            onClick={() => updateQuery({ los: '1' })}
            className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 font-semibold text-navy"
          >
            Toon de losse lessen
          </button>
        ) : null}
      </div>

      {filtersOpen ? (
        <div className="rounded-xl border border-navy/10 bg-paper p-5 mb-8 space-y-5">
          <div>
            <p className="text-navy text-senior-sm font-semibold mb-3">Onderwerp</p>
            <div className="flex flex-wrap gap-3">
              {WINKEL_TOPICS.map((item) => (
                <ChoiceChip
                  key={item.id}
                  label={item.label}
                  hint={
                    topicHeeftMeertaligeUitvoering(item.id, products)
                      ? 'Ook tweetalig lesmateriaal'
                      : undefined
                  }
                  active={topic === item.id}
                  onClick={() =>
                    updateQuery({ onderwerp: topic === item.id ? null : item.id, filters: '1' })
                  }
                />
              ))}
            </div>
          </div>
          <div>
            <p className="text-navy text-senior-sm font-semibold mb-3">Soort</p>
            <div className="flex flex-wrap gap-3">
              {KIND_CHOICES.map((item) => (
                <ChoiceChip
                  key={item.id}
                  label={winkelKindLabel(item.id)}
                  hint={item.help}
                  active={kind === item.id}
                  onClick={() =>
                    updateQuery({
                      soort: kind === item.id ? null : item.id,
                      los: item.id === 'los' ? '1' : null,
                      filters: '1',
                    })
                  }
                />
              ))}
            </div>
          </div>
          <div>
            <p className="text-navy text-senior-sm font-semibold mb-3">Apparaat</p>
            <div className="flex flex-wrap gap-3">
              {DEVICE_CHOICES.map((item) => (
                <ChoiceChip
                  key={item}
                  label={WINKEL_DEVICE_LABEL[item]}
                  icon={item}
                  active={device === item}
                  onClick={() =>
                    updateQuery({ apparaat: device === item ? null : item, filters: '1' })
                  }
                />
              ))}
            </div>
          </div>
          <div>
            <p className="text-navy text-senior-sm font-semibold mb-3">Taal</p>
            <div className="flex flex-wrap gap-3">
              <ChoiceChip
                label="Alle talen"
                active={!language}
                onClick={() => updateQuery({ taal: null, filters: '1' })}
              />
              {LANGUAGE_CHOICES.map((item) => (
                <ChoiceChip
                  key={item}
                  label={WINKEL_LANGUAGE_COMPACT[item]}
                  active={language === item}
                  onClick={() => updateQuery({ taal: item, filters: '1' })}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {helpOpen ? (
        <div className="rounded-xl border border-navy/10 bg-paper p-5 mb-8">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h3 className="font-serif text-navy text-senior-base font-semibold m-0">Help mij kiezen</h3>
            <button
              type="button"
              onClick={() => updateQuery({ hulp: null })}
              className="min-h-[44px] px-3 font-semibold text-gold"
            >
              Sluiten
            </button>
          </div>
          {helpStep === 0 ? (
            <HelpQuestion
              question="Wat willen uw deelnemers leren?"
              onSkip={() => setHelpStep(1)}
            >
              {WINKEL_TOPICS.map((item) => (
                <ChoiceChip
                  key={item.id}
                  label={item.label}
                  hint={
                    topicHeeftMeertaligeUitvoering(item.id, products)
                      ? 'Ook tweetalig lesmateriaal'
                      : undefined
                  }
                  active={helpTopic === item.id}
                  onClick={() => {
                    setHelpTopic(item.id);
                    setHelpStep(1);
                  }}
                />
              ))}
            </HelpQuestion>
          ) : null}
          {helpStep === 1 ? (
            <HelpQuestion
              question="Welk apparaat gebruiken de deelnemers?"
              onSkip={() => setHelpStep(2)}
              onBack={() => setHelpStep(0)}
            >
              {DEVICE_CHOICES.map((item) => (
                <ChoiceChip
                  key={item}
                  label={WINKEL_DEVICE_LABEL[item]}
                  icon={item}
                  active={helpDevice === item}
                  onClick={() => {
                    setHelpDevice(item);
                    setHelpStep(2);
                  }}
                />
              ))}
            </HelpQuestion>
          ) : null}
          {helpStep === 2 ? (
            <HelpQuestion
              question="Wilt u één les, een themapakket of een langere cursus?"
              onSkip={() => setHelpStep(3)}
              onBack={() => setHelpStep(1)}
            >
              {KIND_CHOICES.map((item) => (
                <ChoiceChip
                  key={item.id}
                  label={winkelKindLabel(item.id)}
                  hint={item.help}
                  active={helpKind === item.id}
                  onClick={() => {
                    setHelpKind(item.id);
                    setHelpStep(3);
                  }}
                />
              ))}
            </HelpQuestion>
          ) : null}
          {helpStep === 3 ? (
            <HelpQuestion
              question="In welke taal hebben uw deelnemers het lesmateriaal nodig?"
              skipLabel="Maakt niet uit"
              onSkip={() => {
                setHelpLanguage('');
                setHelpStep(4);
              }}
              onBack={() => setHelpStep(2)}
            >
              {LANGUAGE_CHOICES.map((item) => (
                <ChoiceChip
                  key={item}
                  label={WINKEL_LANGUAGE_COMPACT[item]}
                  active={helpLanguage === item}
                  onClick={() => {
                    setHelpLanguage(item);
                    setHelpStep(4);
                  }}
                />
              ))}
            </HelpQuestion>
          ) : null}
          {helpStep >= 4 ? (
            <div>
              {helpLanguage === 'ar-nl' ? (
                <p className="text-navy text-senior-sm font-semibold leading-relaxed mb-2">
                  {TWEETALIG_HULPTEKST}
                </p>
              ) : null}
              <p className="text-navy/80 text-senior-sm leading-relaxed mb-4">
                {helpResults.length === 0
                  ? 'Er is geen lesmateriaal dat bij al deze antwoorden past. Verruim een keuze of sla een vraag over.'
                  : `Er ${helpResults.length === 1 ? 'is 1 mogelijkheid' : `zijn ${helpResults.length} mogelijkheden`}.`}
              </p>
              <div className="flex flex-wrap gap-3 mb-4">
                <button
                  type="button"
                  onClick={() => setHelpStep(0)}
                  className="min-h-[44px] px-4 font-semibold text-navy rounded-full border-2 border-navy/20"
                >
                  Antwoorden aanpassen
                </button>
                {helpResults.length === 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setHelpKind('');
                      setHelpDevice('');
                      setHelpLanguage('');
                      setHelpStep(4);
                    }}
                    className="min-h-[44px] px-4 font-semibold text-navy rounded-full border-2 border-navy/20"
                  >
                    Alleen op onderwerp zoeken
                  </button>
                ) : null}
              </div>
              <ProductList products={helpResults} compact />
            </div>
          ) : null}
        </div>
      ) : null}

      <div id="themapakketten" className="scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 min-h-[44px]">
          <p className="text-navy text-senior-sm font-semibold m-0">
            {hasActiveChoice
              ? results.length === 1
                ? '1 resultaat'
                : `${results.length} resultaten`
              : `${results.length} producten`}
          </p>
          {hasActiveChoice ? (
            <button
              type="button"
              onClick={() =>
                updateQuery({
                  apparaat: null,
                  onderwerp: null,
                  soort: null,
                  taal: null,
                  zoek: null,
                  los: null,
                  filters: null,
                })
              }
              className="min-h-[44px] font-semibold text-gold"
            >
              Alles weer tonen
            </button>
          ) : null}
        </div>
        {results.length === 0 ? (
          <div className="rounded-xl border border-navy/10 bg-paper p-5">
            <p className="text-navy text-senior-base mb-4">
              Er is geen lesmateriaal bij deze keuze. U kunt de selectie verruimen.
            </p>
            <button
              type="button"
              onClick={() =>
                updateQuery({
                  apparaat: null,
                  onderwerp: null,
                  soort: null,
                  taal: null,
                  zoek: null,
                  los: null,
                  filters: null,
                })
              }
              className="inline-flex items-center justify-center min-h-[48px] px-5 font-semibold text-white bg-gold rounded-full border-2 border-navy/25"
            >
              Toon alle lesmaterialen
            </button>
          </div>
        ) : (
          <GroupedProductList products={results} />
        )}
        {language === 'ar-nl' ? (
          <p className="text-navy/75 text-senior-sm leading-relaxed mt-4 mb-0">{TWEETALIG_HULPTEKST}</p>
        ) : null}
      </div>
    </section>
  );
}

function HelpQuestion({
  question,
  onSkip,
  onBack,
  skipLabel = 'Deze vraag overslaan',
  children,
}: {
  question: string;
  skipLabel?: string;
  onSkip: () => void;
  onBack?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-navy text-senior-base font-semibold mb-4">{question}</p>
      <div className="flex flex-wrap gap-3 mb-4">{children}</div>
      <div className="flex flex-wrap gap-3">
        {onBack ? (
          <button type="button" onClick={onBack} className="min-h-[44px] font-semibold text-gold">
            Vorige vraag
          </button>
        ) : null}
        <button type="button" onClick={onSkip} className="min-h-[44px] font-semibold text-navy">
          {skipLabel}
        </button>
      </div>
    </div>
  );
}

function ChoiceChip({
  label,
  hint,
  icon,
  active,
  onClick,
}: {
  label: string;
  hint?: string;
  icon?: WinkelDevice;
  active?: boolean;
  onClick: () => void;
}) {
  const Icon = icon ? DEVICE_ICON[icon] : null;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-[48px] px-4 py-3 rounded-full border-2 text-left inline-flex items-center gap-2 ${
        active ? 'border-gold bg-cream' : 'border-navy/15 bg-white'
      }`}
    >
      {Icon ? <Icon size={22} strokeWidth={2} className="text-gold shrink-0" aria-hidden /> : null}
      <span>
        <span className="block font-semibold text-navy text-senior-sm">{label}</span>
        {hint ? <span className="block text-navy/65 text-senior-xs">{hint}</span> : null}
      </span>
    </button>
  );
}

function GroupedProductList({ products }: { products: WinkelProduct[] }) {
  const groepen = GROEP_VOLGORDE.map((groep) => ({
    ...groep,
    items: products.filter((product) => product.kind === groep.kind),
  })).filter((groep) => groep.items.length > 0);
  if (groepen.length <= 1) {
    return <ProductList products={products} />;
  }
  return (
    <div className="space-y-8">
      {groepen.map((groep) => (
        <section key={groep.kind} aria-label={groep.titel}>
          <h3 className="font-serif text-navy text-[1.3rem] sm:text-[1.45rem] font-semibold mb-3">
            {groep.titel}
          </h3>
          <ProductList products={groep.items} />
        </section>
      ))}
    </div>
  );
}

function ProductList({
  products,
  compact = false,
}: {
  products: WinkelProduct[];
  compact?: boolean;
}) {
  const themaRaster = !compact && products.every((product) => product.kind === 'thema' || product.kind === 'los');
  return (
    <ul
      className={`grid gap-3 list-none p-0 m-0 items-stretch ${
        compact ? '' : themaRaster ? 'sm:grid-cols-2 xl:grid-cols-3' : 'sm:grid-cols-2'
      }`}
    >
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}

function kaartKnopLabel(kind: WinkelKind): string {
  if (kind === 'thema') return 'Bekijk pakket';
  if (kind === 'cursus') return 'Bekijk cursus';
  if (kind === 'bundel') return 'Bekijk bundel';
  return 'Bekijk les';
}

function lessenLabel(product: WinkelProduct): string {
  if (product.kind === 'bundel') return '7 themapakketten';
  if (product.lessonCount === 1) return '1 les';
  return `${product.lessonCount} lessen`;
}

function ProductCard({ product }: { product: WinkelProduct }) {
  const Icon = product.Icon;
  const featured = product.kind === 'cursus' || product.kind === 'bundel';
  const tweetalig = product.languages.includes('ar-nl');
  const prijsLabel =
    product.announced || product.priceEur == null
      ? 'Nog niet te bestellen'
      : `${formatPrijs(product.priceEur)} inclusief btw`;
  const knop = kaartKnopLabel(product.kind);

  return (
    <Link
      href={product.href}
      aria-label={`${knop}: ${product.name}`}
      className={`h-full flex flex-col rounded-xl p-4 no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 ${
        tweetalig
          ? 'border-2 border-gold bg-gold/[0.07]'
          : featured
            ? 'border-2 border-gold/50 bg-paper'
            : 'border border-navy/10 bg-paper'
      }`}
    >
      <div className="flex items-start gap-3 mb-2">
        <span className="shrink-0 w-11 h-11 rounded-xl bg-gold/15 text-gold flex items-center justify-center">
          <Icon size={22} strokeWidth={2} aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="text-gold font-bold text-senior-xs uppercase tracking-wide m-0">
            {winkelKindLabel(product.kind)}
            {product.announced ? ' · aangekondigd' : ''}
          </p>
          <h3 className="font-serif text-navy font-semibold leading-snug text-[1.15rem] m-0">
            {product.name}
          </h3>
        </div>
      </div>
      <p className="text-navy/75 text-senior-sm leading-relaxed mb-3">
        {product.shopSummary}
      </p>
      <p className="text-navy/80 text-senior-sm m-0 mb-2">{lessenLabel(product)}</p>
      <p className="mb-2">
        <TaalLabel talen={product.languages} />
      </p>
      <p className="text-navy font-semibold text-senior-sm m-0 mb-3">{prijsLabel}</p>
      <span className="mt-auto inline-flex items-center justify-center min-h-[48px] px-5 font-semibold text-white bg-gold rounded-full border-2 border-navy/25 self-start">
        {knop}
      </span>
    </Link>
  );
}
