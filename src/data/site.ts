// Kontakty a odkazy sdílené napříč komponentami (Nav, Contact, Footer, Projects,
// JSON-LD v Layoutu). Jedno místo, aby se e-mail nebo telefon nikdy nerozešly.

export const SITE = {
  url: 'https://hezina.cz',
  name: 'Jan Hezina',
  email: 'info@hezina.cz',
  phone: '+420 722 10 90 60',
  phoneHref: 'tel:+420722109060',
  linkedin: 'https://www.linkedin.com/in/jan-hezina/',
  janagi: 'https://janagi.org',
  bohemi: 'https://bohemi.fit',
  /** n8n webhook — viz CLAUDE.md, pravidlo 6. */
  contactEndpoint: 'https://n8n.janagi.org/webhook/contact',
} as const;

/** Hodnoty selectu „Mám zájem o" v kontaktním formuláři. Klíče se používají
 *  i v query parametru `?zajem=` u tlačítek, která formulář předvyplňují. */
export const INTERESTS = [
  { id: 'otevreny-termin', label: 'Kurz pro sebe (otevřený termín)', submit: 'Chci na kurz' },
  { id: 'skoleni-firma', label: 'Školení pro celý tým', submit: 'Poptat školení pro tým' },
  { id: 'diagnostika', label: 'Diagnostika', submit: 'Objednat diagnostiku' },
  { id: 'asistent', label: 'AI asistent na míru', submit: 'Poptat AI asistenta' },
  { id: 'jine', label: 'Jiné', submit: 'Odeslat' },
] as const;

export type InterestId = (typeof INTERESTS)[number]['id'];

/** Odkaz, který doskočí na kontakt a předvyplní formulář. */
export function contactHref(zajem: InterestId, kurz?: string): string {
  const p = new URLSearchParams({ zajem });
  if (kurz) p.set('kurz', kurz);
  return `?${p.toString()}#kontakt`;
}
