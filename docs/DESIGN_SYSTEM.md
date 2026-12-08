# hezina.cz — Design System (MASTER)

> Jediný zdroj pravdy pro vzhled. Tokeny žijí jako CSS custom properties
> v `src/styles/global.css` (`:root` + `:root[data-theme="dark"]`) a jsou
> vystavené jako Tailwind v4 utility přes `@theme` blok ve stejném souboru —
> žádný `tailwind.config.js`. Komponenty berou barvy/fonty/spacing přes tyto
> tokeny (Tailwind třídy jako `bg-bg`, `text-ink`, `font-sans`, `rounded-lg`),
> nikdy natvrdo.
>
> Vše níž je **1:1 extrakce ze stávajícího `styles.css`** živého webu —
> nic se nevymýšlí, jen se přepisuje zápis pro Tailwind v4.

## Esence značky

Jan Hezina: školení AI agentů pro firmy a týmy, k tomu diagnostika a AI
asistenti pro malé a střední firmy (od 2026-12 je titulka o školení, viz `/CLAUDE.md`). Hlavní kompetence je
umět přečíst systém a najít, kde se to reálně láme; "Jarvis" je až popis
toho, co se staví *poté*, co diagnostika potvrdí, že to dává smysl (viz
pozicování v `/CLAUDE.md`). Věcné, no-nonsense, důvěryhodné. Konkrétní čísla
a příklady místo buzzwordů ("transformace", "disrupce", "synergie" — viz
sekce `NoBS`). Systém, ne kouzlo.

## Barvy (tokeny)

Světlý režim výchozí, tmavý přes `:root[data-theme="dark"]` (přepínač v Nav +
`prefers-color-scheme` fallback, iniciováno inline scriptem v `<head>` proti FOUC).

**Teplá paleta (od 2026-12-08)** je sladěná s portrétem na webu (`public/jan-hezina.webp`):
rezavé a terakotové tóny pozadí fotky, písková a krémová, espresso hnědá. Dřívější
modrá (`--blue*`) je přejmenovaná na `--accent*` a třída `.btn--blue` na `.btn--accent`.
Kontrast všech dvojic text/pozadí níže je ≥ 4.5:1 (ověřeno výpočtem).

| Token | Light (`oklch`) | Dark (`oklch`) | Použití |
|---|---|---|---|
| `--bg` / `bg-bg` | `0.982 0.008 80` (krémová) | `0.18 0.012 50` | hlavní pozadí stránky |
| `--bg-soft` / `bg-bg-soft` | `0.958 0.016 76` (písková) | `0.21 0.014 50` | pozadí `.section--soft` |
| `--bg-card` / `bg-bg-card` | `0.995 0.004 80` | `0.235 0.015 50` | karty, panely |
| `--ink` / `text-ink` | `0.24 0.024 48` (espresso) | `0.95 0.01 80` | primární text, nadpisy |
| `--ink-soft` / `text-ink-soft` | `0.43 0.026 52` | `0.80 0.015 70` | sekundární text |
| `--ink-mute` / `text-ink-mute` | `0.51 0.024 56` | `0.67 0.018 65` | terciární text, popisky |
| `--line` / `border-line` | `0.90 0.016 72` | `0.31 0.018 50` | jemné bordery |
| `--line-strong` / `border-line-strong` | `0.82 0.022 66` | `0.39 0.020 50` | výraznější bordery |
| `--accent` / `text-accent` `bg-accent` | `0.50 0.13 40` (terakota) | `0.73 0.12 52` | primární akcent: CTA, odkazy, aktivní stavy |
| `--accent-deep` | `0.41 0.115 38` | `0.80 0.10 60` | hover CTA, text odkazů |
| `--accent-soft` | `0.94 0.03 62` | `0.30 0.05 45` | jemné pozadí (chip, badge) |
| `--accent-glow` | `0.80 0.10 68` (písková) | `0.80 0.10 68` | světlý akcent |
| `--surface-ink` | `0.24 0.026 45` (espresso) | `0.13 0.012 50` | tmavá plocha v obou režimech: karta „Co se naučíte", karta pro firmy, zvýrazněný kurz |
| `--surface-ink-raised` | `0.29 0.028 45` | `0.19 0.015 50` | hover / vnořená plocha na `--surface-ink` |
| `--on-ink` | `0.97 0.01 80` | (stejné) | text na `--surface-ink` |
| `--on-ink-soft` | `0.83 0.02 70` | (stejné) | sekundární text na `--surface-ink` |
| `--on-ink-mute` | `0.70 0.025 65` | (stejné) | popisky na `--surface-ink` |
| `--on-ink-line` | `0.37 0.028 45` | `0.30 0.020 50` | linky na `--surface-ink` |
| `--on-ink-accent` | `0.80 0.10 68` | (stejné) | štítky a ikony na `--surface-ink` |

Starší CSS ještě obsahuje natvrdo psané `oklch()`. Při převodu na teplou paletu
dostaly všechny studené odstíny (200–270°) teplý odstín: neutrální šedé 55°,
akcenty 42°, světlé akcenty 66°. Zelená (hotovo) a červená (chyby) zůstaly.
Postupně je převádět na tokeny. Favicon je terakotový `#9e4421`, `theme-color`
krémová `#fcf9f3` / tmavá `#1d1410`.

**Pravidlo:** nová barva nevzniká ad-hoc v komponentě. Chybí-li token, přidej ho
sem nejdřív a zdůvodni proč — nehardcoduj `oklch()`/hex přímo do `.astro` souboru.

## Typografie

Google Fonts, tři rodiny (na rozdíl od BoHeMi-web má tenhle web sans + serif +
mono kombinaci — je to záměrná součást stávajícího designu, nešaháme na to):

- **`--font-sans` = Geist** (400/500/600/700) — vše základní: nadpisy, body text, UI
- **`--font-serif` = Instrument Serif** (italic) — třída `.serif`, jen akcentová
  slova v nadpisech a citace (`Editorial`, `MagicVsOps` divider "vs.")
- **`--font-mono` = JetBrains Mono** (400/500) — třída `.mono`, labely, čísla,
  časové značky, tab tagy

**Škála (desktop, `clamp()` pro responzivitu):**
- h1: `clamp(40px, 6.4vw, 76px)`, line-height 1.02, letter-spacing -0.035em, weight 600
- h2: `clamp(30px, 4.2vw, 50px)`, line-height 1.08, letter-spacing -0.028em
- h3: `clamp(20px, 2.2vw, 24px)`, line-height 1.25, letter-spacing -0.018em
- body: 17px / line-height 1.55

## Spacing & layout

- Vertikální rytmus sekcí (od 2026-12): `--section-y: clamp(64px, 8.5vw, 112px)`
- `--container-page: 1180px` — max šířka obsahu (třída `.container`, `mx-auto` + `clamp(20px,4vw,48px)` padding)
- Vertikální rytmus sekcí: `.section { padding-block: clamp(72px, 11vw, 144px) }`
- Radius: `--radius-sm: 8px` (malé prvky), `--radius-md: 14px` (karty), `--radius-lg: 22px` (velké panely, hero card)

## Komponentové vzory

- **Primární CTA** (`.btn--primary` / `.btn--accent`): `bg-accent` pozadí, bílý/cream text, pill nebo `radius-md`, hover `bg-accent-deep`, šipka `→` jako suffix span.
- **Ghost tlačítko** (`.btn--ghost`): outline `border-line-strong`, transparentní pozadí, hover tmavší border.
- **Eyebrow label**: malý mono/uppercase label nad `<h2>`. Od 2026-12 bez tečky (`.dot` je skrytá) a ne u každé sekce. Rytmus se střídá.
- **Split head** (`.split-head`): h2 vlevo, lead vpravo. Nadpis je jedna věta, bez vynuceného `<br>`.
- **Ikony** (`Icon.astro`): inline SVG, stroke, `currentColor`. Místo textových ✓ → ↗.
- **Section head**: eyebrow → h2 → krátký lead odstavec, `text-ink-soft`, max ~60ch šířka.
- **Tab/pill přepínače** (Services, Cases): aktivní stav `border-accent` + `box-shadow` glow, neaktivní `border-line`.
- **Karta** (`.price-card`, `.jarvis-card`, `.benefit-preview`): `bg-bg-card`, `border-line`, `radius-lg`, jemný stín.
- Ikony: inline SVG (stroke, `currentColor`), ne emoji, ne ikonový font.

## Pohyb

Decentní přechody (150–300 ms) na hover/aktivní stavech. Od 2026-12: prvky
s `data-reveal` jemně najedou při scrollu (IntersectionObserver v `Layout.astro`,
jen když má `<html>` třídu `.js`, takže bez JS je vše vidět). Karty kurzů se při
hoveru zvednou o 4 px. Celé pozadí má jemnou papírovou texturu (`body::before`,
SVG šum, opacity 0.05). Respektovat
`prefers-reduced-motion`. Žádné agresivní animace, žádný autoplay carousel.

## Interaktivita — bez frameworku

Web je **maximálně statický**. Žádný React/Vue na produkci — interaktivní
sekce (Courses filtr, Terms odběr, JarvisDemo, DayWith, Services, Cases,
Calculator, FitCheck, StickyCTA, Contact) jsou statický Astro markup + vanilla JS v jednom `<script>` tagu dané
komponenty. FAQ je čisté `<details>`/`<summary>`, bez JS.

## Pre-delivery checklist

- [ ] Barvy a fonty jen z tokenů v `global.css` (nic natvrdo)
- [ ] Jeden `<h1>` na stránce, `<title>` + `meta description` zachované ze živého webu
- [ ] Kontrast textu ≥ 4.5:1
- [ ] `cursor-pointer` na klikatelném, viditelný focus ring
- [ ] `prefers-reduced-motion` respektováno
- [ ] Žádný React/framework runtime na produkci — jen vanilla JS tam, kde je interakce nutná
- [ ] Build (`npm run build`) + grep na klíčový obsah v `dist/index.html` — viz Fáze 6
