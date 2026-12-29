import Link from 'next/link';
import { NAAM_ZELFREDZAAMHEID } from '@/app/lesmateriaal/winkel-namen';

/**
 * Compacte, rustige verwijzing naar lesmateriaal. Geen keuzeblok.
 * De knop "Bekijk lesmateriaal" staat in de hero; hier alleen korte uitleg.
 */
export default function HomeLesmateriaalRegel() {
  return (
    <section aria-label="Lesmateriaal voor organisaties" className="bg-cream">
      <div className="max-w-senior mx-auto px-5 sm:px-6 pt-2 pb-2">
        <div className="max-w-2xl space-y-3 text-navy/85 text-senior-base leading-relaxed">
          <p className="mb-0">
            Geeft u les aan anderen? Er is kant-en-klaar{' '}
            <Link
              href="/lesmateriaal"
              className="font-semibold text-gold underline underline-offset-2 hover:text-gold-light"
            >
              lesmateriaal
            </Link>{' '}
            voor bibliotheken, buurthuizen en inloophuizen.
          </p>
          <p className="mb-0">
            De computercursus{' '}
            <Link
              href="/lesmateriaal/pakket-b"
              className="font-semibold text-gold underline underline-offset-2 hover:text-gold-light"
            >
              {NAAM_ZELFREDZAAMHEID}
            </Link>{' '}
            is er in het Nederlands én tweetalig in het Arabisch en Nederlands.
          </p>
        </div>
      </div>
    </section>
  );
}
