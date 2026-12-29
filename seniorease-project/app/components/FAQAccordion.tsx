'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';

export type FAQItem = {
  question: string;
  answer: ReactNode;
};

const linkClass = 'font-semibold text-gold underline underline-offset-2 hover:text-gold-light';

const DEFAULT_FAQ: FAQItem[] = [
  {
    question: 'Is het moeilijk?',
    answer:
      'Nee. Alle uitleg is geschreven voor mensen die nog nooit met een onderwerp hebben gewerkt. Stap voor stap, zonder moeilijke woorden.',
  },
  {
    question: 'Is het gratis?',
    answer: (
      <>
        De uitleg, gidsen en tools op SeniorEase zijn gratis. Mijn Bibliotheek is gratis
        in de browser; de Android-app is gratis te downloaden via Google Play (eenmalige
        in-app-aankoop voor onbeperkt aantal items). Digitaal lesmateriaal voor bibliotheken,
        buurthuizen en andere organisaties is apart en betaald.{' '}
        <Link href="/lesmateriaal" className={linkClass}>
          Bekijk lesmateriaal
        </Link>
      </>
    ),
  },
  {
    question: 'Zijn er ook uitlegfilmpjes?',
    answer: (
      <>
        Ja. Bij verschillende{' '}
        <Link href="/uitleg" className={linkClass}>
          uitlegpagina&apos;s
        </Link>{' '}
        staan filmpjes. U kunt ook kijken op ons{' '}
        <a
          href="https://www.youtube.com/@SeniorEaseNL"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          YouTube-kanaal
        </a>
        . We werken de site en de filmpjes regelmatig bij met nieuwe uitleg.
      </>
    ),
  },
];

type FAQAccordionProps = {
  items?: FAQItem[];
  title?: string;
  /** Op homepage: volle sectie met padding. Op hubs: compact in bestaande layout. */
  embedded?: boolean;
};

/**
 * Native &lt;details&gt;/&lt;summary&gt;: antwoorden blijven in de DOM (ook dicht),
 * keyboard + screenreader via browser-semantiek. `name` = exclusief openen waar ondersteund.
 */
export default function FAQAccordion({
  items = DEFAULT_FAQ,
  title = 'Veelgestelde vragen',
  embedded = false,
}: FAQAccordionProps) {
  const groupName = embedded ? 'seniorease-faq-embedded' : 'seniorease-faq';

  return (
    <section className={embedded ? 'py-4 md:py-6' : 'bg-cream py-20 md:py-24'}>
      <div className={embedded ? 'max-w-3xl mx-auto' : 'max-w-3xl mx-auto px-5 sm:px-6'}>
        <h2 className="font-serif text-center text-navy text-[1.65rem] sm:text-[1.9rem] mb-10 font-semibold">
          {title}
        </h2>
        <div className="space-y-3">
          {items.map((item) => (
            <details
              key={item.question}
              name={groupName}
              className="group rounded-xl bg-paper border border-navy/10 px-5 py-4"
            >
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-3 min-h-[44px] font-semibold text-navy text-senior-sm text-left [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  className="text-gold text-xl leading-none shrink-0 group-open:rotate-45 transition-transform"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <div className="mt-3 mb-1 text-navy/80 text-senior-sm leading-relaxed">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
