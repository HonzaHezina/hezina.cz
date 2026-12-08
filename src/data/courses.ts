// Katalog školení. Zdroj pro Courses.astro, select kurzu v Contact.astro
// a schema.org `Course` v JSON-LD.
//
// Od 2026-12: kurzy jsou hlavně pro jednotlivce (otevřené termíny), cca 1 000 Kč
// za osobu, délka 1–3 h, průměr ~2 h (zadání Honzy). Délky jednotlivých kurzů
// jsou výchozí odhad podle rozsahu obsahu. TODO(Honza): potvrdit délku a cenu
// u každého kurzu. `price: null` = web ukáže „Cena na dotaz".
// Uzavřená skupina pro firmu má cenu na dotaz (TrainingPaths.astro).

export type Audience = 'netech' | 'tech' | 'vedeni';

export const AUDIENCES: { id: Audience | 'all'; label: string }[] = [
  { id: 'all', label: 'Všechna' },
  { id: 'netech', label: 'Bez techniky' },
  { id: 'tech', label: 'Pro techniky' },
  { id: 'vedeni', label: 'Pro vedení' },
];

export interface Course {
  id: string;
  title: string;
  /** Krátký štítek v rohu karty. */
  tag: string;
  duration: string;
  /** Doba trvání v ISO 8601 pro schema.org. */
  durationIso: string;
  forWhom: string;
  points: string[];
  audience: Audience[];
  /** Cena za osobu v Kč bez DPH, null = zatím neurčeno → „Cena na dotaz". */
  price: number | null;
  /** Doplněk za cenou, výchozí „za osobu". */
  priceNote?: string;
  featured?: boolean;
}

export const COURSES: Course[] = [
  {
    id: 'ai-agenti-v-praxi',
    title: 'AI agenti v praxi',
    tag: 'Nejžádanější',
    duration: '3 hodiny',
    durationIso: 'PT3H',
    forWhom: 'Pro každého, kdo už má Copilot nebo ChatGPT a chce z něj víc než chat.',
    points: [
      'Co agent je: paměť, nástroje, oprávnění',
      'Copilot, ChatGPT, Claude a otevření agenti (OpenClaw, Hermes) vedle sebe',
      'Kdy kterého zvolit a kdy žádného',
      'Vlastní agent na vlastním úkolu',
    ],
    audience: ['netech', 'tech'],
    price: 1000,
    featured: true,
  },
  {
    id: 'postav-si-agenta',
    title: 'Postav si agenta na svůj problém',
    tag: 'Dílna',
    duration: '3 hodiny',
    durationIso: 'PT3H',
    forWhom: 'Pro malou skupinu 6–8 lidí. Každý přinese jeden úkol ze své práce.',
    points: [
      'Každý přinese vlastní úkol',
      'Skupina 6–8 lidí, aby byl čas na každého',
      'Odejdete s agentem, který váš úkol řeší',
    ],
    audience: ['netech', 'tech'],
    price: 1000,
  },
  {
    id: 'ai-v-kazdodenni-praci',
    title: 'AI v každodenní práci týmu',
    tag: 'Bez techniky',
    duration: '2 hodiny',
    durationIso: 'PT2H',
    forWhom: 'Pro kancelář, obchod, administrativu. Žádné technické znalosti.',
    points: [
      'E-maily, dokumenty a zápisy z porad',
      'M365 Copilot a ChatGPT na vašich úkolech',
      'Jak zadávat a jak výsledek ověřit',
    ],
    audience: ['netech'],
    price: 1000,
  },
  {
    id: 'agenti-v-procesech',
    title: 'Agenti v procesech a automatizace',
    tag: 'Pro techniky',
    duration: '2 hodiny',
    durationIso: 'PT2H',
    forWhom: 'Pro lidi, kteří ve firmě nastavují procesy a propojují systémy.',
    points: [
      'n8n vs. Power Automate',
      'Z e-mailu úkol v systému',
      'Schválení člověkem tam, kde na tom záleží',
    ],
    audience: ['tech'],
    price: 1000,
  },
  {
    id: 'ai-coding-agenti',
    title: 'AI coding agenti pro vývojáře',
    tag: 'Pro vývojáře',
    duration: '2 hodiny',
    durationIso: 'PT2H',
    forWhom: 'Pro vývojáře, kteří chtějí agenty používat v reálném repozitáři.',
    points: [
      'Claude Code a GitHub Copilot',
      'Instrukce v repozitáři, aby agent dělal, co má',
      'Agenti a MCP',
    ],
    audience: ['tech'],
    price: 1000,
  },
  {
    id: 'ai-pro-vedeni',
    title: 'AI pro vedení: kde ano a kde ne',
    tag: 'Pro vedení',
    duration: '1 hodina',
    durationIso: 'PT1H',
    forWhom: 'Pro majitele a vedení firmy, kteří o AI rozhodují.',
    points: [
      'Kde se AI vyplatí a kde ne',
      'Data, GDPR a vendor lock-in',
      'Jak začít, aby to nezůstalo u licencí',
    ],
    audience: ['vedeni'],
    price: 1000,
  },
];

export const formatPrice = (n: number) => new Intl.NumberFormat('cs-CZ').format(n).replace(/\s/g, ' ') + ' Kč';
