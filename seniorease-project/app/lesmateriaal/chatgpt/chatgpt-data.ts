/**
 * SeniorEase – Praktisch werken met ChatGPT
 * APART productlijn — NIET in LESMATERIAAL_PAKKETTEN (A–H).
 *
 * Checkout-URL’s komen uit env via lib/chatgpt-checkout.ts — niet hier hardcoden.
 */

export type ChatgptReferenceId =
  | 'chatgpt_a1'
  | 'chatgpt_a2'
  | 'chatgpt_a3'
  | 'chatgpt_a4'
  | 'chatgpt_a5'
  | 'chatgpt_a6'
  | 'chatgpt_a7'
  | 'chatgpt_a8'
  | 'chatgpt_b_compleet'
  | 'chatgpt_c_organisatie'
  | 'chatgpt_lespakket';

/** Historische prijzen — niet meer in de shop. Nodig voor eerdere aankopen. */
export const CHATGPT_EEN_PRIJS = 9.95;
export const CHATGPT_COMPLEET_PRIJS = 49.95;
export const CHATGPT_ORG_PRIJS = 149;
/** Huidige verkoopprijs: één compleet lespakket. */
export const CHATGPT_LESPAKKET_PRIJS = 199;
/** Historische SKU’s (€9,95) — niet meer in de winkel, wel voor eerdere aankopen. */
export const CHATGPT_ACHT_LOS_TOTAAL = 79.6;

export type ChatgptLessonSku = {
  id: string;
  number: number;
  title: string;
  description: string;
  referenceId: ChatgptReferenceId;
};

export const CHATGPT_LESSONS: ChatgptLessonSku[] = [
  {
    id: 'A1',
    number: 1,
    title: 'Mijn eerste gesprek met ChatGPT',
    description: 'Voor de eerste kennismaking met ChatGPT.',
    referenceId: 'chatgpt_a1',
  },
  {
    id: 'A2',
    number: 2,
    title: 'ChatGPT helpt bij gewone dingen',
    description: 'Ontdek hoe ChatGPT kan helpen bij alledaagse vragen.',
    referenceId: 'chatgpt_a2',
  },
  {
    id: 'A3',
    number: 3,
    title: 'Zo krijgt u een beter antwoord',
    description: 'Leer hoe u verder vraagt en een antwoord laat aanpassen.',
    referenceId: 'chatgpt_a3',
  },
  {
    id: 'A4',
    number: 4,
    title: 'Schrijven met ChatGPT',
    description: 'Gebruik ChatGPT als hulp bij het schrijven.',
    referenceId: 'chatgpt_a4',
  },
  {
    id: 'A5',
    number: 5,
    title: 'Samen iets plannen',
    description: 'Gebruik ChatGPT om stap voor stap iets te organiseren of plannen.',
    referenceId: 'chatgpt_a5',
  },
  {
    id: 'A6',
    number: 6,
    title: 'Moeilijke informatie begrijpelijk maken',
    description: 'Laat ingewikkelde informatie eenvoudiger uitleggen.',
    referenceId: 'chatgpt_a6',
  },
  {
    id: 'A7',
    number: 7,
    title: 'Uitzoeken, vergelijken en kiezen',
    description: 'Gebruik ChatGPT als hulpmiddel om mogelijkheden op een rij te zetten.',
    referenceId: 'chatgpt_a7',
  },
  {
    id: 'A8',
    number: 8,
    title: 'ChatGPT voor míjn leven',
    description: 'Ontdek waar ChatGPT in uw eigen dagelijks leven van pas kan komen.',
    referenceId: 'chatgpt_a8',
  },
];

export const CHATGPT_COMPLEET_REFERENCE: ChatgptReferenceId = 'chatgpt_b_compleet';
export const CHATGPT_ORG_REFERENCE: ChatgptReferenceId = 'chatgpt_c_organisatie';
export const CHATGPT_LESPAKKET_REFERENCE: ChatgptReferenceId = 'chatgpt_lespakket';

/** Labels/prijzen voor checkout-session (client-safe, zonder fulfillment/fs). */
export function getChatgptCheckoutMeta(referenceId: ChatgptReferenceId): {
  label: string;
  price: number;
} {
  if (referenceId === CHATGPT_LESPAKKET_REFERENCE) {
    return {
      label: 'Praktisch werken met ChatGPT — Compleet lespakket',
      price: CHATGPT_LESPAKKET_PRIJS,
    };
  }
  if (referenceId === CHATGPT_COMPLEET_REFERENCE) {
    return {
      label: 'Praktisch werken met ChatGPT — Compleet uitlegpakket',
      price: CHATGPT_COMPLEET_PRIJS,
    };
  }
  if (referenceId === CHATGPT_ORG_REFERENCE) {
    return {
      label: 'Praktisch werken met ChatGPT — Organisatiepakket · één locatie',
      price: CHATGPT_ORG_PRIJS,
    };
  }
  const les = CHATGPT_LESSONS.find((l) => l.referenceId === referenceId);
  return {
    label: les
      ? `Praktisch werken met ChatGPT — ${les.title}`
      : `Praktisch werken met ChatGPT — ${referenceId}`,
    price: CHATGPT_EEN_PRIJS,
  };
}

export const CHATGPT_FAQ = [
  {
    question: 'Heb ik ervaring met ChatGPT nodig?',
    answer: 'Nee.',
  },
  {
    question: 'Moet de begeleider docent zijn?',
    answer:
      'Nee. Het materiaal is zo opgezet dat ook een begeleider zonder onderwijs- of ChatGPT-expertise ermee kan werken.',
  },
  {
    question: 'Hoe lang duurt een bijeenkomst?',
    answer:
      'Ongeveer 90 minuten. Het complete programma bestaat uit acht lessen — samen 12 uur lesmateriaal.',
  },
  {
    question: 'Heb ik een betaald ChatGPT-account nodig?',
    answer:
      'Nee. Een gratis ChatGPT-account is voldoende. Optioneel staat in het pakket een Startklaar-voorbereiding (4 pagina’s) om ChatGPT vóór Les 1 klaar te zetten.',
  },
  {
    question: 'Werkt het op Android, iPhone en computer?',
    answer:
      'Ja. Het materiaal is geschikt voor Android, iPhone en computer. Schermen kunnen iets verschillen; dat staat in de uitleg.',
  },
  {
    question: 'Wat kost het lespakket?',
    answer:
      '€ 199 inclusief btw, eenmalig. Er is één compleet lespakket. Geen losse lessen en geen apart organisatiepakket.',
  },
  {
    question: 'Mag ik het op meerdere locaties gebruiken?',
    answer:
      'Nee. De licentie geldt voor één locatie of vestiging, met onbeperkt hergebruik voor meerdere lesgroepen op die locatie. Een andere locatie valt niet onder dezelfde licentie.',
  },
  {
    question: 'Is het themapakket ‘AI in het dagelijks leven’ nodig voordat we hiermee beginnen?',
    answer:
      'Nee. Het themapakket ‘AI in het dagelijks leven’ of andere eerdere AI-lessen zijn geen vereiste voorkennis.',
  },
  {
    question: 'Mag ik het materiaal doorsturen naar een andere vestiging?',
    answer:
      'Nee. Het lespakket geldt voor één locatie of vestiging. Doorsturen van het digitale pakket naar een andere vestiging valt buiten de licentie.',
  },
] as const;
