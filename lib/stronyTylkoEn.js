// Strony tylko po angielsku (18.11.2026, partia 2, p2-audyt-przyklad; od 24.12.2026 także usługi i porównania).
// Czysty ESM bez importów: czytają go i18n/routing.js, lib/sitemapEntries.js, app/llms.txt/route.js,
// components/Header.jsx i trasa app/[locale]/narzedzia/[slug]/page.js.
//
// Po co osobny rejestr, a nie lib/stronyEn.js: wpis w STRONY_EN oznacza „strona PL ma wersję EN”
// (hreflang pl/en, adres PL w sitemapie, przełącznik języka, llms.txt, middleware). Tu strona PL
// NIE istnieje: adres PL tej ścieżki = 404 (trasa [slug] ma dynamicParams = false i nie generuje
// parametru locale 'pl'), w sitemapie jest tylko adres EN, canonical wskazuje sam adres EN,
// hreflang: en + x-default (bez pl), a przełącznik PL z tej strony prowadzi do huba /narzedzia.
//
// Klucz = ścieżka wewnętrzna jak w i18n/routing.js (klucz routingu); en = ścieżka bez prefiksu /en.
// Powód EN-only: w danych fraz (seo/frazy-pl.csv) nie ma polskiego odpowiednika „przykładowy audyt SEO”
// z wolumenem, a /audyt-seo i /narzedzia/audyt-seo pokrywają polskie frazy audytowe.

export const TYLKO_EN = {
  '/narzedzia/seo-audit-example': {
    en: '/tools/seo-audit-example',
    opublikowana: true,
    segment: 'narzedzia-szablony',
    tytul: 'SEO audit example: a real 95/100 report, rule by rule',
    opis: 'SEO audit example: a real report from our free audit of ai-seo-company.pl. Score 95/100, 25 pages, 49 rules, 3 warnings, fixes and the SEO audit format.',
    zamiennikPl: '/narzedzia',
  },
  // 24.12.2026 (rozszerzenia airSlate, partie 1-3). Strony spoza /narzedzia mają własny plik trasy
  // (app/[locale]/<klucz>/page.js) albo trafiają w /porownania/[slug]; dane w lib/tylkoEn/.
  // zamiennikPl = dokąd prowadzi przełącznik PL (strona PL nie istnieje).
  '/ai-visibility-tracking': {
    en: '/ai-visibility-tracking',
    opublikowana: true,
    segment: 'strony-en',
    tytul: 'AI Visibility Tracking: Weekly ChatGPT & Google AI Data',
    opis: 'AI visibility tracking service: 30 agreed questions each Monday in 4 AI sources, with full answers and cited sites. From €115 net a month.',
    zamiennikPl: '/pozycjonowanie-w-ai',
  },
  '/b2b-seo-agency': {
    en: '/b2b-seo-agency',
    opublikowana: true,
    segment: 'strony-en',
    tytul: 'B2B SEO Agency: Real Search Console Data From 3 Clients',
    opis: 'B2B SEO agency for manufacturers, contractors and consultancies. Search Console data from three clients, scope, prices from €450 net, monthly contract.',
    zamiennikPl: '/pozycjonowanie-stron-internetowych',
  },
  '/seo-agency-poland': {
    en: '/seo-agency-poland',
    opublikowana: true,
    segment: 'strony-en',
    tytul: 'SEO Agency in Poland: Polish SEO for Foreign Companies',
    opis: 'SEO agency in Warsaw for companies entering Poland: Polish keyword research, content, links and Google Maps. English contact, prices from €450 net a month.',
    zamiennikPl: '/pozycjonowanie-stron-internetowych',
  },
  '/porownania/ai-seo-tools': {
    en: '/comparisons/ai-seo-tools',
    opublikowana: true,
    segment: 'porownania',
    tytul: 'Best AI SEO Tools in 2026: Prices, Prompts and Engines',
    opis: 'AI SEO tools compared on official data: entry price, number of prompts, AI engines tracked and refresh rate. With a rule for choosing and a free option.',
    zamiennikPl: '/porownania',
  },
  '/porownania/screaming-frog-vs-sitebulb': {
    en: '/comparisons/screaming-frog-vs-sitebulb',
    opublikowana: true,
    segment: 'porownania',
    tytul: 'Screaming Frog vs Sitebulb: Price, Limits, JavaScript',
    opis: 'Screaming Frog vs Sitebulb: licence cost, crawl limits, JavaScript rendering, reports and integrations from official pages. Which crawler fits your team.',
    zamiennikPl: '/porownania',
  },
  '/porownania/surfer-seo-vs-neuronwriter': {
    en: '/comparisons/surfer-seo-vs-neuronwriter',
    opublikowana: true,
    segment: 'porownania',
    tytul: 'Surfer SEO vs NeuronWriter: Plans, Limits, Languages',
    opis: 'Surfer SEO vs NeuronWriter: plan prices, content limits, language support and AI features from official pages. When the cheaper content editor is enough.',
    zamiennikPl: '/porownania',
  },
  '/porownania/se-ranking-vs-semrush': {
    en: '/comparisons/se-ranking-vs-semrush',
    opublikowana: true,
    segment: 'porownania',
    tytul: 'SE Ranking vs Semrush: Is It a Real Semrush Alternative?',
    opis: 'SE Ranking vs Semrush: plan prices, tracked keywords, audit limits, backlink data and AI search features from official pages, plus other alternatives.',
    zamiennikPl: '/porownania',
  },
};

const bezKotwicy = (s) => {
  if (typeof s !== 'string') return '';
  const t = s.split('#')[0].split('?')[0];
  return t.length > 1 ? t.replace(/\/+$/, '') : t;
};

/** Wpis strony tylko-EN (klucz routingu) albo null. */
export function wpisTylkoEn(sciezka) {
  return TYLKO_EN[bezKotwicy(sciezka)] ?? null;
}

/** Czy ścieżka to strona tylko po angielsku (opublikowana albo nie). */
export function tylkoEn(sciezka) {
  return Boolean(wpisTylkoEn(sciezka));
}

/** Czy strona tylko-EN jest publiczna (bramka: flaga opublikowana). */
export function opublikowanaTylkoEn(sciezka) {
  return Boolean(wpisTylkoEn(sciezka)?.opublikowana);
}

/** Slugi opublikowanych stron tylko-EN bezpośrednio pod prefiksem ('/porownania/' -> ['ai-seo-tools', …]). */
export function slugiTylkoEn(prefiks) {
  return opublikowaneTylkoEn().filter((k) => k.startsWith(prefiks)).map((k) => k.slice(prefiks.length));
}

/** Cel przełącznika PL na stronie tylko-EN (domyślnie strona główna). */
export function zamiennikPl(sciezka) {
  return wpisTylkoEn(sciezka)?.zamiennikPl ?? '/';
}

/** Klucze opublikowanych stron tylko-EN. */
export function opublikowaneTylkoEn() {
  return Object.keys(TYLKO_EN).filter((k) => TYLKO_EN[k].opublikowana);
}
