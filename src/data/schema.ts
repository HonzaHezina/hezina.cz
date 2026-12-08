// schema.org JSON-LD: Person (lektor), Course (katalog), Service (diagnostika,
// implementace). Ceny jen tam, kde jsou skutečně dané.
import { COURSES } from './courses';
import { SITE } from './site';

const PERSON_ID = `${SITE.url}/#jan-hezina`;

export const personSchema = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Jan Hezina',
  url: SITE.url,
  image: `${SITE.url}/jan-hezina.webp`,
  jobTitle: 'Lektor AI agentů a konzultant pro AI ve firmách',
  email: `mailto:${SITE.email}`,
  telephone: SITE.phone.replace(/\s/g, ''),
  knowsLanguage: 'cs',
  hasCredential: [
    'TOGAF 9.1 Foundation',
    'ITIL 2011 Foundation',
    'ICAgile',
  ].map((name) => ({ '@type': 'EducationalOccupationalCredential', name })),
  sameAs: [SITE.linkedin, SITE.janagi, SITE.bohemi],
};

const provider = { '@id': PERSON_ID };

export const courseSchemas = COURSES.map((c) => ({
  '@type': 'Course',
  '@id': `${SITE.url}/#kurz-${c.id}`,
  name: c.title,
  description: `${c.forWhom} ${c.points.join('. ')}.`,
  inLanguage: 'cs',
  provider,
  timeRequired: c.durationIso,
  ...(c.price
    ? {
        offers: {
          '@type': 'Offer',
          price: c.price,
          priceCurrency: 'CZK',
          category: 'Firemní školení',
        },
      }
    : {}),
}));

export const serviceSchemas = [
  {
    '@type': 'Service',
    '@id': `${SITE.url}/#diagnostika`,
    name: 'Provozní diagnostika',
    serviceType: 'Diagnostika, kde ve firmě dává smysl AI',
    description:
      'Zjistím, kde vás to ve firmě reálně brzdí, co automatizovat a co ne. Výstup je dokument. Trvá zhruba týden.',
    provider,
    areaServed: 'CZ',
    offers: { '@type': 'Offer', price: 40000, priceCurrency: 'CZK' },
  },
  {
    '@type': 'Service',
    '@id': `${SITE.url}/#implementace`,
    name: 'Implementace AI asistenta',
    serviceType: 'AI asistent na míru pro firmu',
    description:
      'AI asistent napojený na vaše e-maily, dokumenty a zakázky. První funkční verze 2–4 týdny od podpisu.',
    provider,
    areaServed: 'CZ',
    offers: {
      '@type': 'Offer',
      priceCurrency: 'CZK',
      priceSpecification: [
        { '@type': 'PriceSpecification', price: 50000, priceCurrency: 'CZK', name: 'Úvodní nastavení' },
        {
          '@type': 'UnitPriceSpecification',
          price: 15000,
          priceCurrency: 'CZK',
          unitCode: 'MON',
          name: 'Provoz a rozvoj',
        },
      ],
    },
  },
];
