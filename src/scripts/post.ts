// Odeslání na n8n webhook s časovým limitem. Když n8n neodpovídá, proxy na
// serveru drží spojení desítky sekund a pak vrátí chybu bez CORS hlavičky.
// Bez limitu by formulář visel na „Odesílám…".
import { SITE } from '../data/site';

const TIMEOUT_MS = 12000;

export async function postToWebhook(fd: FormData): Promise<void> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(SITE.contactEndpoint, { method: 'POST', body: fd, signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } finally {
    clearTimeout(timer);
  }
}

/** mailto: odkaz s předvyplněnou zprávou, záloha pro případ, že webhook selže. */
export function mailtoHref(subject: string, body: string): string {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
