# hezina.cz — pravidla projektu

> Tento soubor je závazný pro Claude Code. GitHub Copilot čte zkrácenou verzi
> v `.github/copilot-instructions.md`. **Design tokeny žijí pouze v
> `docs/DESIGN_SYSTEM.md` + `src/styles/global.css`** — oba nástroje z nich
> čerpají, aby se barvy a fonty nikdy nerozešly.

## Co tohle repo je

Osobní prezentační web **Jana Hezina**: lektor AI agentů pro firmy a týmy
a AI konzultant pro malé a střední firmy (5–50 lidí). Stack: **Astro, output: static, žádný framework runtime**
(žádný React/Vue/Svelte na produkci). Tailwind CSS v4 přes `@tailwindcss/vite`
v `astro.config.mjs`, tokeny v `@theme` bloku v `src/styles/global.css` —
**žádný `tailwind.config.js`**.

Web vznikl migrací z client-rendered SPA (surové JSX transpilované Babelem
v prohlížeči, žádný build), kde bylo celé `<body>` prázdné až do vykonání JS —
Googlebot i link-preview crawleři neviděli žádný obsah. Cíl migrace: veškerý
textový obsah v HTML hned po buildu, interaktivní kousky jako lehký vanilla JS,
ne jako framework island.

## Pozicování (jak mluvit o produktu)

> **Titulka je krátká a vede k jedné akci (vybrat kurz → přihlásit se):**
> Hero (s portrétem) → ToolStrip → Courses → Terms → About (lektor) → FAQ (jen školení) →
> AssistantTeaser (#ai-asistent, odkaz na /ai-pro-firmy) → Contact. Nové
> sekce na titulku přidávat jen se zadáním. Vysvětlující obsah patří na
> podstránky: školení → `/jak-skolim` (odkaz pod katalogem), diagnostika
> a asistent → `/ai-pro-firmy`.
>
> **Od 2026-12 (přestavba na školení):** hlavní nabídka titulky je **školení
> AI agentů**. Diagnostika a implementace AI asistenta zůstávají, ale jako
> navazující cesta v bloku `#ai-asistent` a v plném rozsahu na podstránce
> `/ai-pro-firmy`. Zadání a schválený plán: Honzův brief „Přestavět titulku
> hezina.cz: školení AI agentů jako hlavní nabídka" (2026-12-08).

Ke klientovi mluvíme klientskou řečí, ne technickým žargonem. Klient je
majitel/manažer firmy 5–50 lidí nebo vedoucí týmu, ne technik. Typicky je to
člověk, který už jednou naletěl (levný chatbot, agentura, nadšený junior),
nebo firma, která má licence na Copilot/ChatGPT a lidé je neumí používat.
Hledá pravdu, ne slevu. Web se čte hlavně po osobním doporučení (1:1), ne ze
studeného trafficu. Je to legitimizace („není to amatér"), ne lead-gen trychtýř.

- **Titulka = školení AI agentů.** H1: *„AI agenty už máte. Naučím vás
  s nimi pracovat."* Katalog kurzů je v `src/data/courses.ts`, otevřené
  termíny v `src/data/terms.ts`, citace účastníků v `src/data/testimonials.ts`.
  Ceny, termíny ani citace se nevymýšlejí: chybějící cena = „Cena na dotaz",
  prázdné termíny = „Nové termíny připravuji" + odběr, prázdné citace = blok
  se nevykreslí.
- **Diagnostická kompetence zůstává jádrem důvěryhodnosti.** Postavit systém
  umí spousta lidí. Vzácné je vědět, co postavit a co ne. Klíčová věta
  *„Neplatíte za AI. Platíte za to, že vím, kde ji použít a kde ne."* žije
  na titulce v `AssistantTeaser` a na podstránce v `AssistantIntro`.
- **Nabídka má hierarchii:**
  1. **Školení AI agentů**: hlavní nabídka, katalog 6 kurzů (`Courses`).
     Primárně **pro jednotlivce na otevřených termínech: kurzy na 1–3 h
     (průměr ~2 h), cca 1 000 Kč za osobu** (zadání 2026-12-08). Délky
     jednotlivých kurzů v `courses.ts` potvrdil Honza. **V copy jsou to
     „intenzivní kurzy", nikdy „krátké kurzy na 1–3 h"**: délka je jen
     údaj na kartě kurzu, ne argument (jinak to vyzní jako odfláknuté).
     Uzavřená skupina pro firmu je sekundární varianta s cenou na dotaz.
     (Dřívější 18 000 Kč / skupina už neplatí.)
  2. **Provozní diagnostika**: 40 000 Kč jednorázově, ~1 týden. Vstupní bod
     navazující cesty. Výstup je dokument (co automatizovat, co ne, co se
     rozbije dřív, než se dostane k AI). Cena je odečitatelná od
     implementace, pokud spolupráce pokračuje.
  3. **Implementace AI asistenta**: 50 000 Kč jednorázové nastavení +
     15 000 Kč měsíčně (provoz, rozvoj, podpora). Navazující krok po
     diagnostice. Bez skrytých poplatků, bez účtování za dotaz/uživatele.
  Když se ceny zmiňují, zmiňují se přesně takhle.
- **Metafora Jarvis je podřízená diagnostice, ne headline.** Popisuje, co se
  staví *poté*, co diagnostika potvrdí, že to dává smysl (`DayWith`,
  `JarvisDemo`), jen v bloku `#ai-asistent` a na `/ai-pro-firmy`.
- **Jednotná časová osa — používat všude konzistentně, nevymýšlet jiná
  čísla:** diagnostika ~1 týden → první funkční verze asistenta 2–4 týdny od
  podpisu → plný efekt (AI zná firmu) ~2 měsíce provozu.
- **USP: vaše data zůstávají vaše, žádný vendor lock-in.** Postaveno na
  otevřené platformě janAGI. Když klient zítra skončí spolupráci, systém běží
  dál — runbook a přístupy jsou jeho. Tvrzení v textu ano, ale ne jako
  pseudopřesná "statistika" (např. "0 Kč", "100 %") — buď ověřitelné číslo
  (roky, typy systémů, konkrétní projekt), nebo věta, nikdy obojí naráz.
- **Anti-buzzword tón** (viz sekce `NoBS` na homepage): žádná "transformace",
  "disrupce", "revoluce", "10× zrychlení", "AI-first", "synergie". Konkrétní
  hodiny, konkrétní ceny, konkrétní scénáře — i to, kdy to nedává smysl.
- **Manifest "Systém, ne kouzlo"** (sekce `MagicVsOps`): AI navrhuje, člověk
  schvaluje. Žádná citlivá akce (email klientovi, faktura, smlouva) neodchází
  bez lidského schválení.
- **Modelová čísla nejsou reference.** `Cases` obsahuje modelové scénáře
  (problem/solution/metrics popsané jako "modelová", ne měřená), bez citací
  přisuzovaných vymyšlené osobě ("— majitel firmy" apod.).
- **Primární CTA titulky je „Vybrat kurz"** (Nav, Hero → `#skoleni`),
  StickyCTA „Vybrat termín" → `#terminy`. Sekundární „Školení pro celý tým"
  vede na kontakt. V bloku `#ai-asistent` a na `/ai-pro-firmy` je CTA
  „Objednat diagnostiku". Kontakt je **jeden formulář** se selectem „Mám
  zájem o" (`INTERESTS` v `src/data/site.ts`). Text submit tlačítka se řídí
  vybraným zájmem. Tlačítka formulář předvyplňují odkazem
  `?zajem=<id>&kurz=<id>#kontakt` (helper `contactHref`). Telefon/e-mail
  v kontaktní kartě jsou sekundární kanál, ne samostatná CTA. Nezavádět
  jinou formulaci CTA bez zadání.
- **Profesní historie je faktický základ diagnostické důvěryhodnosti**,
  použitá v `About.astro` (sekce Lektor: organizace, role, školím od 2001),
  `FAQ.astro` (vendor lock-in u SZIF). Kanonický zdroj je Honzův
  LinkedIn/CV: 2022–dnes nezávislý konzultant; 2018–2022 E.ON (Business
  Architect, shared platforms); 2014–2018 RWE IT Czech (Manager, Cross
  Applications); 2013–2014 RWE IS Czech (IT Team Lead); 2011–2013 T-Systems
  (PM, portál BusinessInfo.cz); 2010–2011 SZIF (ředitel IT, řešil vendor
  lock platební agentury); 2008–2010 Ministerstvo zemědělství (vedoucí
  projektové kanceláře, eAGRI); 2006–2008 Aegon (course facilitator);
  2005–2006 Komerční banka (business analyst); 2001–2005 Česká spořitelna
  (lektor IT/bankovní aplikace). Certifikace: TOGAF 9.1 Foundation, ITIL
  2011 Foundation, ICAgile/Scrum, business analýza. Používat jako kontext
  pro diagnostickou schopnost ("viděl jsem tenhle vzorec v energetice i na
  ministerstvu"), ne jako výčet zaměstnavatelů — rozdíl mezi zkušeností a
  chlubením, viz Pravidla pro copy v zadáních.

## Tvrdá pravidla (neporušitelná)

1. **Statický render je nepřekročitelný požadavek.** `npm run build` musí
   vyprodukovat `dist/index.html`, kde je veškerý textový obsah (nadpisy,
   ceník, popisky) přímo v HTML — ne za JS. Ověřuje se gripem, viz níž.
2. **Žádný framework runtime na produkci.** Interaktivní sekce (Courses filtr,
   Terms odběr, JarvisDemo, DayWith timeline, Services/Cases taby, Calculator,
   FitCheck kvíz, StickyCTA, Contact formulář) jsou vanilla JS v `<script>` tagu uvnitř příslušné
   `.astro` komponenty. FAQ je čisté `<details>`, bez JS vůbec.
3. **Barvy a fonty jen z tokenů** v `src/styles/global.css` /
   `docs/DESIGN_SYSTEM.md`. Chybí-li token — zeptej se, nevymýšlej.
4. **Obsahové změny jdou přes schválený plán, ne rozhodnutí za Honzu.**
   Původní migrace byla 1:1 podle `docs/MIGRATION_INVENTORY.md` (historický
   záznam, dokončeno ve Fázi 6 — dnes už neplatí jako živé pravidlo). Od
   repozicování na diagnostiku (viz sekce Pozicování výše) se obsah i
   struktura sekcí smí měnit, ale vždy jen na základě explicitního zadání od
   Honzy a schváleného plánu (research → plán → schválení → implementace po
   sekcích/commitech). Nevymýšlet nový copy ani sekce iniciativně bez zadání.
   `WhereItBreaks.astro` ("Kde se to obvykle láme", kolo 2) je zapojená do
   `index.astro` s obecnými vzorci ze zadání (ne s vymyšlenými případovkami) —
   konkrétní anonymizovaný příklad čeká na dodání od Honzy, viz `TODO` v
   komponentě. Fabrikovaný obsah (vymyšlené případovky, citace) nesmí jít na
   produkci, viz i `Cases.astro`, odkud byly z téhož důvodu odstraněny
   vymyšlené citace klientů.
5. **Jazyk webu je čeština:** `<html lang="cs">`, veškerý copy česky.
6. **Kontaktní formulář** posílá `POST` na `https://n8n.janagi.org/webhook/contact`
   (FormData) přímo z prohlížeče, bez server endpointu a bez skrytého klíče.
   Pole `site_id`, `name`, `email`, `message`, `website` (honeypot) zůstávají.
   Nová pole (`company`, `phone`, `interest`, `course`, `people`) jdou navíc
   a zároveň se vypisují do `message`. Odběr „Hlídat termíny" (`Terms.astro`)
   používá stejný webhook s `interest=hlidat-terminy`.
7. **JarvisDemo je simulace**, ne reálné API volání. Vzorové dotazy mají
   předpřipravené odpovědi, vlastní dotaz dostane statickou fallback odpověď.
   (Historicky se zkoušelo `window.claude.complete()` — Claude Artifacts API,
   mimo sandbox vždy selhalo. V migraci odstraněno, nenavracet.)

## Architektura složek

```
src/
├── pages/
│   ├── index.astro            # titulka: hero → kurzy → termíny → lektor → FAQ → teaser pro firmy → kontakt
│   ├── ai-pro-firmy.astro     # celý obsah o diagnostice a AI asistentovi (dřívější titulka) + PageToc
│   └── jak-skolim.astro       # průběh kurzů, námitky, pro sebe vs. pro tým, FAQ (odkaz z katalogu na titulce)
├── layouts/
│   └── Layout.astro           # <html lang="cs">, head, OG/Twitter, JSON-LD (@graph), dark-mode init
├── data/
│   ├── site.ts                # kontakty, odkazy, INTERESTS, contactHref(), webhook URL
│   ├── courses.ts             # katalog kurzů (price: null = „Cena na dotaz")
│   ├── terms.ts               # otevřené termíny (prázdné = „Nové termíny připravuji")
│   ├── testimonials.ts        # citace účastníků (prázdné = blok skrytý)
│   └── schema.ts              # schema.org Person / Course / Service
├── components/
│   ├── Nav.astro               # prop home; + <script> scroll/mobile menu/theme toggle
│   ├── Hero.astro              # školení: H1 (serif akcent) + portrét s překrývající kartou „Co se naučíte"
│   ├── ToolStrip.astro         # „Na kurzech pracujeme s": nástroje z obsahu kurzů, statický řádek
│   ├── Courses.astro           # #skoleni, katalog + <script> filtr (aria-pressed)
│   ├── Terms.astro             # #terminy + <script> odběr „Hlídat termíny"
│   ├── AssistantTeaser.astro   # #ai-asistent na titulce: kompaktní karta s cenami + odkaz na /ai-pro-firmy
│   ├── AssistantIntro.astro    # hlavička /ai-pro-firmy (variant page = h1); klíčová věta
│   ├── Process.astro           # 3 kroky podél jednotné časové osy
│   ├── Services.astro          # + <script> taby; Diagnostika → Implementace
│   ├── Pricing.astro
│   ├── AssistantDemo.astro     # obal pro JarvisDemo
│   ├── JarvisDemo.astro        # + <script> simulace chatu (dřív v Hero)
│   ├── MagicVsOps.astro
│   ├── About.astro             # #lektor: kulatý výřez portrétu + citát, praxe, projekty; citace z testimonials.ts
│   ├── FAQ.astro               # čisté <details>, skupiny training/implementation (prop groups)
│   ├── Contact.astro           # jeden formulář + <script> validace, předvyplnění, fetch na n8n
│   ├── Footer.astro            # prop home
│   ├── StickyCTA.astro         # props label/href + <script> scroll listener
│   ├── Icon.astro              # inline SVG ikony (check, arrow, external, …)
│   ├── PageToc.astro           # rychlá navigace po kotvách (na /ai-pro-firmy)
│   │   # jen na /jak-skolim:
│   ├── TrainingProcess.astro, Objections.astro, TrainingPaths.astro
│   │   # jen na /ai-pro-firmy:
│   ├── NoBS.astro, CTAStrip.astro, DayWith.astro, Cases.astro,
│   ├── Calculator.astro, FitCheck.astro (id="rychly-test"),
│   ├── WhereItBreaks.astro, ForWhom.astro (id="pro-koho"), Editorial.astro
└── styles/
    └── global.css               # @theme tokeny + base styly; sekce „V2" = přestavba na školení
```

`src/web/` obsahuje **referenční export starého SPA designu** (od Claude) —
zdroj pravdy pro 1:1 obsah a vzhled při migraci, není součástí buildu.

Starý produkční SPA kód (kořenové `app.jsx`, `components/*.jsx`, `styles.css`,
`index.html`, `tweaks-panel.jsx`) byl po zelené verifikaci (Fáze 6) odstraněn —
nový Astro web je jediný zdroj pravdy.

## Vývoj

```
npm install
npm run dev       # dev server
npm run build     # produkční build → dist/
npm run preview   # lokální náhled produkčního buildu
```

## Verifikace (nepřeskočitelná, viz Fáze 6 migračního tasku)

```bash
npm run build
grep -i "15 000" dist/index.html && echo "OK: cena implementace v HTML"
grep -i "40 000" dist/index.html && echo "OK: cena diagnostiky v HTML"
grep -i "Neplatíte za AI" dist/index.html && echo "OK: klíčová věta v HTML"
grep -i "<h1" dist/index.html && echo "OK: h1 v HTML"
grep -i "AI agenty už máte" dist/index.html && echo "OK: H1 školení v HTML"
grep -i "AI agenti v praxi" dist/index.html && echo "OK: katalog kurzů v HTML"
grep -i "application/ld+json" dist/index.html && echo "OK: JSON-LD"
grep -i "40 000" dist/ai-pro-firmy/index.html && echo "OK: podstránka postavená"
grep -ci "zdarma" dist/index.html   # musí být ≤ 1 v celém webu
```

Otevři `dist/index.html` a potvrď reálný text v raw HTML — ne `<div id="root">`,
ne jen scripty. Bez zeleného gripu není změna hotová.

## Nasazení

Coolify na Hetzneru, stejný vzor jako sesterský projekt BeHeMi-web. Web už má
v Coolify existující resource (doména + SSL) z dob starého SPA — **nezakládej
nový kontejner**, jen uprav build nastavení stávajícího resource a spusť
redeploy. Nová doména/certifikát by se řešily zbytečně znovu.

V Coolify UI u resource hezina.cz nastav/zkontroluj:

- **Build Pack:** Nixpacks
- **Is it a static site?** = **ON**
- **Is it a SPA?** = **OFF** (i když je to jedna stránka, tenhle přepínač
  řídí SPA-style fallback routing na `index.html` — u nás ho nechceme)
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Publish Directory:** `/dist` (s lomítkem)
- **Static Image:** `nginx:alpine` (default Coolify nginx config —
  `try_files $uri $uri.html $uri/index.html …`, sedí na Astro output)
- **Pre-deployment commands:** prázdné
- Port 3000 je po zapnutí static togglu irelevantní

Po uložení nastavení klikni **Redeploy**. Coolify strhne aktuální `main`,
spustí `npm install && npm run build` a nasadí obsah `dist/` přes nginx.

**Pokud static toggle není zapnutý** (např. starý resource byl nastavený jako
Node server), Coolify by zkoušel spustit `npm start`, který v tomhle projektu
neexistuje → restart smyčka. Zapnutí static togglu je proto nutná podmínka,
ne volitelná optimalizace.
