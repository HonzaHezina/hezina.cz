// Citace účastníků školení pro sekci Lektor. Dokud je seznam prázdný, blok
// citací se nevykreslí. Na produkci nesmí jít vymyšlená citace (CLAUDE.md, pravidlo 4).
//
// TODO(Honza): doplnit 2–3 skutečné citace se souhlasem účastníka.
// { quote: '…', name: 'Jméno Příjmení', role: 'role, firma' }

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const TESTIMONIALS: Testimonial[] = [];
