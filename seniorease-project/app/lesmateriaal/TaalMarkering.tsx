import { Languages } from 'lucide-react';
import {
  ARABISCH_SCHRIJFWIJZE,
  taalLabelVoorTalen,
  type Taaluitvoering,
} from '@/app/lesmateriaal/winkel-namen';

export function TaalLabel({
  talen,
  className = '',
}: {
  talen: readonly Taaluitvoering[];
  className?: string;
}) {
  const label = taalLabelVoorTalen(talen);
  const nadruk = label.soort !== 'nl';

  return (
    <span
      className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 max-w-full rounded-xl border px-3 py-1.5 text-senior-xs font-semibold leading-snug ${
        nadruk ? 'border-gold/60 bg-gold/10 text-navy' : 'border-navy/15 bg-cream text-navy'
      } ${className}`}
    >
      <Languages size={18} strokeWidth={2} className="text-gold shrink-0" aria-hidden />
      <span>{label.tekst}</span>
      {label.toonArabisch ? (
        <span
          lang="ar"
          dir="rtl"
          className="font-semibold text-navy"
          style={{ fontFamily: '"Segoe UI", "Noto Naskh Arabic", "Arial", sans-serif' }}
        >
          {ARABISCH_SCHRIJFWIJZE}
        </span>
      ) : null}
    </span>
  );
}
