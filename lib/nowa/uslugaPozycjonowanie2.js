// Strona /pozycjonowanie-stron-internetowych, część 2: scenariusze, strategie, tekst usługi (tylko PL), powiązane.
// Teksty słowo w słowo z PozycjonowanieClient.jsx, app/[locale]/.../page.js, SubpagePortfolio.jsx i PowiazaneUslugi.jsx.
import { zPodpisem } from './uslugaPozycjonowanie';
import { hrefWJezyku } from '../linkiEn';
import { hrefJesliOpublikowana } from '../publikacja';

const wybierz = (lang, pl, en) => (lang === 'pl' ? pl : en);

/* ---------- Scenariusze ---------- */
export function scenariusze(lang) {
  const t = (pl, en) => wybierz(lang, pl, en);
  return {
    nad: t('Scenariusze modelu', 'Model scenarios'),
    tytul: t('Scenariusze Wzrostu i Wyniki', 'Growth Scenarios and Results'),
    // Środkowa część to zdanie, które ma być widać od razu: ilustracja metody, nie wyniki klientów.
    wstep: t(
      ['Przykładowe scenariusze skalowania widoczności i konwersji w modelu AI SEO - ', 'ilustracja metody, nie wyniki konkretnych klientów', '. Liczby na kartach to założenia modelu, nie pomiary; rzeczywiste wyniki z datami pomiaru pokazujemy w portfolio'],
      ['Illustrative scenarios of visibility and conversion scaling in the AI Optimization model - ', 'how the method works, not results of specific clients', '. Figures on the cards are model assumptions, not measurements; real results with measurement dates are in our portfolio'],
    ),
    wiecej: { href: t('/#portfolio', '/en#portfolio'), tekst: t('Zobacz pełne portfolio wyników', 'View full portfolio of results') },
    pozycje: [
      {
        pole: 'pomarancz', rys: 'lejek',
        tag: t('Skalowanie sprzedaży', 'Sales scaling'),
        tytul: t('Model Skalowania Leadów i Zapytań', 'Lead and Inquiry Scaling Model'),
        opis: t(
          'Strategiczna architektura informacji dla branż inżynieryjnych i usługowych. Model budowania autorytetu domeny od podstaw.',
          'As a search optimization agency for B2B companies with a client portal, we build strategic information architecture for engineering and service companies through our seo optimization service and search engine marketing work. A model for building domain authority from scratch.',
        ),
        miary: [
          [t('Leady', 'Leads'), t('Co mierzymy: zapytania z ruchu organicznego', 'What we track: enquiries from organic traffic')],
          [t('Ruch', 'Traffic'), t('Co mierzymy: kliknięcia w zapytaniach komercyjnych', 'What we track: clicks on commercial queries')],
        ],
      },
      {
        pole: 'brzoskwinia', rys: 'mapa',
        tag: t('Model local B2C', 'Local B2C model'),
        tytul: t('Wizytówki i strony lokalne dla sieci oddziałów', 'Business Profiles and Local Pages for Branch Networks'),
        opis: t(
          'Model dla firm z kilkoma oddziałami: osobna strona tylko dla lokalizacji z unikalną treścią (zespół, realizacje, dojazd, lokalne FAQ) i zweryfikowana wizytówka każdego oddziału. Nie tworzymy stron miejskich z podmienioną nazwą miasta.',
          'A model for companies with several branches: a separate page only for locations with unique content (team, projects, directions, local FAQ) and a verified profile for each branch. We do not create city pages with only the city name swapped.',
        ),
        miary: [
          [t('Wizytówka', 'Profile'), t('Zweryfikowana dla każdego oddziału', 'Verified for every branch')],
          [t('Treść', 'Content'), t('Unikalna dla każdej lokalizacji', 'Unique to every location')],
        ],
      },
      {
        pole: 'czarne', rys: 'lupa',
        tag: t('Model SaaS tech', 'SaaS tech model'),
        tytul: t('Optymalizacja Pod Zapytania BOFU', 'BOFU Query Optimization'),
        opis: t(
          'Pozycjonowanie trudnych fraz kluczowych o najwyższej intencji zakupowej na rynku globalnym, napędzające wzrost stałych przychodów subskrypcyjnych.',
          'Positioning highly competitive keywords with the highest purchase intent globally, driving steady MRR growth.',
        ),
        miary: [
          ['BOFU', t('Zapytania o najwyższej intencji zakupowej', 'Queries with the highest purchase intent')],
          [t('Przychód', 'Revenue'), t('Co mierzymy: subskrypcje z fraz BOFU', 'What we track: subscriptions from BOFU queries')],
        ],
      },
      {
        pole: 'pomarancz', rys: 'lancuch',
        tag: t('Model premium', 'Premium model'),
        tytul: t('Budowanie Autorytetu i Digital PR', 'Authority Building & Digital PR'),
        opis: t(
          'Strategia pozyskiwania wartościowych odnośników editorialnych i budowania autorytetu domeny w segmentach marek premium.',
          'Strategy for acquiring valuable editorial links and building domain authority in premium brand segments.',
        ),
        miary: [
          [t('Linki', 'Links'), t('Linki redakcyjne; płatne publikacje oznaczone rel="sponsored"', 'Editorial links; any paid placement marked rel="sponsored"')],
          [t('Widoczność', 'Visibility'), t('Mierzona w Search Console', 'Measured in Search Console')],
        ],
      },
    ],
  };
}

/* ---------- Strategie ---------- */
// Linki w akapitach to HTML: na EN adresy tłumaczy hrefWJezyku.
export function strategie(lang) {
  const t = (pl, en) => wybierz(lang, pl, en);
  const a = (sciezka, tekst) => `<a href="${hrefWJezyku(sciezka, lang) ?? sciezka}">${tekst}</a>`;
  return {
    nad: t('Co robimy', 'What we do'),
    tytul: t('Zaawansowane Strategie Marketingu w Wyszukiwarkach', 'Advanced Search Engine Optimization Marketing Strategies'),
    wstep: t('Sprawdzone metody optymalizacji i marketingu treści dla firm B2B.', 'Proven search optimization services tailored for B2B growth.'),
    guzik: t(zPodpisem('Wyceń projekt', 'Odpowiedź w\u00a024\u00a0h, 7\u00a0dni w\u00a0tygodniu'), zPodpisem('Get Proposal', 'Reply within 24\u00a0h, 7\u00a0days a\u00a0week')),
    rozdzialy: [
      {
        tytul: t('Marketing Cyfrowy i Strategia Treści', 'SEO for Agencies: Digital Search Marketing & Content Strategy'),
        html: t(
          'Pracujemy z firmami, których klienci szukają długo, zanim w ogóle się odezwą - dlatego każdą współpracę zaczynamy od pytania, które zapytania realnie ich przyprowadzają. Treść planujemy pod konkretny etap tej ścieżki, a nie „bo trzeba publikować”: każdy tekst ma zadanie i sprawdzamy, czy je wykonuje. SEO, analitykę i marketing prowadzi jeden zespół, więc nic nie jest optymalizowane w oderwaniu od reszty. Działamy też jako zaplecze dla działów marketingu i innych agencji, którym brakuje rąk.',
          'We work with companies whose buyers research long before they contact anyone, so every engagement starts with one question: which queries actually bring those buyers in. We treat the role of content in marketing as part of the whole funnel rather than a separate channel, so each article has a job to do. One team covers SEO, digital marketing and analytics, which means nothing gets optimised in isolation. We also work as a search optimisation agency for in-house teams that need extra capacity - <strong>SEO for agencies</strong> and for marketing departments running lean. Where paid and organic overlap we plan them together: search marketing, digital PR and landing-page tests feeding the same pipeline.',
        ),
      },
      {
        tytul: t('Ekspertyza Wyszukiwarek', 'Search Engine Expertise'),
        html: lang === 'pl'
          ? 'Zapewniamy dogłębną analizę techniczną i ciągłe strategie podnoszące Twoje pozycje. Odkryj nasze kompleksowe usługi optymalizacji zaprojektowane dla zrównoważonego wzrostu. Jesteśmy agencją SEO dla B2B z panelem klienta, dedykowaną Twojemu długoterminowemu sukcesowi.'
          : `We provide deep technical analysis and ongoing strategies to boost your rankings. Discover our comprehensive services as an <strong>optimization agency</strong>, <strong>SEO services company</strong> and <strong>search engine optimisation agency</strong> for B2B, dedicated to your long-term sustainable growth. Explore our industry playbooks backed by real Search Console data: ${a('/seo-dla-firm-budowlanych', 'SEO for construction companies')}, ${a('/seo-dla-firm-produkcyjnych-b2b', 'manufacturing &amp; industrial SEO')}, ${a('/seo-dla-restauracji-i-gastronomii', 'restaurant &amp; hospitality SEO')}, ${a('/seo-dla-firm-szkoleniowych-i-iso', 'SEO for training &amp; ISO consultancies')}, plus our ${a('/raport-bledow-seo-w-polsce', '2026 technical SEO errors benchmark')}. Selling to other companies or entering Poland? See our <a href="/en/b2b-seo-agency">B2B SEO agency</a> page and <a href="/en/seo-agency-poland">SEO in Poland for foreign companies</a>.`,
      },
    ],
  };
}

/* ---------- Tekst usługi (tylko PL, jak dotąd) ---------- */
export function tekstUslugi(lang) {
  if (lang !== 'pl') return null;
  const a = (href, tekst) => `<a href="${href}">${tekst}</a>`;
  // Link do porównania SEO i GEO dopiero po publikacji tej strony.
  const p2 = hrefJesliOpublikowana('/porownania/seo-vs-geo');
  return {
    tytul: 'Pozycjonowanie strony w Google: od czego zależy skuteczność',
    bloki: [
      { akapity: [`Skuteczne pozycjonowanie stron firmowych opiera się na trzech rzeczach: stronie, którą Google szybko indeksuje, treściach odpowiadających na pytania klientów i linkach z serwisów o realnym ruchu. Pozycjonowanie strony w Google (często wpisywane skrótowo jako pozycjonowanie stron Google) zaczynamy od ${a('/audyt-seo', 'audytu SEO')} i listy fraz, które przynoszą zapytania. W panelu klienta co tydzień widzisz, jak pozycjonowanie stron SEO przekłada się na pozycje i zapytania.`] },
      {
        tytul: 'Pozycjonowanie stron w Google i w odpowiedziach AI',
        akapity: [`Te same fundamenty decydują o tym, czy firmę wymieni ChatGPT albo przegląd AI w Google: modele składają odpowiedzi ze stron, które dobrze rankują i jasno odpowiadają na pytania. Dlatego pozycjonowanie stron w Google łączymy z pomiarem widoczności w AI, a zakres i ceny opisujemy na stronie ${a('/pozycjonowanie-w-ai', 'pozycjonowanie w AI (GEO)')}.${p2 ? ` Jeśli dopiero porządkujesz pojęcia, sprawdź, ${a(p2, 'czym SEO różni się od GEO')}.` : ''}`],
      },
      {
        tytul: 'Usługi SEO dla firm B2B i lokalnych',
        akapity: [
          `Usługi SEO prowadzimy w dwóch modelach: dla firm B2B, które sprzedają w całej Polsce, i dla firm usługowych, które zdobywają klientów w swoim mieście. W drugim przypadku łączymy stronę z wizytówką Google, opiniami i Mapami. Ten zakres opisujemy osobno na stronie ${a('/seo-lokalne-warszawa', 'SEO lokalne w Warszawie')} oraz regionalnie jako ${a('/pozycjonowanie-stron-mazowsze', 'pozycjonowanie stron Mazowsze')}.`,
          `Optymalizację techniczną dopasowujemy do systemu zarządzania treścią klienta: prowadzimy dedykowane ${a('/pozycjonowanie-wordpress', 'pozycjonowanie WordPress')} (odchudzanie wtyczek, naprawa LCP/INP i archiwów) oraz ${a('/pozycjonowanie-webflow', 'pozycjonowanie Webflow')} (architektura kolekcji CMS i wielojęzyczny hreflang). Statystykę najczęstszych usterek technicznych publikujemy w żywym ${a('/raport-bledow-seo-w-polsce', 'raporcie błędów SEO w Polsce')}.`,
          `Dla sektorów, w których mamy zweryfikowane 90-dniowe dane z Google Search Console, przygotowaliśmy osobne strategie branżowe: ${a('/seo-dla-firm-budowlanych', 'SEO dla firm budowlanych i instalacyjnych')}, ${a('/seo-dla-firm-produkcyjnych-b2b', 'SEO dla firm produkcyjnych i przemysłu B2B')}, ${a('/seo-dla-restauracji-i-gastronomii', 'SEO dla restauracji i gastronomii')} oraz ${a('/seo-dla-firm-szkoleniowych-i-iso', 'SEO dla firm szkoleniowych i wdrożeń ISO')}. Jeśli sprzedajesz za granicę, zobacz, jak wygląda ${a('/pozycjonowanie-stron-w-niemczech', 'pozycjonowanie stron w Niemczech')}.`,
        ],
      },
    ],
  };
}

/* ---------- Powiązane usługi: propsy komponentu Powiazane ---------- */
export function powiazane(lang) {
  const pozycje = lang === 'pl'
    ? [
      ['/audyt-seo', 'Audyt SEO', 'lista błędów technicznych i treściowych z priorytetami, zanim ruszy pozycjonowanie'],
      ['/projektowanie-stron-internetowych', 'Tworzenie stron internetowych', 'strona firmowa budowana pod pozycjonowanie od pierwszego dnia'],
      ['/porownania', 'Porównania przed wyborem agencji SEO', 'kryteria, koszty i ryzyka obok siebie'],
    ]
    : [
      ['/pozycjonowanie-wordpress', 'WordPress SEO services', 'plugin cleanup, Core Web Vitals, clean archive indexing and AI search visibility'],
      ['/pozycjonowanie-webflow', 'Webflow SEO services', 'CMS collection architecture, multi-locale hreflang, JSON-LD and AI search visibility'],
      ['/audyt-seo', 'SEO audit', 'a prioritised list of technical and content issues before any SEO work starts'],
    ];
  return {
    id: wybierz(lang, 'powiazane-uslugi', 'related-services'),
    nad: wybierz(lang, 'Zobacz też', 'See also'),
    tytul: wybierz(lang, 'Powiązane usługi', 'Related services'),
    // Cele spoza bramki publikacji i bez wersji EN znikają same.
    pozycje: pozycje
      .filter(([href]) => hrefJesliOpublikowana(href) && hrefWJezyku(href, lang))
      .map(([href, nazwa, opis]) => ({ href, nazwa, opis })),
  };
}
