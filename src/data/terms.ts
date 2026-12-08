// Otevřené termíny školení pro jednotlivce. Prázdný seznam = sekce ukáže
// „Nové termíny připravuji" a formulář na odběr.
//
// TODO(Honza): doplnit reálné termíny. Nevymýšlet data, místa ani ceny.
// Příklad záznamu (nezapínat, dokud není skutečný):
// {
//   date: '2027-02-18',            // ISO datum
//   courseId: 'ai-agenti-v-praxi', // id z src/data/courses.ts
//   place: 'Praha, [místo]',
//   time: '9:00–16:00',
//   seatsLeft: 8,
//   price: 0,                      // Kč bez DPH za osobu
//   signupUrl: 'https://…',        // Reservio / Tally
// },

export interface Term {
  date: string;
  courseId: string;
  place: string;
  time: string;
  seatsLeft: number;
  price: number;
  signupUrl: string;
}

export const TERMS: Term[] = [];
