'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Laptop, Monitor, Smartphone, Tablet } from 'lucide-react';
import { formatPrijs } from '@/app/lesmateriaal/lesmateriaal-data';
import { PakketBTaalVergelijking } from '@/app/lesmateriaal/pakket-b/PakketBTaalVergelijking';
import {
  WINKEL_DEVICE_LABEL,
  WINKEL_LANGUAGE_COMPACT,
  WINKEL_TOPICS,
  filterWinkelProducten,
  listWinkelProducten,
  winkelKindLabel,
  type WinkelAvailability,
  type WinkelDevice,
  type WinkelKind,
  type WinkelLanguage,
  type WinkelPreview,
  type WinkelProduct,
} from '@/app/lesmateriaal/winkel-catalogus';

type Ingang = 'apparaat' | 'onderwerp' | 'soort' | '';

const DEVICE_CHOICES: WinkelDevice[] = ['pc', 'laptop', 'tablet', 'smartphone'];
const LANGUAGE_CHOICES: WinkelLanguage[] = ['nl', 'ar-nl'];
const KIND_CHOICES: { id: WinkelKind; help: string }[] = [
  { id: 'los', help: 'Eén les van ongeveer 90 minuten.' },
  { id: 'thema', help: 'Vier lessen over één onderwerp.' },
  { id: 'cursus', help: 'Een langere cursus van acht lessen.' },
  { id: 'bundel', help: 'Meerdere themapakketten voor één locatie.' },
];

const DEVICE_ICON = {
  pc: Monitor,
  laptop: Laptop,
  tablet: Tablet,
  smartphone: Smartphone,
} as const;

function firstParam(value: string | null): string {
  return value?.trim() ?? '';
}

function DeviceIcons({ devices }: { devices: WinkelDevice[] }) {
  return (
    <span className="inline-flex items-center gap-1.5 align-middle" aria-hidden>
      {devices.map((device) => {
        const Icon = DEVICE_ICON[device];
        return <Icon key={device} size={22} strokeWidth={2} className="text-gold shrink-0" />;
      })}
    </span>
  );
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

  const ingang = (firstParam(searchParams.get('ingang')) as Ingang) || '';
  const device = firstParam(searchParams.get('apparaat')) as WinkelDevice | '';
  const topic = firstParam(searchParams.get('onderwerp'));
  const kind = (firstParam(searchParams.get('soort')) as WinkelKind | '') || (bestelLos ? 'los' : '');
  const language = firstParam(searchParams.get('taal')) as WinkelLanguage | '';
  const helpOpen = searchParams.get('hulp') === '1';
  const [preview, setPreview] = useState<WinkelPreview | null>(null);
  const previewCloseRef = useRef<HTMLButtonElement | null>(null);
  const previewReturnRef = useRef<HTMLElement | null>(null);
  const [helpStep, setHelpStep] = useState(0);
  const [helpTopic, setHelpTopic] = useState('');
  const [helpDevice, setHelpDevice] = useState<WinkelDevice | ''>('');
  const [helpKind, setHelpKind] = useState<WinkelKind | ''>('');
  const [helpLanguage, setHelpLanguage] = useState<WinkelLanguage | ''>('');

  function openPreview(next: WinkelPreview) {
    previewReturnRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setPreview(next);
  }

  function closePreview() {
    setPreview(null);
  }

  const results = filterWinkelProducten(products, {
    device,
    topic,
    kind,
    language,
    includeLoose: kind === 'los',
  });

  function updateQuery(next: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(next)) {
      if (!value) params.delete(key);
      else params.set(key, value);
    }
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  useEffect(() => {
    if (!preview) {
      previewReturnRef.current?.focus();
      return;
    }
    previewCloseRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePreview();
        return;
      }
      if (event.key !== 'Tab') return;
      const root = previewCloseRef.current?.closest('[role="dialog"]');
      if (!root) return;
      const focusable = [
        ...root.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [preview]);

  const helpResults = filterWinkelProducten(products, {
    topic: helpTopic,
    device: helpDevice,
    kind: helpKind,
    language: helpLanguage,
    includeLoose: helpKind === 'los',
  }).filter((product) => !product.announced || helpLanguage === 'ar-nl');

  const hasActiveChoice = Boolean(device || topic || kind || language);

  return (
    <section aria-labelledby="winkel-heading" className="mb-14 md:mb-16">
      <h2 id="winkel-heading" className="font-serif text-navy text-[1.5rem] sm:text-[1.75rem] font-semibold mb-3">
        Kies lesmateriaal
      </h2>
      <p className="text-navy/75 text-senior-base leading-relaxed max-w-2xl mb-6">
        Zoek op apparaat, onderwerp of soort lesmateriaal. U kunt ook meteen door het hele aanbod
        bladeren.
      </p>

      <div className="grid md:grid-cols-3 gap-4 mb-5 items-stretch">
        <EntranceButton
          title="Zoeken op apparaat"
          text="Computer, laptop, tablet of telefoon"
          active={ingang === 'apparaat'}
          onClick={() => updateQuery({ ingang: 'apparaat', alles: null, hulp: null })}
        />
        <EntranceButton
          title="Zoeken op onderwerp"
          text="Bijvoorbeeld WhatsApp, DigiD of internet"
          active={ingang === 'onderwerp'}
          onClick={() => updateQuery({ ingang: 'onderwerp', alles: null, hulp: null })}
        />
        <EntranceButton
          title="Zoeken op soort"
          text="Losse les, themapakket, cursus of bundel"
          active={ingang === 'soort'}
          onClick={() => updateQuery({ ingang: 'soort', alles: null, hulp: null })}
        />
      </div>

      <div className="mb-6">
        <p className="text-navy text-senior-sm font-semibold mb-3">Taal van het lesmateriaal</p>
        <div className="flex flex-wrap gap-3">
          <ChoiceChip
            label="Alle talen"
            active={!language}
            onClick={() => updateQuery({ taal: null, alles: '1' })}
          />
          {LANGUAGE_CHOICES.map((item) => (
            <ChoiceChip
              key={item}
              label={WINKEL_LANGUAGE_COMPACT[item]}
              active={language === item}
              onClick={() => updateQuery({ taal: item, alles: '1' })}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <button
          type="button"
          onClick={() =>
            updateQuery({
              alles: '1',
              ingang: null,
              apparaat: null,
              onderwerp: null,
              soort: null,
              taal: null,
              hulp: null,
            })
          }
          className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 font-semibold text-navy bg-paper rounded-full border-2 border-navy/25"
        >
          Alle lesmaterialen bekijken
        </button>
        <button
          type="button"
          onClick={() => updateQuery({ hulp: helpOpen ? null : '1' })}
          className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 font-semibold text-navy bg-cream rounded-full border-2 border-navy/20"
        >
          Help mij kiezen
        </button>
      </div>

      {ingang === 'apparaat' ? (
        <ChoiceLayer
          title="Welk apparaat gebruikt u?"
          onBack={() => updateQuery({ ingang: null, apparaat: null })}
        >
          {DEVICE_CHOICES.map((item) => (
            <ChoiceChip
              key={item}
              label={WINKEL_DEVICE_LABEL[item]}
              icon={item}
              active={device === item}
              onClick={() => updateQuery({ apparaat: item, alles: '1' })}
            />
          ))}
        </ChoiceLayer>
      ) : null}

      {ingang === 'onderwerp' ? (
        <ChoiceLayer
          title="Waar wilt u mee oefenen?"
          onBack={() => updateQuery({ ingang: null, onderwerp: null })}
        >
          {WINKEL_TOPICS.map((item) => (
            <ChoiceChip
              key={item.id}
              label={item.label}
              active={topic === item.id}
              onClick={() => updateQuery({ onderwerp: item.id, alles: '1' })}
            />
          ))}
        </ChoiceLayer>
      ) : null}

      {ingang === 'soort' ? (
        <ChoiceLayer
          title="Welk soort lesmateriaal zoekt u?"
          onBack={() => updateQuery({ ingang: null, soort: null })}
        >
          {KIND_CHOICES.map((item) => (
            <ChoiceChip
              key={item.id}
              label={winkelKindLabel(item.id)}
              hint={item.help}
              active={kind === item.id}
              onClick={() => updateQuery({ soort: item.id, alles: '1' })}
            />
          ))}
        </ChoiceLayer>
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
            <HelpQuestion question="Wat wilt u leren?" onSkip={() => setHelpStep(1)}>
              {WINKEL_TOPICS.map((item) => (
                <ChoiceChip
                  key={item.id}
                  label={item.label}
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
              question="Welk apparaat wordt gebruikt?"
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
              question="Taal van het lesmateriaal"
              onSkip={() => setHelpStep(4)}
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
              <ProductList products={helpResults} onPreview={openPreview} compact />
            </div>
          ) : null}
        </div>
      ) : null}

      <div id="themapakketten" className="scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 min-h-[44px]">
          <p className="text-navy text-senior-sm font-semibold m-0">
            {results.length === 1 ? '1 resultaat' : `${results.length} resultaten`}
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
                  alles: '1',
                })
              }
              className="min-h-[44px] font-semibold text-gold"
            >
              Keuze wissen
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
                  alles: '1',
                  ingang: null,
                })
              }
              className="inline-flex items-center justify-center min-h-[48px] px-5 font-semibold text-white bg-gold rounded-full border-2 border-navy/25"
            >
              Toon alle lesmaterialen
            </button>
          </div>
        ) : (
          <ProductList products={results} onPreview={openPreview} />
        )}
      </div>

      {preview ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={preview.caption}
          className="fixed inset-0 z-50 bg-navy/70 p-4 flex items-center justify-center"
        >
          <div className="bg-paper rounded-xl max-w-3xl w-full max-h-[90vh] overflow-auto p-4">
            <div className="flex justify-end mb-3">
              <button
                ref={previewCloseRef}
                type="button"
                onClick={closePreview}
                className="min-h-[44px] px-4 font-semibold text-navy rounded-full border-2 border-navy/20"
              >
                Sluiten
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview.src} alt={preview.alt} className="w-full h-auto rounded-lg" />
            <p className="text-navy/80 text-senior-sm mt-3 mb-0">{preview.caption}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function EntranceButton({
  title,
  text,
  active,
  onClick,
}: {
  title: string;
  text: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-full text-left rounded-xl border-2 px-5 py-5 min-h-[112px] ${
        active ? 'border-gold bg-paper' : 'border-navy/10 bg-paper'
      }`}
    >
      <span className="block font-serif text-navy text-senior-base font-semibold mb-1 min-h-[3.2rem]">
        {title}
      </span>
      <span className="block text-navy/70 text-senior-sm leading-relaxed">{text}</span>
    </button>
  );
}

function ChoiceLayer({
  title,
  onBack,
  children,
}: {
  title: string;
  onBack: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-navy/10 bg-paper p-5 mb-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h3 className="font-serif text-navy text-senior-base font-semibold m-0">{title}</h3>
        <button type="button" onClick={onBack} className="min-h-[44px] font-semibold text-gold">
          Terug
        </button>
      </div>
      <div className="flex flex-wrap gap-3">{children}</div>
    </div>
  );
}

function HelpQuestion({
  question,
  onSkip,
  onBack,
  children,
}: {
  question: string;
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
          Deze vraag overslaan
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

function ProductList({
  products,
  onPreview,
  compact = false,
}: {
  products: WinkelProduct[];
  onPreview: (preview: WinkelPreview) => void;
  compact?: boolean;
}) {
  return (
    <ul
      className={`grid gap-4 list-none p-0 m-0 items-stretch ${
        compact ? '' : 'lg:grid-cols-2'
      }`}
    >
      {products.map((product) => (
        <li
          key={product.id}
          className={
            !compact &&
            ((product.kind === 'bundel' && products.length === 1) || product.languagePair)
              ? 'lg:col-span-2'
              : ''
          }
        >
          <ProductCard product={product} onPreview={onPreview} />
        </li>
      ))}
    </ul>
  );
}

function ProductCard({
  product,
  onPreview,
}: {
  product: WinkelProduct;
  onPreview: (preview: WinkelPreview) => void;
}) {
  const featured = product.kind === 'cursus' || product.kind === 'bundel';
  const preview = product.previews[0];
  return (
    <article
      className={`h-full flex flex-col rounded-xl bg-paper p-5 ${
        featured ? 'border-2 border-gold/50' : 'border border-navy/10'
      }`}
    >
      <p className="text-gold font-bold text-senior-xs uppercase tracking-wide mb-2 min-h-[1.6rem]">
        {winkelKindLabel(product.kind)}
        {product.announced ? ' · aangekondigd' : ''}
      </p>
      <h3 className="font-serif text-navy text-senior-base font-semibold leading-snug mb-2 min-h-[3.4rem]">
        {product.name}
      </h3>
      <p className="text-navy/75 text-senior-sm leading-relaxed mb-4">{product.summary}</p>
      <dl className="text-navy/80 text-senior-sm space-y-1.5 mb-4">
        <div className="grid grid-cols-1 sm:grid-cols-[7.5rem_1fr] gap-x-3 gap-y-0.5">
          <dt className="font-semibold">Lessen</dt>
          <dd className="m-0">{product.durationLabel}</dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-[7.5rem_1fr] gap-x-3 gap-y-0.5">
          <dt className="font-semibold">Voor wie</dt>
          <dd className="m-0">{product.audience}</dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-[7.5rem_1fr] gap-x-3 gap-y-0.5">
          <dt className="font-semibold">Prijs</dt>
          <dd className="m-0">
            {product.announced
              ? 'Nog niet te bestellen'
              : product.priceEur != null
                ? `${formatPrijs(product.priceEur)} inclusief btw`
                : 'Nog niet te bestellen'}
          </dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-[7.5rem_1fr] gap-x-3 gap-y-0.5">
          <dt className="font-semibold">Licentie</dt>
          <dd className="m-0">{product.license}</dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-[7.5rem_1fr] gap-x-3 gap-y-0.5">
          <dt className="font-semibold">Taal</dt>
          <dd className="m-0">{product.language}</dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-[7.5rem_1fr] gap-x-3 gap-y-0.5 items-start">
          <dt className="font-semibold">Apparaat</dt>
          <dd className="m-0 flex items-start gap-2">
            <DeviceIcons devices={product.devices} />
            <span>{product.deviceNote}</span>
          </dd>
        </div>
      </dl>
      {product.languagePair ? (
        <div className="mb-3">
          <PakketBTaalVergelijking
            onPreview={(voorbeeld) =>
              onPreview({
                src: voorbeeld.src,
                width: voorbeeld.width,
                height: voorbeeld.height,
                caption: voorbeeld.caption,
                alt: voorbeeld.alt,
                lesson: 'B5',
                kind: voorbeeld.label,
              })
            }
          />
        </div>
      ) : preview ? (
        <button
          type="button"
          onClick={() => onPreview(preview)}
          className="mb-3 block w-full max-w-[320px] mx-auto text-left"
        >
          <span className="block w-full overflow-hidden rounded-lg border border-navy/10 bg-cream">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview.src}
              alt={preview.alt}
              width={preview.width}
              height={preview.height}
              className="block h-auto w-full"
            />
          </span>
          <span className="inline-flex mt-2 min-h-[44px] items-center font-semibold text-gold">
            Voorbeeld bekijken
          </span>
        </button>
      ) : null}
      {!product.languagePair && featured && product.previews[1] ? (
        <button
          type="button"
          onClick={() => onPreview(product.previews[1])}
          className="mb-3 min-h-[44px] self-start font-semibold text-gold"
        >
          Tweede voorbeeld bekijken
        </button>
      ) : null}
      <div className="mt-auto flex flex-wrap items-center gap-3 pt-1">
        <Link
          href={product.href}
          className="inline-flex items-center justify-center min-h-[48px] px-5 font-semibold text-white bg-gold rounded-full border-2 border-navy/25"
        >
          Les bekijken
        </Link>
        {product.announced ? (
          <span className="inline-flex items-center min-h-[48px] text-navy/70 text-senior-sm">
            Nog geen bestelknop
          </span>
        ) : !product.orderable ? (
          <span className="inline-flex items-center min-h-[48px] text-navy/70 text-senior-sm">
            Bestellen is nu niet beschikbaar
          </span>
        ) : null}
      </div>
    </article>
  );
}
