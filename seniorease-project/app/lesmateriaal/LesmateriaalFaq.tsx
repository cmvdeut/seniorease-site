import JsonLd from '@/app/components/JsonLd';
import { buildFAQSchema } from '@/lib/seo';
import {
  formatPrijs,
  LOSSE_LES_PRIJS,
  ORG_COMPLEET_PRIJS,
  PAKKET_PRIJS,
} from './lesmateriaal-data';

export const LESMATERIAAL_FAQ = [
  {
    question: 'Voor welke organisaties is het lesmateriaal bedoeld?',
    answer:
      'Voor bibliotheken, buurthuizen, inloophuizen en andere organisaties die digitale lessen of een Doe-Middag willen aanbieden aan senioren, nieuwkomers of andere volwassenen die digitaal zelfstandiger willen worden — met een eigen begeleider of vrijwilliger. U koopt kant-en-klaar activiteiten- en lesmateriaal (PDF) om te downloaden en te printen; geen online cursusplatform.',
  },
  {
    question: 'In welke talen is het lesmateriaal verkrijgbaar?',
    answer:
      'Al het lesmateriaal is verkrijgbaar in het Nederlands. De cursus Digitale zelfredzaamheid – Computergebruik is daarnaast verkrijgbaar in Arabisch + Nederlands: groot Arabisch, met daaronder Nederlands. Nederlandstalig materiaal is niet alleen voor senioren: het is geschreven in eenvoudige taal, voor iedereen die rustig wil leren.',
  },
  {
    question: 'Wat is een Doe-Middag?',
    answer:
      'Een Doe-Middag is geen apart product en geen vast programma. Het is een flexibele manier om bestaand SeniorEase-materiaal in te zetten: een gezellige, laagdrempelige bijeenkomst waarin deelnemers samen ontdekken en praktisch oefenen. U kunt één Doe-Middag doen, meerdere middagen plannen, of hetzelfde materiaal als cursus gebruiken.',
  },
  {
    question: 'Organiseert SeniorEase de Doe-Middagen of levert u begeleiders?',
    answer:
      'Nee. SeniorEase levert alleen het activiteiten- en lesmateriaal (PDF). Uw organisatie plant en begeleidt de bijeenkomst — met uw eigen vrijwilligers of begeleiders.',
  },
  {
    question: 'Kan ik één middag doen, of moet het een hele cursus zijn?',
    answer: `U kiest zelf. Een losse les (${formatPrijs(LOSSE_LES_PRIJS)}) is handig voor één Doe-Middag. Een themapakket (${formatPrijs(PAKKET_PRIJS)}) bevat vier aansluitende lessen — geschikt voor meerdere Doe-Middagen of een korte cursus. De Complete basisbundel (A–G) (${formatPrijs(ORG_COMPLEET_PRIJS)}) geeft de themapakketten A–G voor uw locatie, inclusief Computer & laptop – Basis.`,
  },
  {
    question: 'Kan een vrijwilliger de lessen of Doe-Middag geven?',
    answer:
      'Ja. Het materiaal is gemaakt voor begeleiders en vrijwilligers die geen IT-docent zijn. U volgt het draaiboek stap voor stap. Daarin staat wat u laat zien, wat deelnemers zelf doen en wanneer u verdergaat.',
  },
  {
    question: 'Moet de begeleider technisch deskundig zijn?',
    answer:
      'Nee. U hoeft geen IT-docent te zijn. Het draaiboek leidt u stap voor stap door de les of Doe-Middag. Ziet een scherm er anders uit? Dat is normaal. Waar beschikbaar is er ook extra hulp bij vastlopen.',
  },
  {
    question: 'Wat zit er in een SeniorEase-lespakket?',
    answer: `Een themapakket (${formatPrijs(PAKKET_PRIJS)}) bevat vier aansluitende lessen van 90 minuten over één thema — kant-en-klaar activiteiten- en lesmateriaal als PDF. Vaak vindt u onder meer een draaiboek, oefentaken of deelnemerskaart, zaalchecklist en soms beamer-PDF — de precieze onderdelen verschillen per pakket. Bekijk daarom altijd de pakketpagina. Een losse les (${formatPrijs(LOSSE_LES_PRIJS)}) is één lesmiddag; de Complete basisbundel (A–G) (${formatPrijs(ORG_COMPLEET_PRIJS)}) bevat de themapakketten A–G plus begeleidersgids.`,
  },
  {
    question: 'Mag ik het lesmateriaal printen voor deelnemers?',
    answer: `Ja, binnen de gebruikslicentie. Bij een themapakket of losse les: voor eigen gebruik of één lesgroep (bijv. met familie, vrienden of een kleine groep op locatie). Bij de Complete basisbundel (A–G) (${formatPrijs(ORG_COMPLEET_PRIJS)}): gebruik op één locatie voor meerdere lesgroepen; printen voor deelnemers op die locatie is toegestaan.`,
  },
  {
    question: 'Hoe ontvang ik het lesmateriaal na aankoop?',
    answer:
      'Na betaling ontvangt u automatisch per e-mail beveiligde downloadlinks naar de PDF-bestanden (geldig ongeveer 7 dagen — sla ze op). Op de bedanktpagina kunt u vaak ook direct downloaden. Geen mail? Controleer ongewenste e-mail of neem contact op — wij helpen binnen één werkdag.',
  },
  {
    question: 'Wat is het verschil tussen losse les, themapakket, bundel en cursus?',
    answer: `Een losse les (${formatPrijs(LOSSE_LES_PRIJS)}) is één lesmiddag van 90 minuten — handig om te proberen. Een themapakket (${formatPrijs(PAKKET_PRIJS)}) bevat vier aansluitende lessen over één thema (bijv. WhatsApp). De Complete basisbundel (A–G) (${formatPrijs(ORG_COMPLEET_PRIJS)}) geeft de thema's A–G, printrechten voor één locatie en de begeleidersgids. De complete cursussen (Digitale zelfredzaamheid – Computergebruik en Praktisch werken met ChatGPT) hebben elk acht lessen en een eigen organisatielicentie voor één locatie.`,
  },
  {
    question: 'Is er een abonnement of maandelijkse kosten?',
    answer:
      'Nee. Alles is een eenmalige betaling. Geen abonnement, geen verborgen kosten per les of per deelnemer.',
  },
  {
    question: 'Moet ik een beamer of PowerPoint hebben?',
    answer:
      'Nee. Print op tafel is de basis — deelnemers oefenen op hun eigen telefoon, tablet of computer. Heeft uw zaal een beamer? Dan kunt u optioneel een beamer-PDF gebruiken (inbegrepen bij aankoop, waar beschikbaar).',
  },
  {
    question: 'Wat zit er wel en niet in de Complete basisbundel?',
    answer:
      'De bundel bevat de zeven themapakketten A tot en met G, waaronder het oorspronkelijke vierlessenpakket Computer & laptop – Basis en Internet op telefoon/tablet (G). Niet inbegrepen: AI in het dagelijks leven (themapakket H) en de achtlessencursus Digitale zelfredzaamheid – Computergebruik. Die bestelt u apart. Wie eerder het complete organisatiepakket A–H kocht, houdt die levering inclusief H.',
  },
  {
    question: 'Is dit een online cursus?',
    answer:
      'Nee. U koopt kant-en-klaar activiteiten- en lesmateriaal (PDF) om te downloaden en te printen. Geen inlog op een leeromgeving, geen verplichte video\'s en geen abonnement. Gratis gidsen op seniorease.nl zijn apart en blijven gratis.',
  },
  {
    question: 'Wat mag ik met het lesmateriaal doen?',
    answer:
      'Themapakket of losse les: voor eigen gebruik of één lesgroep. Organisatielicentie voor één locatie (Complete basisbundel en de complete cursussen): gebruik op die locatie voor meerdere lesgroepen; printen voor deelnemers op die locatie is toegestaan. Doorverkoop, openbaar online delen of gebruik op andere locaties is niet toegestaan. Zie ook de gebruikslicentie op deze pagina.',
  },
  {
    question: 'Zijn de prijzen inclusief BTW?',
    answer:
      'Ja. Alle bedragen op deze site zijn inclusief btw. Bij online betaling via Stripe ontvangt u een betalingsbewijs per e-mail.',
  },
  {
    question: 'Kan ik een factuur krijgen?',
    answer:
      'Ja. Voor bibliotheken, buurthuizen, inloophuizen en andere organisaties maken we graag een officiële factuur op — vóór of na betaling. Neem contact op met naam en gegevens van uw organisatie. Online betalen via iDEAL of creditcard kan ook; het Stripe-bewijs is geen formele factuur.',
  },
] as const;

const faqSchema = buildFAQSchema(
  LESMATERIAAL_FAQ.map((item) => ({ question: item.question, answer: item.answer })),
);

export function LesmateriaalFaq() {
  return (
    <section
      id="veelgestelde-vragen"
      aria-labelledby="lesmateriaal-faq-heading"
      className="mb-16 md:mb-20 scroll-mt-24"
    >
      <JsonLd data={faqSchema} />

      <p className="text-gold font-bold text-senior-xs uppercase tracking-[0.12em] mb-3">
        Veelgestelde vragen
      </p>
      <h2
        id="lesmateriaal-faq-heading"
        className="font-serif text-navy text-[1.65rem] sm:text-[2rem] font-semibold leading-tight mb-10 max-w-2xl"
      >
        Goed om te weten.
      </h2>

      <ol className="space-y-0 divide-y divide-navy/10 border-t border-navy/10 list-none p-0 m-0 max-w-3xl">
        {LESMATERIAAL_FAQ.map((item, index) => (
          <li key={item.question} className="py-2">
            <details className="group">
              <summary className="cursor-pointer list-none py-3 min-h-[44px]">
                <h3 className="font-serif text-navy text-senior-base sm:text-[1.3rem] font-semibold leading-snug m-0 flex items-start gap-4">
                  <span
                    className="text-gold/70 font-mono text-senior-sm tabular-nums shrink-0 pt-0.5"
                    aria-hidden
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1">{item.question}</span>
                  <span
                    className="text-gold text-2xl leading-none shrink-0 group-open:rotate-45 transition-transform"
                    aria-hidden
                  >
                    +
                  </span>
                </h3>
              </summary>
              <p className="text-navy/75 text-senior-sm leading-relaxed pl-0 sm:pl-10 pb-3 m-0">
                {item.answer}
              </p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
