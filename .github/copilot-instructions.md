# Pokyny pro GitHub Copilot — hezina.cz

Tento soubor čte Copilot ve VS Code automaticky. Plná pravidla jsou v
`/CLAUDE.md`, design tokeny v `/docs/DESIGN_SYSTEM.md` +
`src/styles/global.css`. **Při návrhu UI vždy ber barvy, fonty a spacing
odsud** — nikdy je nehardcoduj.

## Co tohle repo je

Osobní prezentační web Jana Hezina — AI konzultant pro malé a střední firmy.
Stack: **Astro, output: static, žádný framework runtime**. Tailwind v4 přes
`@tailwindcss/vite`, tokeny v `@theme` v `src/styles/global.css`, žádný
`tailwind.config.js`.

Vznikl migrací z client-rendered SPA (prázdné `<body>` bez JS → neviditelné
pro crawlery). Cíl: veškerý text v HTML po buildu, interaktivita jako vanilla
JS, ne framework island.

## Pozicování

Od 2026-12 je **hlavní nabídka titulky školení AI agentů** (H1 „Váš tým už
má AI agenty. Naučím ho s nimi pracovat."). Diagnostika a AI asistent jsou
navazující cesta: blok `#ai-asistent` na titulce, plný obsah na
`/ai-pro-firmy`. Klíčová věta *„Neplatíte za AI. Platíte za to, že vím, kde
ji použít a kde ne."* žije v `AssistantIntro.astro`.

Nabídka:
1. **Školení AI agentů**: katalog v `src/data/courses.ts`. Primárně pro
   jednotlivce: kurzy na 1–3 h, cca 1 000 Kč za osobu. Pro celý tým
   uzavřená skupina, cena na dotaz. `price: null` → „Cena na dotaz".
2. **Provozní diagnostika**: 40 000 Kč, ~1 týden.
3. **Implementace AI asistenta**: 50 000 Kč jednorázově + 15 000 Kč měsíčně.

Termíny (`src/data/terms.ts`) a citace (`src/data/testimonials.ts`) se
nevymýšlejí. Prázdné = „Nové termíny připravuji" / blok skrytý.

Metafora **Jarvis** jen v bloku AI asistenta, ne v Hero. Jednotná časová
osa: diagnostika ~1 týden → první verze 2–4 týdny → plný efekt ~2 měsíce.

USP: **vaše data zůstávají vaše, žádný vendor lock-in** (platforma janAGI).
Anti-buzzword tón: žádná „transformace", „disrupce", „AI-first", „synergie".
Krátké věty, minimum pomlček. Žádné pseudopřesné statistiky a žádné
vymyšlené citace.

Primární CTA titulky je **„Vybrat kurz"** (sekundární „Školení pro celý tým"). V bloku AI asistenta a na
`/ai-pro-firmy` je CTA „Objednat diagnostiku". Kontakt je jeden formulář se
selectem „Mám zájem o". Tlačítka ho předvyplňují přes
`contactHref()` → `?zajem=…&kurz=…#kontakt`.

Profesní historie (`About` = sekce Lektor, `FAQ`) čerpá z Honzova
LinkedIn/CV: E.ON, RWE, SZIF, Ministerstvo zemědělství, Komerční banka,
T-Systems, Aegon, Česká spořitelna. Je to kontext pro zkušenost, ne výčet
log. Plný seznam rolí a let je v `/CLAUDE.md`.

## Tvrdá pravidla

1. **Statický render nepřekročitelný.** `npm run build` → `dist/index.html`
   musí obsahovat veškerý text přímo v HTML, ne za JS.
2. **Žádný framework runtime na produkci.** Interaktivní sekce = vanilla JS
   `<script>` v `.astro` komponentě. FAQ = čisté `<details>`, bez JS.
3. **Barvy/fonty jen z tokenů** (`src/styles/global.css`). Chybí token →
   zeptej se, nevymýšlej.
4. **Obsahové změny jen přes schválený plán** — ne rozhodnutí za Honzu.
   `docs/MIGRATION_INVENTORY.md` je historický záznam původní 1:1 migrace,
   dnes už neplatí jako živé pravidlo. Fabrikovaný obsah (vymyšlené
   případovky, citace) nesmí na produkci — `WhereItBreaks.astro` je dnes
   zapojená s obecnými diagnostickými vzorci ze zadání, ale reálný
   anonymizovaný příklad v ní čeká na dodání od Honzy (`TODO` v souboru).
5. Jazyk webu = čeština, `<html lang="cs">`.
6. Kontaktní formulář posílá přímo na `https://n8n.janagi.org/webhook/contact`
   z prohlížeče, bez server endpointu. Nová pole jdou i do `message`.
7. JarvisDemo je simulace (předpřipravené odpovědi + statický fallback),
   ne reálné API volání. Nenavracet `window.claude.complete()`.

## Architektura

`src/pages/index.astro` (titulka: školení → #ai-asistent → lektor → FAQ →
kontakt) a `src/pages/ai-pro-firmy.astro` (diagnostika a AI asistent)
skládají statické `.astro` komponenty ze `src/components/` (plný seznam je
v `/CLAUDE.md`). Data jsou v `src/data/`. `src/web/` je referenční export
starého designu (obsah/vzhled 1:1 zdroj původní migrace), není součástí
buildu. `FitCheck.astro` má `id="rychly-test"` — "diagnostika" je název
placené služby v `Services.astro`, ne kvízu.

## Nasazení

Coolify na Hetzneru, statika: Nixpacks, „Is it a static site?" ON, „Is it a
SPA?" OFF, publish dir `/dist`, `nginx:alpine`.
