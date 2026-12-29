import Link from 'next/link';
import { Check } from 'lucide-react';
import {
  formatPrijs,
  LOSSE_LES_PRIJS,
  ORG_COMPLEET_PRIJS,
  PAKKET_PRIJS,
} from './lesmateriaal-data';
import { isLesmateriaalCheckoutEnabled } from '@/lib/lesmateriaal-checkout';

type PricingTier = {
  id: string;
  name: string;
  price: number;
  priceNote: string;
  tagline: string;
  features: string[];
  cta: { label: string; href: string };
  /** Bruine bestelknop — alleen ChatGPT. */
  featured?: boolean;
  /** Subtiele bruine rand. */
  accent?: boolean;
  badge?: string;
};

const TIERS: PricingTier[] = [
  {
    id: 'los',
    name: 'Losse les',
    price: LOSSE_LES_PRIJS,
    priceNote: 'eenmalig',
    tagline: 'Eén Doe-Middag of lesmiddag. Eerst een thema kiezen, daarna één les.',
    features: [
      'Draaiboek voor begeleider of vrijwilliger',
      'Deelnemerskaart en oefentaken',
      'Zaalchecklist en nazorgkaart',
      '90 minuten — praktisch oefenen op eigen apparaat',
      'PDF — direct downloaden en printen',
      'Bruikbaar als les én als Doe-Middag',
    ],
    cta: {
      label: 'Kies een thema voor één les',
      href: '/lesmateriaal?bestel=los#themapakketten',
    },
  },
  {
    id: 'pakket',
    name: 'Themapakket',
    price: PAKKET_PRIJS,
    priceNote: 'eenmalig',
    tagline: 'Volledig thema: cursus of meerdere Doe-Middagen.',
    badge: 'Meest gekozen',
    features: [
      'Alles uit losse les, vier keer',
      '4 lessen à 90 minuten',
      'Kant-en-klaar activiteiten- en lesmateriaal (PDF)',
      'Geen specialistische technische voorkennis nodig',
      'Beamer-PDF inbegrepen (waar beschikbaar)',
      'Sluit aan bij gratis gidsen op de site',
    ],
    cta: { label: 'Bekijk thema\'s', href: '#themapakketten' },
  },
  {
    id: 'compleet',
    name: 'Basisbundel A–G',
    price: ORG_COMPLEET_PRIJS,
    priceNote: 'eenmalig',
    tagline: 'Bibliotheek, buurthuis of stichting.',
    features: [
      'Themapakketten A–G, inclusief Computer & laptop — basis',
      'Locatie-licentie: één vestiging',
      'Printrechten voor meerdere lesgroepen of Doe-Middagen',
      'Begeleidersgids inbegrepen',
      'De achtlessencursus zit niet in deze bundel',
    ],
    cta: { label: 'Direct bestellen', href: '#organisatie-bestellen' },
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    price: 199,
    priceNote: 'eenmalig',
    tagline: 'Compleet lespakket om zelf een ChatGPT-cursus te organiseren.',
    featured: true,
    accent: true,
    badge: 'Populair',
    features: [
      '8 complete lessen van 90 minuten',
      '12 uur kant-en-klaar lesmateriaal',
      '55 PDF-bestanden',
      'Draaiboeken en beamerpresentaties',
      'Deelnemersmateriaal en 5 geïllustreerde stappenkaarten',
      'Geen specialistische technische voorkennis nodig',
      'Locatielicentie inclusief printrechten',
      'Onbeperkt hergebruik binnen één locatie',
    ],
    cta: { label: 'Bekijk lespakket', href: '/lesmateriaal/chatgpt' },
  },
];

const TRUST_ITEMS = [
  'Prijzen incl. BTW',
  'Kant-en-klaar PDF-materiaal',
  'Direct download per e-mail',
  'Geschikt voor vrijwilligers',
  'Geen abonnement — eenmalig',
  'Factuur op aanvraag',
];

export function LesmateriaalPricing() {
  const anyCheckout =
    isLesmateriaalCheckoutEnabled('pakket') ||
    isLesmateriaalCheckoutEnabled('los') ||
    isLesmateriaalCheckoutEnabled('compleet');

  return (
    <section aria-labelledby="lesmateriaal-pricing-heading" className="mb-12 md:mb-14">
      <p className="text-gold font-bold text-senior-xs uppercase tracking-[0.12em] mb-3">
        Eenvoudige prijzen
      </p>
      <h2
        id="lesmateriaal-pricing-heading"
        className="font-serif text-navy text-[1.45rem] sm:text-[1.65rem] font-semibold leading-tight mb-2 max-w-2xl"
      >
        Kies wat bij u past.
      </h2>
      <p className="text-navy/65 text-senior-sm leading-relaxed max-w-2xl mb-2">
        Losse les, heel thema of alles voor uw organisatie. Bruikbaar als cursus of als
        Doe-Middag. Eenmalige betaling — geen abonnement.
      </p>
      <p className="text-navy/75 text-senior-xs leading-relaxed max-w-2xl mb-8">
        Alle prijzen zijn inclusief BTW. Wilt u een officiële factuur op naam van uw
        organisatie?{' '}
        <Link href="/contact" className="text-gold underline hover:text-gold-light">
          Neem contact op
        </Link>{' '}
        — online betalen via Stripe kan ook.
      </p>

      <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch list-none p-0 m-0 min-w-0">
        {TIERS.map((tier) => (
          <li key={tier.id} className="flex min-w-0">
            <article
              className={`relative flex flex-col w-full rounded-xl border bg-paper p-4 sm:p-5 transition-shadow ${
                tier.accent
                  ? 'border-gold border-2 shadow-[0_6px_24px_rgba(139,94,60,0.12)]'
                  : 'border-navy/10 hover:border-navy/20 hover:shadow-sm'
              }`}
            >
              {tier.badge && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 max-w-[calc(100%-1rem)] truncate rounded-full bg-gold px-3 py-0.5 text-[0.65rem] sm:text-[0.7rem] font-bold uppercase tracking-wide text-white">
                  {tier.badge}
                </span>
              )}

              <header className="mb-3 pt-0.5">
                <h3 className="font-serif text-navy text-[1.1rem] sm:text-[1.15rem] font-semibold mb-0.5">
                  {tier.name}
                </h3>
                <p className="text-navy/60 text-[0.9rem] leading-snug">{tier.tagline}</p>
              </header>

              <div className="mb-4">
                <p className="flex items-baseline gap-1 flex-wrap">
                  <span className="font-serif text-navy text-[1.75rem] sm:text-[1.85rem] font-semibold leading-none">
                    {formatPrijs(tier.price)}
                  </span>
                  <span className="text-navy/75 text-[0.85rem] font-medium">
                    / {tier.priceNote}
                  </span>
                </p>
              </div>

              <Link
                href={tier.cta.href}
                className={`mb-5 w-full inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 font-semibold text-[0.9rem] rounded-full border-2 transition-colors touch-manipulation ${
                  tier.featured
                    ? 'bg-gold hover:bg-gold-light text-white border-navy/25 shadow-[0_2px_0_0_rgba(46,36,28,0.18)]'
                    : 'bg-cream hover:bg-slate text-navy border-navy/15'
                }`}
              >
                {tier.cta.label} →
              </Link>

              <ul className="space-y-2 flex-1">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-navy/80 text-[0.875rem] leading-snug"
                  >
                    <Check
                      className="text-gold shrink-0 mt-0.5"
                      size={15}
                      strokeWidth={2.5}
                      aria-hidden
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>

      <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-navy/75 text-senior-xs sm:text-[1rem] list-none p-0 m-0">
        {TRUST_ITEMS.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <Check className="text-gold shrink-0" size={16} strokeWidth={2.5} aria-hidden />
            {item}
          </li>
        ))}
      </ul>

      {!anyCheckout && (
        <p className="mt-6 text-center text-navy/75 text-senior-xs">
          Online betalen wordt binnenkort geactiveerd — bestellen kan al via contact.
        </p>
      )}
    </section>
  );
}

export function LesmateriaalPrijsBadge() {
  return (
    <p className="inline-flex items-center gap-2 rounded-full bg-gold/15 text-gold font-semibold text-senior-sm px-4 py-2">
      Vanaf {formatPrijs(LOSSE_LES_PRIJS)} · incl. BTW · geen abonnement
    </p>
  );
}
