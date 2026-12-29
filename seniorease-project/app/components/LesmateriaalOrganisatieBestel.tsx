'use client';

import Link from 'next/link';
import { Mail } from 'lucide-react';
import SeniorButton from './SeniorButton';
import ProductSpecificCheckout from './ProductSpecificCheckout';
import { NAAM_BASISBUNDEL, NAAM_COMPUTER_BASIS } from '@/app/lesmateriaal/winkel-namen';
import { formatPrijs } from '@/app/lesmateriaal/lesmateriaal-data';
import {
  BASISBUNDEL_AG_PRIJS,
  BASISBUNDEL_AG_REFERENCE,
} from '@/lib/lesmateriaal-bundle-slugs';

type Props = {
  checkoutEnabled: boolean;
};

export default function LesmateriaalOrganisatieBestel({ checkoutEnabled }: Props) {
  return (
    <div className="max-w-xl space-y-6">
      <ProductSpecificCheckout
        checkoutEnabled={checkoutEnabled}
        referenceId={BASISBUNDEL_AG_REFERENCE}
        price={BASISBUNDEL_AG_PRIJS}
        productLabel={`${NAAM_BASISBUNDEL} (A–G)`}
        emailFieldId="org-email"
        consentFieldId="org-digital-consent"
        submitLabel={`Bestel de ${NAAM_BASISBUNDEL} — ${formatPrijs(BASISBUNDEL_AG_PRIJS)}`}
        unavailableText={`Online bestellen wordt binnenkort geactiveerd. Tot die tijd kunt u de ${NAAM_BASISBUNDEL} aanvragen via contact.`}
      />

      <p className="text-navy/75 text-senior-xs leading-relaxed">
        Eerdere aankopen van het complete organisatiepakket A–H blijven hun eigen levering houden.
        Nieuwe bundelbestellingen leveren de themapakketten A–G, inclusief {NAAM_COMPUTER_BASIS}.{' '}
        <Link href="/voorwaarden" className="text-gold underline hover:text-gold-light">
          voorwaarden
        </Link>
      </p>

      <SeniorButton href="/contact" icon={Mail} variant="secondary">
        Liever offerte of factuur?
      </SeniorButton>
    </div>
  );
}
