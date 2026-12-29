import Link from 'next/link';

/**
 * Compacte, rustige verwijzing naar lesmateriaal. Geen keuzeblok.
 */
export default function HomeLesmateriaalRegel() {
  return (
    <section aria-label="Lesmateriaal voor organisaties" className="bg-cream">
      <div className="max-w-senior mx-auto px-5 sm:px-6 pt-2 pb-2">
        <p className="text-navy/80 text-senior-base leading-relaxed max-w-2xl mb-0">
          Geeft u les aan anderen? Dan is er kant-en-klaar{' '}
          <Link
            href="/lesmateriaal"
            className="font-semibold text-gold underline underline-offset-2 hover:text-gold-light"
          >
            lesmateriaal
          </Link>
          {' '}voor bibliotheken, buurthuizen en inloophuizen.
        </p>
      </div>
    </section>
  );
}
