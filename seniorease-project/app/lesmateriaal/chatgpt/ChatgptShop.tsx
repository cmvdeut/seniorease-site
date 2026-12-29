'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Check, CreditCard, Mail } from 'lucide-react';
import { formatPrijs } from '@/app/lesmateriaal/lesmateriaal-data';
import {
  CHATGPT_LESPAKKET_PRIJS,
  CHATGPT_LESPAKKET_REFERENCE,
  CHATGPT_LESSONS,
  getChatgptCheckoutMeta,
} from '@/app/lesmateriaal/chatgpt/chatgpt-data';
import {
  buildChatgptCheckoutUrl,
  isChatgptCheckoutEmail,
  saveChatgptCheckoutSession,
} from '@/lib/chatgpt-checkout';
import { registerDigitalConsent } from '@/lib/register-digital-consent';
import { createLesmateriaalCheckoutSession } from '@/lib/create-lesmateriaal-checkout';
import type { LesmateriaalCheckoutMode } from '@/lib/lesmateriaal-checkout-mode';
import DigitalDeliveryConsent from '@/app/components/DigitalDeliveryConsent';
import {
  EMPTY_CONSENT_DECLARATIONS,
  declarationsComplete,
  type ConsentBuyerType,
  type ConsentDeclarations,
} from '@/lib/digital-delivery-consent-text';

type CheckoutBases = {
  lespakket: string | null;
};

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 list-none p-0 m-0">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-navy/80 text-senior-sm leading-snug">
          <Check className="text-gold shrink-0 mt-0.5" size={16} strokeWidth={2.5} aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ChatgptShop({
  bases,
  checkoutMode = 'links',
}: {
  bases: CheckoutBases;
  checkoutMode?: LesmateriaalCheckoutMode;
}) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [buyerType, setBuyerType] = useState<ConsentBuyerType | ''>('');
  const [declarations, setDeclarations] = useState<ConsentDeclarations>({
    ...EMPTY_CONSENT_DECLARATIONS,
  });
  const [busy, setBusy] = useState(false);
  const emailRef = useRef('');
  const sessions = checkoutMode === 'sessions';
  const enabled = Boolean(bases.lespakket);
  const referenceId = CHATGPT_LESPAKKET_REFERENCE;

  function updateEmail(value: string) {
    emailRef.current = value;
    setEmail(value);
  }

  function resolveEmail(): string {
    if (typeof document !== 'undefined') {
      const el = document.getElementById('chatgpt-email') as HTMLInputElement | null;
      const fromDom = el?.value?.trim() ?? '';
      if (fromDom) {
        if (fromDom !== emailRef.current) updateEmail(fromDom);
        return fromDom;
      }
    }
    return emailRef.current.trim() || email.trim();
  }

  async function buy() {
    setError('');
    const trimmed = resolveEmail();
    if (!isChatgptCheckoutEmail(trimmed)) {
      setError('Vul een geldig e-mailadres in — daar sturen we de download naartoe.');
      document.getElementById('chatgpt-email')?.focus();
      return;
    }
    if (!buyerType) {
      setError('Geef aan of u als organisatie of als consument koopt.');
      return;
    }
    if (!declarationsComplete(buyerType, declarations)) {
      setError(
        buyerType === 'organization'
          ? 'Bevestig de zakelijke verklaring om verder te gaan.'
          : 'Bevestig beide verklaringen en de voorwaarden om verder te gaan.',
      );
      document.getElementById(
        buyerType === 'organization'
          ? 'chatgpt-digital-consent-business'
          : 'chatgpt-digital-consent-direct',
      )?.focus();
      return;
    }

    const sku = getChatgptCheckoutMeta(referenceId);
    setBusy(true);

    if (sessions) {
      const created = await createLesmateriaalCheckoutSession({
        email: trimmed,
        referenceId,
        consented: true,
        buyerType,
        declarations,
      });
      if (!created.ok) {
        setBusy(false);
        setError(created.error);
        return;
      }
      saveChatgptCheckoutSession({
        email: trimmed,
        referenceId,
        label: sku.label,
        price: sku.price,
      });
      window.location.href = created.url;
      return;
    }

    const url = buildChatgptCheckoutUrl({
      referenceId,
      email: trimmed,
      paymentLinkBase: bases.lespakket,
    });
    if (!url) {
      setBusy(false);
      setError('Online betalen is tijdelijk niet beschikbaar. Neem contact op.');
      return;
    }

    const registered = await registerDigitalConsent({
      email: trimmed,
      referenceId,
      productLabel: sku.label,
      buyerType,
      declarations,
    });
    if (!registered.ok) {
      setBusy(false);
      setError(registered.error);
      return;
    }

    saveChatgptCheckoutSession({
      email: trimmed,
      referenceId,
      label: sku.label,
      price: sku.price,
    });
    window.location.href = url;
  }

  return (
    <>
      <section id="bestellen" className="scroll-mt-24 bg-cream pb-12 md:pb-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <article className="max-w-xl rounded-xl border-2 border-gold bg-paper p-5 sm:p-6">
            <p className="text-gold font-bold text-senior-xs uppercase tracking-[0.12em] mb-2">
              Compleet lespakket
            </p>
            <p className="font-serif text-navy text-[1.75rem] font-semibold leading-none mb-1">
              {formatPrijs(CHATGPT_LESPAKKET_PRIJS)}
            </p>
            <p className="text-navy/60 text-senior-sm mb-5">inclusief btw · eenmalig · één locatie</p>

            {enabled ? (
              <div className="space-y-3">
                <label htmlFor="chatgpt-email" className="block font-semibold text-navy text-senior-sm">
                  E-mailadres voor uw download
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/35"
                    size={18}
                    aria-hidden
                  />
                  <input
                    id="chatgpt-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(e) => updateEmail(e.target.value)}
                    onInput={(e) => updateEmail((e.target as HTMLInputElement).value)}
                    onBlur={(e) => updateEmail(e.target.value)}
                    placeholder="naam@voorbeeld.nl"
                    className="w-full min-h-[48px] rounded-xl border-2 border-navy/15 bg-white pl-10 pr-4 py-3 text-senior-base text-navy focus:border-gold focus:outline-none"
                  />
                </div>
                <DigitalDeliveryConsent
                  buyerType={buyerType}
                  onBuyerTypeChange={setBuyerType}
                  declarations={declarations}
                  onDeclarationsChange={setDeclarations}
                  idPrefix="chatgpt-digital-consent"
                />
                <p className="text-navy/50 text-senior-xs leading-relaxed m-0">
                  Veilig betalen via Stripe ·{' '}
                  <Link href="/voorwaarden" className="text-gold underline hover:text-gold-light">
                    voorwaarden
                  </Link>
                </p>
                {error ? (
                  <p
                    role="alert"
                    className="text-red-800 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-senior-sm m-0"
                  >
                    {error}
                  </p>
                ) : null}
                <button
                  type="button"
                  onClick={() => void buy()}
                  disabled={busy}
                  className="inline-flex w-full items-center justify-center gap-2 min-h-[48px] px-4 py-3 font-semibold text-[0.95rem] rounded-full border-2 bg-gold hover:bg-gold-light text-white border-navy/25 shadow-[0_2px_0_0_rgba(46,36,28,0.18)] disabled:opacity-60"
                >
                  <CreditCard size={16} aria-hidden />
                  {busy ? 'Even geduld…' : 'Bestel het complete lespakket'}
                </button>
              </div>
            ) : (
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-5 py-4 text-senior-sm text-navy/80 leading-relaxed">
                Online bestellen wordt hier geactiveerd zodra de betaalomgeving is aangesloten. Tot
                die tijd kunt u contact opnemen via support@seniorease.nl.
              </div>
            )}
          </article>

          <p className="text-navy/70 text-senior-sm leading-relaxed max-w-2xl mt-8">
            Een eenmalige investering in twaalf uur kant-en-klaar lesmateriaal. Bij twintig
            deelnemers bedragen de aanschafkosten nog geen € 10 per deelnemer voor de volledige
            cursus. Het materiaal kan binnen dezelfde locatie steeds opnieuw worden gebruikt.
          </p>
          <p className="text-navy/55 text-senior-xs leading-relaxed max-w-2xl mt-2">
            Dit zijn alleen de aanschafkosten van het lespakket, exclusief eventuele print- en
            begeleidingskosten.
          </p>
        </div>
      </section>

      <section aria-labelledby="chatgpt-lessen-heading" className="bg-slate py-14 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <h2
            id="chatgpt-lessen-heading"
            className="font-serif text-navy text-[1.45rem] sm:text-[1.65rem] font-semibold leading-tight mb-3"
          >
            Acht lessen
          </h2>
          <p className="text-navy/65 text-senior-sm leading-relaxed max-w-2xl mb-8">
            Elke les duurt ongeveer 90 minuten. Deelnemers doen het zelf, in kleine stappen.
            Geschikt voor mensen met weinig digitale ervaring.
          </p>
          <ol className="grid sm:grid-cols-2 gap-4 list-none p-0 m-0">
            {CHATGPT_LESSONS.map((les) => (
              <li key={les.id} className="rounded-xl bg-paper border border-navy/8 px-5 py-5">
                <p className="text-gold font-bold text-[0.85rem] uppercase tracking-wide mb-1">
                  Les {les.number}
                </p>
                <h3 className="font-serif text-navy text-senior-sm font-semibold leading-snug mb-2">
                  {les.title}
                </h3>
                <p className="text-navy/60 text-[1.05rem] leading-relaxed m-0">{les.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="chatgpt-inhoud-heading" className="bg-cream py-14 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <h2
            id="chatgpt-inhoud-heading"
            className="font-serif text-navy text-[1.45rem] sm:text-[1.65rem] font-semibold leading-tight mb-6"
          >
            Wat zit erin
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
            <CheckList
              items={[
                '8 complete lessen van 90 minuten — samen 12 uur',
                '55 PDF-bestanden',
                '8 draaiboeken en 8 beamerpresentaties',
                'Deelnemerskaarten en praktijkoefeningen',
                '5 geïllustreerde stappenkaarten',
                'Afdruklijst per les',
                'Optionele Startklaar-voorbereiding (4 pagina’s)',
                'Hulp bij vastlopen, Mijn 6 AI-regels en Persoonlijke AI-lijst',
                'Uitleg voor Android, iPhone en computer',
              ]}
            />
            <div className="space-y-4 text-navy/70 text-senior-sm leading-relaxed">
              <p className="m-0">
                Begeleiders en vrijwilligers hoeven geen AI-specialist te zijn. Het draaiboek zegt
                wat u voordoet, wat deelnemers zelf doen en wat u doet als iemand vastloopt.
              </p>
              <p className="m-0">
                Een gratis ChatGPT-account is voldoende. Gebruikslimieten van ChatGPT kunnen van
                toepassing zijn.
              </p>
              <p className="m-0">
                Indeling voor lesgever en deelnemer. Het materiaal kan binnen dezelfde locatie
                steeds opnieuw worden gebruikt.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="chatgpt-licentie-heading" className="bg-slate py-14 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <h2
            id="chatgpt-licentie-heading"
            className="font-serif text-navy text-[1.45rem] sm:text-[1.65rem] font-semibold leading-tight mb-4"
          >
            Gebruiksrecht
          </h2>
          <CheckList
            items={[
              'Eenmalige aanschaf, geen abonnement',
              'Eén locatie of vestiging',
              'Onbeperkt hergebruik voor meerdere lesgroepen op die locatie',
              'Afdrukken voor eigen deelnemers toegestaan',
              'Draaiboeken en beamerpresentaties voor eigen begeleiders en vrijwilligers',
              'Geen doorverkoop en geen verspreiding buiten de eigen organisatie',
              'Meerdere locaties vallen niet onder dezelfde licentie',
            ]}
          />
          <p className="mt-6">
            <Link
              href="/voorwaarden"
              className="text-gold hover:text-gold-light font-semibold text-senior-sm"
            >
              Lees de voorwaarden
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
