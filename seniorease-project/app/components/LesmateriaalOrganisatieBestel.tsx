'use client';

import Link from 'next/link';
import { Mail } from 'lucide-react';
import SeniorButton from './SeniorButton';
import ProductSpecificCheckout from './ProductSpecificCheckout';
import { formatPrijs } from '@/app/lesmateriaal/lesmateriaal-data';
import {
  BASISBUNDEL_AG_LABEL,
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
        productLabel={BASISBUNDEL_AG_LABEL}
        emailFieldId="org-email"
        consentFieldId="org-digital-consent"
        submitLabel={`Bestel de Basisbundel A–G — ${formatPrijs(BASISBUNDEL_AG_PRIJS)}`}
        unavailableText="Online bestellen wordt binnenkort geactiveerd. Tot die tijd kunt u de Basisbundel A–G aanvragen via contact."
      />

      <p className="text-navy/75 text-senior-xs leading-relaxed">
        Eerdere aankopen van het complete organisatiepakket A–H blijven hun eigen levering houden.
        Nieuwe bundelbestellingen leveren A–G, inclusief Computer & laptop — basis.{' '}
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
