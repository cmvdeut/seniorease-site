'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CreditCard, Mail } from 'lucide-react';
import DigitalDeliveryConsent from '@/app/components/DigitalDeliveryConsent';
import { createLesmateriaalCheckoutSession } from '@/lib/create-lesmateriaal-checkout';
import { formatPrijs } from '@/app/lesmateriaal/lesmateriaal-data';
import {
  EMPTY_CONSENT_DECLARATIONS,
  declarationsComplete,
  type ConsentBuyerType,
  type ConsentDeclarations,
} from '@/lib/digital-delivery-consent-text';

type BuyerType = ConsentBuyerType;

type Props = {
  checkoutEnabled: boolean;
  referenceId: string;
  price: number;
  productLabel: string;
  emailFieldId: string;
  consentFieldId: string;
  submitLabel: string;
  unavailableText: string;
};

export default function ProductSpecificCheckout({
  checkoutEnabled,
  referenceId,
  price,
  productLabel,
  emailFieldId,
  consentFieldId,
  submitLabel,
  unavailableText,
}: Props) {
  const [email, setEmail] = useState('');
  const [buyerType, setBuyerType] = useState<BuyerType | ''>('');
  const [declarations, setDeclarations] = useState<ConsentDeclarations>({
    ...EMPTY_CONSENT_DECLARATIONS,
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleBestellen() {
    setError('');
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setError('Vul een geldig e-mailadres in — daar sturen we de download naartoe.');
      document.getElementById(emailFieldId)?.focus();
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
        buyerType === 'organization' ? `${consentFieldId}-business` : `${consentFieldId}-direct`,
      )?.focus();
      return;
    }

    setBusy(true);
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
    window.location.href = created.url;
  }

  if (!checkoutEnabled) {
    return (
      <div className="rounded-xl bg-amber-50 border border-amber-200 px-5 py-4 text-senior-sm text-navy/80 leading-relaxed">
        {unavailableText}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-navy text-senior-sm font-semibold m-0">
        {productLabel} · {formatPrijs(price)} inclusief btw
      </p>
      <div>
        <label htmlFor={emailFieldId} className="block font-semibold text-navy text-senior-sm mb-2">
          E-mailadres voor uw download
        </label>
        <div className="relative">
          <Mail
            className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/50"
            size={18}
            aria-hidden
          />
          <input
            id={emailFieldId}
            type="email"
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="naam@voorbeeld.nl"
            className="w-full min-h-[48px] rounded-xl border-2 border-navy/15 bg-white pl-10 pr-4 py-3 text-senior-base text-navy focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <DigitalDeliveryConsent
        buyerType={buyerType}
        onBuyerTypeChange={setBuyerType}
        declarations={declarations}
        onDeclarationsChange={setDeclarations}
        idPrefix={consentFieldId}
      />

      <p className="text-navy/75 text-senior-xs leading-relaxed m-0">
        Digitale levering start na betaling. Lees de{' '}
        <Link href="/voorwaarden" className="text-gold underline hover:text-gold-light">
          voorwaarden
        </Link>
        , het{' '}
        <Link href="/privacy" className="text-gold underline hover:text-gold-light">
          privacybeleid
        </Link>{' '}
        en de{' '}
        <Link href="/herroepen" className="text-gold underline hover:text-gold-light">
          herroepingsfunctie
        </Link>
        . Betalen gebeurt via Stripe.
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
        onClick={() => void handleBestellen()}
        disabled={busy}
        className="inline-flex w-full items-center justify-center gap-2 min-h-[48px] px-4 py-3 font-semibold text-[0.95rem] rounded-full border-2 bg-gold hover:bg-gold-light text-white border-navy/25 shadow-[0_2px_0_0_rgba(46,36,28,0.18)] disabled:opacity-60"
      >
        <CreditCard size={16} aria-hidden />
        {busy ? 'Even geduld…' : submitLabel}
      </button>
    </div>
  );
}
