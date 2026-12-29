'use client';

import Link from 'next/link';
import {
  DIGITAL_CONSENT_BUSINESS,
  DIGITAL_CONSENT_CONSUMER_DIRECT,
  DIGITAL_CONSENT_CONSUMER_WITHDRAWAL,
  DIGITAL_CONSENT_ORG_NOTE,
  DIGITAL_CONSENT_TERMS_LABEL,
  EMPTY_CONSENT_DECLARATIONS,
  type ConsentBuyerType,
  type ConsentDeclarations,
} from '@/lib/digital-delivery-consent-text';

type Props = {
  buyerType: ConsentBuyerType | '';
  onBuyerTypeChange: (buyerType: ConsentBuyerType) => void;
  declarations: ConsentDeclarations;
  onDeclarationsChange: (declarations: ConsentDeclarations) => void;
  idPrefix: string;
};

/**
 * Kooptype en niet vooraf aangevinkte verklaringen.
 * Een organisatielicentie bepaalt het kooptype niet.
 */
export default function DigitalDeliveryConsent({
  buyerType,
  onBuyerTypeChange,
  declarations,
  onDeclarationsChange,
  idPrefix,
}: Props) {
  function chooseBuyerType(next: ConsentBuyerType) {
    onBuyerTypeChange(next);
    onDeclarationsChange({ ...EMPTY_CONSENT_DECLARATIONS });
  }

  function toggle(key: keyof ConsentDeclarations, checked: boolean) {
    onDeclarationsChange({ ...declarations, [key]: checked });
  }

  return (
    <div className="space-y-4">
      <fieldset className="m-0 p-0 border-0">
        <legend className="font-semibold text-navy text-senior-sm mb-2">Ik koop</legend>
        <p className="text-navy/70 text-senior-sm leading-relaxed mb-2">
          Kies of u voor uzelf koopt of namens een organisatie. De soort licentie bepaalt dit niet.
        </p>
        <label className="flex items-start gap-3 min-h-[44px] text-navy text-senior-sm">
          <input
            type="radio"
            name={`${idPrefix}-buyer`}
            checked={buyerType === 'consumer'}
            onChange={() => chooseBuyerType('consumer')}
            className="mt-1.5 h-5 w-5"
          />
          <span>Als particulier / consument</span>
        </label>
        <label className="flex items-start gap-3 min-h-[44px] text-navy text-senior-sm">
          <input
            type="radio"
            name={`${idPrefix}-buyer`}
            checked={buyerType === 'organization'}
            onChange={() => chooseBuyerType('organization')}
            className="mt-1.5 h-5 w-5"
          />
          <span>Als organisatie of onderneming</span>
        </label>
      </fieldset>

      {buyerType === 'consumer' ? (
        <div className="rounded-senior border border-navy/15 bg-white px-4 py-4 space-y-3">
          <label htmlFor={`${idPrefix}-direct`} className="flex gap-3 items-start cursor-pointer">
            <input
              id={`${idPrefix}-direct`}
              type="checkbox"
              checked={declarations.consumerDirect === true}
              onChange={(e) => toggle('consumerDirect', e.target.checked)}
              className="mt-1.5 h-5 w-5 shrink-0 rounded border-navy/30 text-gold focus:ring-gold"
            />
            <span className="text-navy/85 text-senior-sm leading-relaxed">
              {DIGITAL_CONSENT_CONSUMER_DIRECT}
            </span>
          </label>
          <label htmlFor={`${idPrefix}-withdrawal`} className="flex gap-3 items-start cursor-pointer">
            <input
              id={`${idPrefix}-withdrawal`}
              type="checkbox"
              checked={declarations.consumerWithdrawal === true}
              onChange={(e) => toggle('consumerWithdrawal', e.target.checked)}
              className="mt-1.5 h-5 w-5 shrink-0 rounded border-navy/30 text-gold focus:ring-gold"
            />
            <span className="text-navy/85 text-senior-sm leading-relaxed">
              {DIGITAL_CONSENT_CONSUMER_WITHDRAWAL}
            </span>
          </label>
          <label htmlFor={`${idPrefix}-terms`} className="flex gap-3 items-start cursor-pointer">
            <input
              id={`${idPrefix}-terms`}
              type="checkbox"
              checked={declarations.terms === true}
              onChange={(e) => toggle('terms', e.target.checked)}
              className="mt-1.5 h-5 w-5 shrink-0 rounded border-navy/30 text-gold focus:ring-gold"
            />
            <span className="text-navy/85 text-senior-sm leading-relaxed">
              {DIGITAL_CONSENT_TERMS_LABEL}{' '}
              <Link href="/voorwaarden" className="text-gold underline hover:text-gold-light">
                Lees de algemene voorwaarden
              </Link>
              .
            </span>
          </label>
        </div>
      ) : null}

      {buyerType === 'organization' ? (
        <div className="rounded-senior border border-navy/15 bg-white px-4 py-4 space-y-3">
          <label htmlFor={`${idPrefix}-business`} className="flex gap-3 items-start cursor-pointer">
            <input
              id={`${idPrefix}-business`}
              type="checkbox"
              checked={declarations.business === true}
              onChange={(e) => toggle('business', e.target.checked)}
              className="mt-1.5 h-5 w-5 shrink-0 rounded border-navy/30 text-gold focus:ring-gold"
            />
            <span className="text-navy/85 text-senior-sm leading-relaxed">
              {DIGITAL_CONSENT_BUSINESS}{' '}
              <Link href="/voorwaarden" className="text-gold underline hover:text-gold-light">
                Lees de algemene voorwaarden
              </Link>
              .
            </span>
          </label>
          <p className="text-navy/55 text-senior-xs leading-relaxed m-0 pl-8">
            {DIGITAL_CONSENT_ORG_NOTE}
          </p>
        </div>
      ) : null}
    </div>
  );
}
