'use client';

import {
  PAKKET_B_AR_NL_VOORBEELDEN,
  PAKKET_B_B5_VOORBEELD,
  PAKKET_B_TWEETALIG_MELDING,
} from './pakket-b-data';

const VERGELIJKING = [
  {
    label: 'Nederlands',
    src: PAKKET_B_B5_VOORBEELD.src,
    width: PAKKET_B_B5_VOORBEELD.width,
    height: PAKKET_B_B5_VOORBEELD.height,
    alt: PAKKET_B_B5_VOORBEELD.alt,
    caption: PAKKET_B_B5_VOORBEELD.caption,
  },
  {
    label: 'Arabisch + Nederlands',
    src: PAKKET_B_AR_NL_VOORBEELDEN[0].src,
    width: PAKKET_B_AR_NL_VOORBEELDEN[0].width,
    height: PAKKET_B_AR_NL_VOORBEELDEN[0].height,
    alt: PAKKET_B_AR_NL_VOORBEELDEN[0].alt,
    caption: PAKKET_B_AR_NL_VOORBEELDEN[0].caption,
  },
] as const;

export type PakketBVergelijkingPreview = (typeof VERGELIJKING)[number];

export function PakketBTaalVergelijking({
  onPreview,
}: {
  onPreview: (preview: PakketBVergelijkingPreview) => void;
}) {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        {VERGELIJKING.map((voorbeeld) => (
          <figure key={voorbeeld.label} className="m-0">
            <figcaption className="text-navy text-senior-sm font-semibold mb-2">
              {voorbeeld.label}
            </figcaption>
            <button
              type="button"
              onClick={() => onPreview(voorbeeld)}
              className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 rounded-lg"
              aria-label={`Vergroot: ${voorbeeld.label}. ${voorbeeld.alt}`}
            >
              <span className="block w-full overflow-hidden rounded-lg border border-navy/10 bg-cream">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={voorbeeld.src}
                  alt={voorbeeld.alt}
                  width={voorbeeld.width}
                  height={voorbeeld.height}
                  className="block h-auto w-full"
                />
              </span>
              <span className="inline-flex mt-2 min-h-[44px] items-center font-semibold text-gold">
                Voorbeeld bekijken
              </span>
            </button>
          </figure>
        ))}
      </div>
      <p className="text-navy/80 text-senior-sm leading-relaxed mt-4 mb-0">
        {PAKKET_B_TWEETALIG_MELDING}
      </p>
    </div>
  );
}
