// /en/seo-agency-poland (EN only, 24.12.2026). Fakty rynkowe i Google: .audyt/fakty/rynki.json.
// Adres i godziny: lib/firma.js, lib/godziny.js. Proces jak na /de/seo-agentur-polen (lib/de/seoAgenturPolen.js).
import { BIURO, adresLinia } from '../firma.js';
import { GODZINY_TEKST } from '../godziny.js';
import { CENY } from '../narzedziaLiczby.js';

const std = CENY.seoStandard.eur;
const prem = CENY.seoPremium.eur;
const boost = CENY.boosterPack.eur;
const adres = adresLinia(BIURO, 'en');

const STATCOUNTER = 'https://gs.statcounter.com/search-engine-market-share';
const SC_ALL = `${STATCOUNTER}/all/poland`;
const SC_DESKTOP = `${STATCOUNTER}/desktop/poland`;
const SC_MOBILE = `${STATCOUNTER}/mobile/poland`;
const EU_POP = 'https://ec.europa.eu/eurostat/databrowser/view/demo_gind/default/table';
const EU_NET = 'https://ec.europa.eu/eurostat/databrowser/view/isoc_ci_ifp_iu/default/table';
const EU_SHOP = 'https://ec.europa.eu/eurostat/databrowser/view/isoc_ec_ib20/default/table';
const G_MULTI = 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites';
const G_HREFLANG = 'https://developers.google.com/search/docs/specialty/international/localized-versions';

export const SEO_AGENCY_POLAND = {
  sciezka: '/seo-agency-poland',
  okruszek: 'SEO agency in Poland',
  rodzic: { href: '/pozycjonowanie-stron-internetowych', pl: 'Pozycjonowanie stron', en: 'SEO services' },
  tag: 'SEO in Poland',
  title: 'SEO Agency in Poland: Polish SEO for Foreign Companies',
  description: 'SEO agency in Warsaw for companies entering Poland: Polish keyword research, content, links and Google Maps. English contact, prices from €450 net a month.',
  h1: 'SEO agency in Poland: Polish SEO for foreign companies, run from Warsaw',
  ujawnienie: 'This page describes our own service. Market figures come from Statcounter, Eurostat and Google documentation.',
  zrodlaDanych: 'Data: Statcounter (November 2026), Eurostat and Google Search Central. Checked December 24, 2026.',
  answer: `AI SEO COMPANY is an <strong>SEO agency in Poland</strong>, based in Warsaw. We run Polish SEO for foreign companies: keyword research in Polish, pages, links and technical setup. Google had 89.04% of search in Poland in November 2026. Plans start at <strong>€${std} net a month</strong>, and we answer in English and Polish.`,
  opis: 'SEO agency in Warsaw for companies entering Poland: Polish keyword research, content, links and Google Maps. English contact, prices from €450 net a month.',
  published: '2026-12-24',
  updated: '2026-12-24',
  usluga: {
    nazwa: 'SEO in Poland for foreign companies',
    typ: 'Search engine optimization',
    opis: 'Polish keyword research, content, technical SEO, language versions, links and Google Business Profile for companies targeting Poland.',
    obszar: ['Poland'],
    cenaOd: { nazwa: 'SEO Standard', waluta: 'EUR', kwota: std },
  },
  sections: [
    {
      id: 'polish-search-market',
      etykieta: 'Market data',
      h2: 'SEO in Poland: the search market in numbers',
      html: '<p>Google is the main search engine in Poland, and Bing has a visible share on desktop computers.</p>',
      tabela: {
        id: 'table-poland-market',
        caption: 'Search and internet use in Poland',
        columns: [
          { key: 'metric', label: 'Metric' },
          { key: 'value', label: 'Value' },
          { key: 'source', label: 'Source and period' },
        ],
        rows: [
          { id: 'all', metric: 'Search share, all platforms', value: 'Google 89.04%, Bing 7.85%, Yandex 1.4%', source: 'Statcounter, November 2026' },
          { id: 'desktop', metric: 'Search share, desktop', value: 'Google 81.25%, Bing 15.12%', source: 'Statcounter, November 2026' },
          { id: 'mobile', metric: 'Search share, mobile', value: 'Google 96.07%, Yandex 1.61%, Bing 1.28%', source: 'Statcounter, November 2026' },
          { id: 'population', metric: 'Population', value: '36,332,765', source: 'Eurostat, January 1, 2026' },
          { id: 'internet', metric: 'Individuals who used the internet in the last 3 months', value: '91.39%', source: 'Eurostat survey, 2026' },
          { id: 'shoppers', metric: 'Individuals who bought online in the previous 12 months', value: '72.88%', source: 'Eurostat survey, 2026' },
        ],
      },
      htmlPo: '<p>These figures describe the whole market. They do not show demand for your product. We check that with Polish keyword research.</p>',
    },
    {
      id: 'translated-keywords',
      etykieta: 'Localisation',
      h2: 'Why translated keywords fail in Polish SEO',
      html: [
        '<p>Polish nouns change their endings with case and number. Take the word for windows:</p>',
        '<ul>',
        '<li><strong>okna</strong>: the basic plural, as in "okna drewniane" (wooden windows).</li>',
        '<li><strong>okien</strong>: the form in "producent okien" (window manufacturer).</li>',
        '<li><strong>oknami</strong>: the form in "dom z dużymi oknami" (a house with large windows).</li>',
        '</ul>',
        '<p>A dictionary translation gives you one form and often not the phrase people type. Word order and choice of synonym also differ. We research Polish phrases separately and write each page around what the searcher wants to do.</p>',
      ].join(''),
    },
    {
      id: 'domain-and-url',
      etykieta: 'Site structure',
      h2: 'Domain, subfolder and hreflang for Poland',
      html: '<p>Google recommends a separate URL for each language version. Do not switch the language only with cookies or browser settings.</p>',
      tabela: {
        id: 'table-poland-url-options',
        caption: 'Domain options, based on Google Search Central',
        columns: [
          { key: 'option', label: 'Option' },
          { key: 'plus', label: 'Advantage' },
          { key: 'minus', label: 'Drawback' },
        ],
        rows: [
          { id: 'cctld', option: 'Separate .pl domain', plus: 'A strong signal that the site targets Poland', minus: 'Cost, more infrastructure, targets one country only' },
          { id: 'subfolder', option: 'Subfolder on your main domain, for example example.com/pl/', plus: 'Easy to set up and low maintenance', minus: 'Users may not see the country from the URL; one server location; sites are harder to separate' },
        ],
        przypis: 'Source: Google Search Central, managing multi-regional and multilingual sites.',
      },
      htmlPo: [
        '<p>With <a href="' + G_HREFLANG + '">hreflang</a>, follow these rules from Google:</p>',
        '<ul>',
        '<li>Each version lists itself and all other versions.</li>',
        '<li>If two pages do not point to each other, Google ignores the tags.</li>',
        '<li>Use a language code such as <code>pl</code>, optionally with a region, such as <code>pl-PL</code>. A country code alone is not valid.</li>',
        '</ul>',
        '<p>Google also advises against automatic redirects based on the visitor’s presumed language. Let people choose.</p>',
      ].join(''),
    },
    {
      id: 'what-we-do',
      etykieta: 'Process',
      h2: 'What we do, step by step',
      html: [
        '<ol>',
        '<li><strong>Audit.</strong> We check your site or planned structure: indexing, language versions, speed and Core Web Vitals.</li>',
        '<li><strong>Polish keywords.</strong> We research the phrases Polish customers use and assign them to pages.</li>',
        '<li><strong>Content in Polish.</strong> We write pages for Polish questions instead of translating your texts word for word.</li>',
        '<li><strong>Technical setup.</strong> We set up hreflang, canonical tags and URL structure, and remove indexing barriers.</li>',
        '<li><strong>Links and Google Business Profile.</strong> We earn editorial links. Where you have a location or local customers, we manage the profile.</li>',
        '<li><strong>Reporting.</strong> You see positions, clicks and enquiries in the <a href="/en/client-portal">client portal</a> and get a monthly report.</li>',
        '</ol>',
        '<p>The <a href="/en/seo-services">SEO services page</a> describes the work in more detail.</p>',
      ].join(''),
    },
    {
      id: 'contact-and-language',
      etykieta: 'Communication',
      h2: 'Contact, language and office',
      html: [
        '<p>We answer in English and Polish. The client portal interface is available in both languages.</p>',
        '<ul>',
        `<li><strong>Office:</strong> ${adres}, Poland.</li>`,
        `<li><strong>Hours:</strong> ${GODZINY_TEKST.en} (Warsaw time).</li>`,
        '<li><strong>Company:</strong> more on the <a href="/en/about-us">about us page</a>.</li>',
        '</ul>',
      ].join(''),
    },
    {
      id: 'prices',
      etykieta: 'Rates',
      h2: 'Prices for SEO in Poland',
      html: '<p>Prices are net, plus VAT where applicable (Polish VAT is 23%; reverse charge applies to EU B2B).</p>',
      tabela: {
        id: 'table-poland-prices',
        caption: 'Our prices, checked December 24, 2026',
        columns: [
          { key: 'service', label: 'Service' },
          { key: 'price', label: 'Net price' },
          { key: 'scope', label: 'Scope and term' },
        ],
        rows: [
          { id: 'standard', service: 'SEO Standard', price: `from €${std} a month`, scope: 'Up to 20 keywords, 2 content pieces and 2 links a month, Google Business Profile; monthly contract' },
          { id: 'premium', service: 'SEO Premium', price: `€${prem} a month`, scope: 'Up to 50 keywords, 4 content pieces and 4 links a month, weekly AI visibility tracking; monthly contract' },
          { id: 'booster', service: 'Booster Pack', price: `€${boost} a month`, scope: `New website plus SEO; minimum ${CENY.boosterPack.umowaMiesiecy} months` },
          { id: 'audit', service: 'One-off SEO audit', price: `from €${CENY.audytSeo.eur}`, scope: 'Audit ordered on its own' },
        ],
      },
      htmlPo: '<p>Full scope: <a href="/en/seo-pricing">SEO pricing</a>. To check a current site first, see the <a href="/en/seo-audit">SEO audit</a> or the <a href="/en/tools/free-seo-audit">free audit tool</a>.</p>',
    },
    {
      id: 'when-not-needed',
      etykieta: 'Limits',
      h2: 'When you do not need a Polish agency',
      html: [
        '<ul>',
        '<li>Your team already has a Polish-speaking SEO and writer with time for the work.</li>',
        '<li>You cannot yet serve Polish customers, for example with delivery or support.</li>',
        '<li>You sell only through a marketplace and have no site of your own to improve.</li>',
        '<li>You need paid ads only. This service is about organic search.</li>',
        '<li>You want to test demand first. Then check your existing data in Search Console by country.</li>',
        '</ul>',
      ].join(''),
    },
  ],
  faqTytul: 'Questions about SEO in Poland',
  faq: [
    { question: 'Do I need an SEO agency in Poland to rank there?', answer: 'No. A team with Polish language skills and SEO experience can do it in-house. An agency helps when you lack either of the two or lack time.' },
    { question: 'Can we translate our English or German pages into Polish?', answer: 'You can start from them, but check the phrases first. Polish searchers may use other words and forms. Pages should answer Polish search intent and be checked by someone who knows the language.' },
    { question: 'Do we need a .pl domain?', answer: 'Not always. A .pl domain is a strong country signal. A subfolder such as /pl/ on your current domain is easier to maintain. We compare both for your site in the audit.' },
    { question: 'How much does Polish SEO cost?', answer: `SEO Standard starts at €${std} net a month and SEO Premium costs €${prem} net a month. A one-off SEO audit starts at €${CENY.audytSeo.eur} net. See <a href="/en/seo-pricing">SEO pricing</a>.` },
    { question: 'Which language do we use with you?', answer: 'English or Polish. The client portal is available in both.' },
    { question: 'Do you guarantee positions in Google Poland?', answer: 'No. We commit to the work listed in the offer and report what Search Console shows.' },
  ],
  sources: [
    { url: SC_ALL, nazwa: 'Statcounter: search engine market share in Poland, all platforms, November 2026', data: '2026-12-24' },
    { url: SC_DESKTOP, nazwa: 'Statcounter: search engine market share in Poland, desktop, November 2026', data: '2026-12-24' },
    { url: SC_MOBILE, nazwa: 'Statcounter: search engine market share in Poland, mobile, November 2026', data: '2026-12-24' },
    { url: EU_POP, nazwa: 'Eurostat: population of Poland (demo_gind)', data: '2026-12-24' },
    { url: EU_NET, nazwa: 'Eurostat: internet use by individuals in Poland (isoc_ci_ifp_iu)', data: '2026-12-24' },
    { url: EU_SHOP, nazwa: 'Eurostat: online purchases by individuals in Poland (isoc_ec_ib20)', data: '2026-12-24' },
    { url: G_MULTI, nazwa: 'Google Search Central: managing multi-regional and multilingual sites', data: '2026-12-24' },
    { url: G_HREFLANG, nazwa: 'Google Search Central: localized versions of your pages (hreflang)', data: '2026-12-24' },
  ],
  dataCta: 'seo_poland',
  cta: {
    tekst: 'Ask about SEO in Poland',
    plan: 'standard',
    linki: [
      { tekst: 'SEO pricing', href: '/cennik-pozycjonowania' },
      { tekst: 'SEO audit', href: '/audyt-seo' },
    ],
  },
};
