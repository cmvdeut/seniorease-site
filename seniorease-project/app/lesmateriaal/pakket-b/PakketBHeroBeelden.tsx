import Image from 'next/image';
import { PAKKET_B_B5_VOORBEELD, PAKKET_B_INKIJK_BEELDEN } from './pakket-b-data';

const voor = PAKKET_B_B5_VOORBEELD;
const dia = PAKKET_B_INKIJK_BEELDEN[4];
const kaart = PAKKET_B_INKIJK_BEELDEN[5];

export function PakketBHeroBeelden() {
  return (
    <figure className="m-0">
      <div className="relative mx-auto max-w-md lg:max-w-none min-h-[340px] sm:min-h-[420px] lg:min-h-[500px]">
        <div className="absolute left-0 top-4 w-[54%] rotate-[-4deg] rounded-xl border border-navy/10 bg-paper p-1.5 shadow-[0_8px_24px_rgba(46,36,28,0.08)]">
          <Image
            src={voor.src}
            alt={voor.alt}
            width={voor.width}
            height={voor.height}
            className="h-auto w-full rounded-lg"
            sizes="(min-width: 1024px) 240px, 50vw"
            priority
          />
        </div>
        <div className="absolute right-0 top-0 w-[56%] rotate-[3deg] rounded-xl border border-navy/10 bg-paper p-1.5 shadow-[0_8px_24px_rgba(46,36,28,0.08)]">
          <Image
            src={kaart.src}
            alt={kaart.alt}
            width={kaart.width}
            height={kaart.height}
            className="h-auto w-full rounded-lg"
            sizes="(min-width: 1024px) 260px, 52vw"
          />
        </div>
        <div className="absolute left-[8%] right-[6%] bottom-0 rounded-xl border border-navy/10 bg-paper p-1.5 shadow-[0_10px_28px_rgba(46,36,28,0.10)]">
          <Image
            src={dia.src}
            alt={dia.alt}
            width={dia.width}
            height={dia.height}
            className="h-auto w-full rounded-lg"
            sizes="(min-width: 1024px) 420px, 80vw"
          />
        </div>
      </div>
      <figcaption className="mt-4 text-navy/65 text-senior-sm leading-relaxed">
        Voorbeelden uit het echte lesmateriaal: de deelnemerskaart van les 5 over bestanden en
        mappen, een stappenkaart over het toetsenbord en een beamerdia over Verkenner.
      </figcaption>
    </figure>
  );
}
