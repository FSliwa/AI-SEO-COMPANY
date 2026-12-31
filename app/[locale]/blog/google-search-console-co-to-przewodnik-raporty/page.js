// 31.12.2026: Google Search Console - co to jest? Przewodnik po raportach (tylko PL, dokument AISEO_Google_Search_Console_przewodnik
// z 28.12.2026, po recenzji merytorycznej). Wgranie z 28.12 zapisało w katalogu głównym repo inny plik page.js (audyt techniczny),
// więc adres zwracał 404; data publikacji = dzień faktycznej publikacji. Fakty sprawdzone w pomocy Google 31.12.2026.
// Artykuł tylko-PL (plOnly w lib/blogPosts.js, 308 /en/blog/<slug> -> /blog/<slug> w next.config.mjs).
// Fraza główna: „google search console”. Fraza „pozycjonowanie stron internetowych” jest chroniona strażnikiem fraz,
// dlatego stoi tylko jako kotwica linku do strony usługi. Długie myślniki z dokumentu zamienione na łącznik (AGENTS.md).
import { articleLanguages, articleRobots, blogPosts } from '@/lib/blogPosts';
import { klasaH1 } from '@/lib/klasaH1';
import { LASTMOD } from '@/lib/lastmod';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import ArticleSchema from '@/components/ArticleSchema';
import ArticleTOC from '@/components/ArticleTOC';
import AnswerBox from '@/components/AnswerBox';
import Byline from '@/components/Byline';
import Zrodla from '@/components/Zrodla';
import BlogCTA from '@/components/BlogCTA';
import { Link } from '@/i18n/routing';

const BASE = 'https://www.ai-seo-company.pl';
const SCIEZKA = '/blog/google-search-console-co-to-przewodnik-raporty';
const URL_STRONY = `${BASE}${SCIEZKA}`;

// Title (58 zn.) i meta (153 zn.): te same wartości co titlePl/descPl w lib/blogPosts.js.
const TYTUL = 'Google Search Console: co to jest? Przewodnik po raportach';
const OPIS = 'Google Search Console - co to jest i jak czytać raporty? Przewodnik: weryfikacja, tagowanie, indeksowanie, dane AI i Data Studio (dawniej Looker Studio).';
const H1 = 'Google Search Console\u00a0- co to jest? Przewodnik po raportach';

const DATA_PUBLIKACJI = blogPosts.find((p) => p.slug === SCIEZKA)?.date ?? '2026-12-31';
const DATA_ZMIANY = LASTMOD[URL_STRONY] ?? DATA_PUBLIKACJI;

const W_SKROCIE = [
  ['Czym jest narzędzie', 'W bezpłatnej usłudze Google Search Console monitorujesz obecność witryny w wyszukiwarce: indeksowanie, ruch z wyników i błędy.'],
  ['Typ usługi', 'Domena obejmuje wszystkie subdomeny i protokoły (tylko weryfikacja DNS), prefiks URL - wyłącznie adresy zaczynające się od wskazanego prefiksu.'],
  ['Weryfikacja', 'Rekord DNS, tag HTML, plik HTML, Google Analytics lub Google Tag Manager; token trzeba zostawić na stałe.'],
  ['Zakres danych', 'Raport Skuteczność przechowuje dane z 16 miesięcy, a nowe dane pojawiają się z opóźnieniem około 2-3 dni.'],
  ['Ograniczenia', 'Tabele w interfejsie pokazują maksymalnie 1000 wierszy, a rzadkie zapytania są anonimizowane.'],
  ['Indeksowanie', 'Celem nie jest 100% zindeksowanych adresów, tylko indeksacja kanonicznych wersji ważnych stron.'],
  ['Dane AI', 'Osobny raport pokazuje skuteczność w AI Overviews i trybie AI, a od 9 grudnia 2026 r. te dane są też w API (historia sięga 18 maja 2026 r.).'],
  ['Raportowanie', 'Oficjalny konektor Data Studio i eksport zbiorczy do BigQuery pozwalają budować dashboardy i analizy bez limitu 1000 wierszy.'],
];

const TYPY_USLUG = [
  ['Przykład', 'example.com', 'https://example.com/'],
  ['Zakres', 'Wszystkie subdomeny (np. m., www.) oraz http i https', 'Tylko adresy zaczynające się dokładnie od podanego prefiksu, z protokołem'],
  ['Weryfikacja', 'Wyłącznie rekord DNS (wyjątek: witryny w Bloggerze i Witrynach Google)', 'Wiele metod: plik HTML, tag HTML, Google Analytics, Google Tag Manager, DNS'],
  ['Statystyki indeksowania', 'Dostępne', 'Dostępne tylko dla usługi na poziomie głównym (np. https://example.com)'],
  ['Kiedy wybrać', 'Gdy chcesz widzieć całość ruchu w jednym miejscu', 'Gdy chcesz analizować wybraną sekcję, protokół lub subdomenę'],
];

const METODY = [
  ['Rekord DNS (TXT lub CNAME)', 'Usługa domeny i prefiksu URL; osoby z dostępem do panelu domeny', 'Jedyna metoda dla usługi domeny; propagacja może trwać 2-3 dni'],
  ['Tag HTML (meta)', 'Prefiks URL; osoby edytujące kod lub szablon CMS', 'Tag w sekcji head strony głównej, w pierwszych 2 MB pliku'],
  ['Plik HTML', 'Prefiks URL; osoby z dostępem do serwera (FTP)', 'Plik w katalogu głównym, bez zmiany nazwy i treści'],
  ['Google Analytics', 'Prefiks URL; witryny z kodem gtag.js lub analytics.js', 'Wymaga uprawnień do edycji w GA i tego samego konta Google'],
  ['Google Tag Manager', 'Prefiks URL; witryny z kontenerem GTM', 'Wymaga uprawnień Publikowanie lub Administrator w kontenerze'],
  ['Blogger, Witryny Google', 'Użytkownicy tych platform', 'Weryfikacja zwykle automatyczna przy tym samym koncie Google'],
];

const RAPORTY = [
  ['Skuteczność', 'Kliknięcia, wyświetlenia, CTR, średnią pozycję, zapytania i strony', 'Co tydzień oraz po każdej większej zmianie'],
  ['Strony (indeksowanie)', 'Które adresy są zindeksowane i dlaczego inne nie są', 'Co miesiąc i po migracjach'],
  ['Mapy witryn', 'Przesłane mapy, liczbę wykrytych adresów i błędy', 'Po publikacji nowej mapy lub zmianie struktury'],
  ['Sprawdzanie adresu URL', 'Stan konkretnego adresu w indeksie i test na żywo', 'Przy publikacji lub poprawie ważnej strony'],
  ['Podstawowe wskaźniki internetowe', 'LCP, INP i CLS z danych rzeczywistych użytkowników', 'Co miesiąc i po zmianach szablonu'],
  ['Ulepszenia (dane strukturalne)', 'Prawidłowe i nieprawidłowe elementy wyników z elementami rozszerzonymi', 'Po wdrożeniu lub zmianie znaczników'],
  ['Bezpieczeństwo i ręczne działania', 'Włamania, złośliwe oprogramowanie, kary ręczne', 'Natychmiast po powiadomieniu, poza tym co miesiąc'],
  ['Linki', 'Linki zewnętrzne i wewnętrzne, najczęstsze teksty anchorów', 'Co kwartał i przy kampaniach link buildingowych'],
  ['Statystyki indeksowania', 'Liczbę żądań Googlebota, czas odpowiedzi, kody odpowiedzi', 'Przy dużych serwisach i problemach z serwerem'],
];

const PROGI = [
  ['LCP', '≤ 2,5 s', '≤ 4 s', '> 4 s'],
  ['INP', '≤ 200 ms', '≤ 500 ms', '> 500 ms'],
  ['CLS', '≤ 0,1', '≤ 0,25', '> 0,25'],
];

const GSC_GA4 = [
  ['Podstawowa jednostka', 'Kliknięcie w wynik wyszukiwania', 'Sesja (okres interakcji z witryną)'],
  ['Źródła ruchu', 'Tylko Google (wyszukiwarka, Discover, News)', 'Wszystkie kanały: organic, płatne, e-mail, odesłania'],
  ['Adresy', 'Tylko adres kanoniczny wybrany przez Google', 'Każdy adres z kodem śledzenia'],
  ['Strefa czasowa', 'Czas pacyficzny', 'Konfigurowalna'],
  ['Zgody na śledzenie', 'Dane z wyszukiwarki, niezależne od kodu śledzenia', 'Brak zgody na śledzenie zaniża dane'],
  ['Roboty', 'Nie zawsze odfiltrowane', 'Znane boty wykluczane automatycznie'],
  ['Do czego służy', 'Widoczność, zapytania, indeksowanie', 'Zaangażowanie, konwersje, ścieżki'],
];

const DASHBOARD = [
  ['Karty wyników (KPI)', 'Brak (z porównaniem okresu)', 'Kliknięcia, wyświetlenia, CTR, średnia pozycja', 'Site Impression'],
  ['Wykres liniowy trendu', 'Data', 'Kliknięcia, wyświetlenia', 'Site Impression'],
  ['Tabela zapytań', 'Zapytanie', 'Kliknięcia, wyświetlenia, CTR, średnia pozycja', 'Site Impression'],
  ['Tabela stron docelowych', 'Strona docelowa', 'Kliknięcia, wyświetlenia, CTR', 'URL Impression'],
  ['Wykres słupkowy urządzeń', 'Urządzenie', 'Kliknięcia, CTR', 'Site Impression'],
  ['Mapa lub tabela krajów', 'Kraj', 'Kliknięcia, wyświetlenia', 'Site Impression'],
  ['Zapytania brandowe i niebrandowe', 'Zapytanie z filtrem regex', 'Kliknięcia, CTR', 'Site Impression'],
];

// FAQ: jedno źródło dla widocznego tekstu i FAQPage. Odpowiedź z linkiem ma osobne pole `link` (kotwica = fragment odpowiedzi).
const FAQ = [
  {
    pytanie: 'Czy korzystanie z Google Search Console jest płatne?',
    odpowiedz: 'Nie, sama usługa jest bezpłatna. Koszty mogą pojawić się dopiero przy eksporcie zbiorczym do BigQuery, gdzie po przekroczeniu bezpłatnego progu Google Cloud nalicza opłaty za przechowywanie i zapytania.',
  },
  {
    pytanie: 'Czy GSC wpływa na pozycje strony w Google?',
    odpowiedz: 'Nie. Dodanie witryny do Google Search Console nie zmienia jej widoczności, a jedynie umożliwia śledzenie danych. Pozycje mogą się poprawić dopiero dzięki zmianom wprowadzonym na podstawie raportów.',
  },
  {
    pytanie: 'Ile czasu trzeba czekać na pierwsze dane po dodaniu witryny?',
    odpowiedz: 'Google podaje, że w przypadku nowej witryny albo witryny świeżo dodanej do Search Console może to potrwać do tygodnia. Później dane pojawiają się zwykle po 2-3 dniach.',
  },
  {
    pytanie: 'Dlaczego suma wierszy w tabeli nie zgadza się z wykresem?',
    odpowiedz: 'Wynika to z anonimizacji rzadkich zapytań i ograniczenia liczby przechowywanych wierszy, przez co suma na wykresie bywa wyższa niż w tabeli. Drugą przyczyną jest agregacja: wykres sumuje dane dla całej usługi, a tabela stron - dla poszczególnych adresów, więc gdy w jednym wyniku pojawi się kilka Twoich stron, suma tabeli może być wyższa niż na wykresie.',
  },
  {
    pytanie: 'Czy prośba o zindeksowanie gwarantuje pojawienie się strony w wynikach?',
    odpowiedz: 'Nie. Prośba informuje Google, że strona się zmieniła i jest gotowa do ponownej próby indeksowania, ale nie gwarantuje ani indeksacji, ani konkretnej pozycji.',
  },
  {
    pytanie: 'Czy agencja SEO powinna mieć uprawnienia właściciela?',
    odpowiedz: 'Nie zawsze. Do analizy danych wystarcza zwykle pełny użytkownik, który widzi wszystkie dane; uprawnienia właściciela są potrzebne np. do dodawania i usuwania użytkowników oraz zmiany ustawień.',
  },
  {
    pytanie: 'Czy oprócz Google warto monitorować wyszukiwarkę Bing?',
    odpowiedz: 'Tak, jeśli zależy Ci na pełnym obrazie widoczności. Search Console nie pokazuje danych z innych wyszukiwarek, a Microsoft ma własne narzędzie dla webmasterów. O jego konfiguracji piszemy w tekście o narzędziach Microsoftu i protokole szybkiego zgłaszania adresów.',
    link: { href: '/blog/bing-webmaster-tools-indexnow-chatgpt', kotwica: 'narzędziach Microsoftu i protokole szybkiego zgłaszania adresów' },
  },
  {
    pytanie: 'Jak często zaglądać do Google Search Console, jeśli nie zajmuję się SEO na co dzień?',
    odpowiedz: 'Wystarczy krótki przegląd raz w tygodniu: wykres skuteczności, nowe problemy z indeksowaniem i wiadomości od Google. Raz w miesiącu warto zajrzeć głębiej do wskaźników wydajności, danych strukturalnych i linków.',
  },
];

const D = '2026-12-31';
const ZRODLA = [
  { url: 'https://support.google.com/webmasters/answer/9008080?hl=en', nazwa: 'Google: Verify your site ownership (Search Console Help)', data: D },
  { url: 'https://support.google.com/webmasters/answer/34592?hl=en', nazwa: 'Google: Add a website or platform property to Search Console', data: D },
  { url: 'https://support.google.com/webmasters/answer/7687615?hl=en', nazwa: 'Google: Managing owners, users, and permissions', data: D },
  { url: 'https://support.google.com/webmasters/answer/96568?hl=en', nazwa: 'Google: About Search Console data', data: D },
  { url: 'https://support.google.com/webmasters/answer/9133276?hl=en', nazwa: 'Google: Reports at a glance', data: D },
  { url: 'https://support.google.com/webmasters/answer/7576553?hl=en', nazwa: 'Google: Performance report (Search results): Overview and basic setup', data: D },
  { url: 'https://support.google.com/webmasters/answer/17011259?hl=en', nazwa: 'Google: Performance report: Dimensions and data groupings', data: D },
  { url: 'https://support.google.com/webmasters/answer/17011165?hl=en', nazwa: 'Google: Performance report: Advanced filtering and comparison', data: D },
  { url: 'https://support.google.com/webmasters/answer/16530728?hl=en', nazwa: 'Google: Search Console annotations', data: D },
  { url: 'https://support.google.com/webmasters/answer/16984139?hl=en', nazwa: 'Google: Generative AI performance report (Search)', data: D },
  { url: 'https://support.google.com/webmasters/answer/16308503?hl=en', nazwa: 'Google: Insights report', data: D },
  { url: 'https://support.google.com/webmasters/answer/7440203?hl=en', nazwa: 'Google: Page indexing report', data: D },
  { url: 'https://support.google.com/webmasters/answer/7451001?hl=en', nazwa: 'Google: Sitemaps report', data: D },
  { url: 'https://support.google.com/webmasters/answer/12482179?hl=en', nazwa: 'Google: Inspect and troubleshoot a single page', data: D },
  { url: 'https://support.google.com/webmasters/answer/9679690?hl=en', nazwa: 'Google: Crawl Stats report', data: D },
  { url: 'https://support.google.com/webmasters/answer/9205520?hl=en', nazwa: 'Google: Core Web Vitals report', data: D },
  { url: 'https://support.google.com/webmasters/answer/7552505?hl=en', nazwa: 'Google: Rich result report overview', data: D },
  { url: 'https://support.google.com/webmasters/answer/9044175?hl=en', nazwa: 'Google: Manual actions report', data: D },
  { url: 'https://support.google.com/webmasters/answer/6347750?hl=en', nazwa: 'Google: Why is my site labeled as dangerous in Google Search?', data: D },
  { url: 'https://support.google.com/webmasters/answer/9049606?hl=en', nazwa: 'Google: Links report', data: D },
  { url: 'https://support.google.com/webmasters/answer/12918484?hl=en', nazwa: 'Google: About bulk data export of Search Console data to BigQuery', data: D },
  { url: 'https://support.google.com/webmasters/answer/12917675?hl=en', nazwa: 'Google: Start a new bulk data export', data: D },
  { url: 'https://support.google.com/webmasters/answer/12917991?hl=en', nazwa: 'Google: Table guidelines and reference (bulk export)', data: D },
  { url: 'https://developers.google.com/webmaster-tools/v1/searchanalytics/query', nazwa: 'Google for Developers: Search Analytics: query (Search Console API)', data: D },
  { url: 'https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data', nazwa: 'Google for Developers: Getting your performance data (Search Console API)', data: D },
  { url: 'https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console', nazwa: 'Google Search Central: Using Search Console and Google Analytics data for SEO', data: D },
  { url: 'https://developers.google.com/search/blog/2026/12/the-ai-search-conversation', nazwa: 'Google Search Central Blog: How to be heard within the AI search conversation (1.12.2026)', data: D },
  { url: 'https://developers.google.com/search/blog/2026/12/search-generative-ai-insights', nazwa: 'Google Search Central Blog: Deeper insights into your Search generative AI and property group performance in Search Console (1.12.2026)', data: D },
  { url: 'https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms', nazwa: 'Google Search Central Blog: Generative AI performance data and platform properties in the Search Console API (9.12.2026)', data: D },
  { url: 'https://support.google.com/webmasters/answer/17010961?hl=en', nazwa: 'Google: Performance report: Common tasks and use cases', data: D },
  { url: 'https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio', nazwa: 'Google Cloud Blog: Looker Studio is Data Studio (10.04.2026)', data: D },
  { url: 'https://support.google.com/analytics/answer/10737381?hl=en', nazwa: 'Google Analytics Help: Connect Search Console to Google Analytics', data: D },
  { url: 'https://docs.cloud.google.com/data-studio/connect-to-search-console', nazwa: 'Data Studio (dawniej Looker Studio): Connect to Search Console', data: D },
];

const TOC = [
  { id: 'w-skrocie', title: 'Najważniejsze informacje w skrócie' },
  { id: 'co-to-jest', title: 'Google Search Console - co to jest i do czego służy?' },
  { id: 'domena-czy-prefiks', title: 'Domena czy prefiks URL: jaki typ usługi wybrać?' },
  { id: 'weryfikacja', title: 'W jaki sposób potwierdzić własność witryny?' },
  { id: 'raporty', title: 'Które raporty w Google Search Console są najważniejsze?' },
  { id: 'skutecznosc', title: 'Co pokazuje raport Skuteczność i jak go analizować?' },
  { id: 'indeksowanie', title: 'Jak sprawdzić indeksowanie i skanowanie strony?' },
  { id: 'jakosc-bezpieczenstwo', title: 'Gdzie szukać problemów z jakością, bezpieczeństwem i linkami?' },
  { id: 'gsc-vs-ga4', title: 'Czym różnią się dane Search Console i Google Analytics 4?' },
  { id: 'data-studio', title: 'Jak połączyć Google Search Console z Data Studio (dawniej Looker Studio)?' },
  { id: 'faq', title: 'Najczęściej zadawane pytania' },
  { id: 'podsumowanie', title: 'Podsumowanie: Google Search Console jako podstawa decyzji SEO' },
  { id: 'zrodla', title: 'Źródła' },
];

function Tabela({ naglowki, wiersze }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            {naglowki.map((n) => <th key={n} scope="col">{n}</th>)}
          </tr>
        </thead>
        <tbody>
          {wiersze.map(([pierwsza, ...reszta]) => (
            <tr key={pierwsza}>
              <th scope="row">{pierwsza}</th>
              {reszta.map((k, i) => <td key={i}>{k}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return {
    title: TYTUL,
    description: OPIS,
    alternates: {
      canonical: URL_STRONY,
      languages: articleLanguages(SCIEZKA, URL_STRONY, null),
    },
    robots: articleRobots(SCIEZKA, locale),
  };
}

export default async function ArtykulGoogleSearchConsole({ params }) {
  const { locale } = await params;
  if (locale === 'en') return null;

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${URL_STRONY}#faq`,
    inLanguage: 'pl-PL',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.pytanie,
      acceptedAnswer: { '@type': 'Answer', text: f.odpowiedz },
    })),
  };

  return (
    <main style={{ backgroundColor: '#FFFFFF', color: 'var(--w-tusz)', minHeight: '100vh', overflowX: 'hidden' }}>
      <Header />
      <ArticleSchema slug={SCIEZKA} locale={locale} dateModified={DATA_ZMIANY} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <article style={{ paddingTop: 'clamp(108px, 11vw, 148px)', paddingBottom: 'clamp(64px, 8vw, 110px)' }}>
        <div className="container" style={{ maxWidth: '720px', margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ marginBottom: '1rem', textAlign: 'left' }}>
            <span className="section-tag" style={{ display: 'flex', marginBottom: 0 }}>
              <span className="asterisk" aria-hidden="true">✳</span>{' '}
              Techniczne SEO
            </span>
          </div>

          <h1 className={klasaH1(H1)} style={{ fontSize: 'var(--w-h1)', fontWeight: 500, color: 'var(--w-tusz)', marginBottom: '1.5rem', lineHeight: 1.1, letterSpacing: '-0.02em', textAlign: 'left' }}>
            {H1}
          </h1>

          <Byline sciezka={SCIEZKA} />

          <div style={{ borderBottom: '1px solid var(--w-linia)', marginBottom: '1.5rem' }}></div>

          <div className="article-content">
              <AnswerBox>
                Google Search Console to bezpłatny panel, w którym Google pokazuje, które Twoje strony są w indeksie, na jakie zapytania się wyświetlają i gdzie są błędy. Dodaj witrynę jako usługę domeny, potwierdź ją rekordem DNS, a potem regularnie czytaj raporty Skuteczność i Strony. Dane pojawiają się zwykle po 2-3 dniach i obejmują 16 miesięcy.
              </AnswerBox>

              <p className="lead">Chcesz wiedzieć, jak Google widzi Twoją witrynę? Google Search Console pokaże, które strony są w indeksie, na jakie zapytania się wyświetlają i gdzie pojawiają się błędy.</p>
              <p>Ten przewodnik wyjaśnia krok po kroku, co to jest GSC, jak wybrać typ usługi i jak potwierdzić własność - także przez tagowanie strony tagiem HTML lub kontenerem Google Tag Manager. Następnie omawiamy najważniejsze raporty: od Skuteczności, przez indeksowanie i mapy witryn, po bezpieczeństwo, linki oraz nowe dane o funkcjach generatywnej AI.</p>
              <p>Na końcu pokazujemy, jak przenieść dane do Data Studio (dawniej Looker Studio) i zbudować prosty dashboard, a także kiedy warto sięgnąć po eksport zbiorczy do BigQuery. Opieramy się przede wszystkim na dokumentacji Google, do której linkujemy w treści; częstotliwość przeglądów i układ dashboardu to nasze rekomendacje.</p>

              <ArticleTOC items={TOC} />

              <h2 id="w-skrocie">Najważniejsze informacje w skrócie</h2>
              <Tabela naglowki={['Zasada', 'Szczegóły']} wiersze={W_SKROCIE} />

              <h2 id="co-to-jest">Google Search Console - co to jest i do czego służy?</h2>
              <p>Google Search Console to bezpłatny panel, w którym Google pokazuje właścicielowi, jak jego strona radzi sobie w wyszukiwarce. Znajdziesz tu kliknięcia i wyświetlenia z wyników, listę zapytań, stan indeksowania, problemy z danymi strukturalnymi, alerty bezpieczeństwa i informacje o ręcznych działaniach.</p>

              <h3>Kto powinien korzystać z GSC?</h3>
              <p>Z Google Search Console korzystają właściciele firm, marketerzy, programiści i specjaliści SEO. Każda z tych osób patrzy na inne raporty: marketer - na zapytania i CTR, deweloper - na indeksowanie i Core Web Vitals, a specjalista SEO - na wszystko naraz.</p>
              <p>Jeśli prowadzisz <Link href="/pozycjonowanie-stron-internetowych">pozycjonowanie stron internetowych</Link>, Search Console jest pierwszym miejscem, w którym sprawdzisz efekt zmian. To również punkt wyjścia do każdego <Link href="/audyt-seo">audytu SEO</Link>, bo dane pochodzą bezpośrednio od Google, a nie z szacunków narzędzi zewnętrznych.</p>

              <h3>Platformy społecznościowe jako nowy typ usługi</h3>
              <p>Oprócz stron internetowych Google wprowadza usługi platformowe dla twórców, którzy chcą śledzić swoje profile na Instagramie, TikToku, X i YouTube w wyszukiwarce. Według pomocy Search Console <a href="https://support.google.com/webmasters/answer/34592?hl=en" rel="noopener">funkcja jest udostępniana stopniowo</a> i nie każdy ma ją jeszcze w panelu.</p>
              <p>W grudniu 2026 r. Google <a href="https://developers.google.com/search/blog/2026/12/search-generative-ai-insights" rel="noopener">ogłosiło</a> m.in. automatyczne grupowanie powiązanych usług w grupy (property groups). Na start wymaga ono co najmniej dwóch powiązanych, zweryfikowanych usług, w tym jednej platformowej, i również trafia do użytkowników stopniowo.</p>

              <h2 id="domena-czy-prefiks">Domena czy prefiks URL: jaki typ usługi wybrać?</h2>
              <p>Przy dodawaniu witryny do Google Search Console musisz wybrać typ usługi. Ta decyzja wpływa na to, jakie dane zobaczysz i jakimi metodami potwierdzisz własność.</p>
              <Tabela naglowki={['Cecha', 'Usługa domeny', 'Usługa z prefiksem URL']} wiersze={TYPY_USLUG} />
              <p>Dla większości firm praktycznym punktem startu jest usługa domeny, bo nie gubi danych z wersji http, subdomen czy wersji mobilnych. Usługę z prefiksem warto dodać dodatkowo, gdy np. blog, sklep i wersje językowe mają osobnych opiekunów.</p>

              <h3>Limity konta i usług</h3>
              <p>Jedno konto może mieć <a href="https://support.google.com/webmasters/answer/34592?hl=en" rel="noopener">do 1000 usług</a>. Weryfikacja domeny głównej obejmuje również jej subdomeny, ale weryfikacja subdomeny nie potwierdza domeny nadrzędnej.</p>

              <h2 id="weryfikacja">W jaki sposób potwierdzić własność witryny?</h2>
              <p>Zanim Google Search Console pokaże jakiekolwiek dane, musisz udowodnić, że zarządzasz witryną. Google opisuje kilka metod w artykule <a href="https://support.google.com/webmasters/answer/9008080?hl=en" rel="noopener">Weryfikacja własności witryny</a>, a ich dostępność zależy od typu usługi.</p>
              <Tabela naglowki={['Metoda', 'Dla kogo', 'Uwagi']} wiersze={METODY} />

              <h3>Rekord DNS - jedyna droga dla usługi domeny</h3>
              <p>Kod weryfikacyjny dodajesz jako rekord TXT (nazwa pusta lub „@”) albo CNAME u dostawcy DNS. Po potwierdzeniu nie usuwaj rekordu, bo Search Console okresowo sprawdza, czy token wciąż istnieje.</p>

              <h3>Tag HTML, plik HTML i tagowanie przez Google Tag Manager</h3>
              <p>Tagowanie strony to umieszczanie w jej kodzie krótkich znaczników (tagów), które przekazują dane narzędziom takim jak Google Analytics lub potwierdzają własność witryny. Tagi pomiarowe w GTM omawiamy w <Link href="/blog/konfiguracja-zdarzen-gtm-ga4-poradnik">poradniku o pomiarze w GA4</Link>. Czym innym są parametry UTM - to dopiski w adresach linków, a nie znaczniki w kodzie strony.</p>
              <p>Przy usłudze z prefiksem najczęściej wybiera się tag meta google-site-verification w sekcji head. Plik HTML działa podobnie, ale trzeba go wgrać do katalogu głównego. Przy weryfikacji plikiem Search Console nie podąża za przekierowaniami do innej domeny.</p>
              <p>Jeśli witryna ma już kontener GTM, weryfikacja przez Menedżera tagów nie wymaga ingerencji w kod. Pomoc Google zaznacza, że fragment noscript kontenera musi znajdować się tuż po otwierającym znaczniku body i nie może być modyfikowany. Tutaj ograniczamy się do weryfikacji, bez konfiguracji pomiaru.</p>

              <h3>Weryfikacja przez Google Analytics</h3>
              <p>Ta metoda wykorzystuje istniejący kod śledzenia, ale tylko w wersji gtag.js lub analytics.js umieszczonej w sekcji head strony głównej. Potrzebujesz uprawnień do edycji w usłudze GA i logowania do obu narzędzi tym samym kontem Google.</p>

              <h3>Kilku właścicieli i uprawnienia użytkowników</h3>
              <p>Własność może potwierdzić kilka osób, każda własną metodą, a Google zaleca dodanie zapasowej metody weryfikacji. Jeśli wszyscy zweryfikowani właściciele stracą dostęp, dostęp tracą też pozostali użytkownicy usługi.</p>
              <p>Pomoc Google rozróżnia <a href="https://support.google.com/webmasters/answer/7687615?hl=en" rel="noopener">właścicieli (zweryfikowanych i przekazanych), pełnych użytkowników i użytkowników z ograniczeniami</a>. Usługa może mieć do 100 użytkowników niebędących właścicielami, a pełny użytkownik widzi wszystkie dane i może m.in. korzystać ze sprawdzania adresu URL.</p>
              <p>Usunięcie tokenu (np. tagu HTML) nie odbiera dostępu od razu: Search Console wysyła powiadomienie, a uprawnienia wygasają dopiero po okresie przejściowym. Przy przejmowaniu witryny po poprzedniej agencji sprawdź więc wszystkie tokeny weryfikacyjne oraz listę właścicieli z przekazanym dostępem, których usuwa się ręcznie w ustawieniach.</p>

              <h2 id="raporty">Które raporty w Google Search Console są najważniejsze?</h2>
              <p>Panel zawiera kilkanaście raportów, ale na co dzień korzysta się z kilku. Poniższa tabela zbiera te, które warto znać, na podstawie zestawienia <a href="https://support.google.com/webmasters/answer/9133276?hl=en" rel="noopener">raportów w pomocy Search Console</a>.</p>
              <Tabela naglowki={['Raport', 'Co pokazuje', 'Kiedy sprawdzać']} wiersze={RAPORTY} />
              <p>Raporty techniczne (indeksowanie, skanowanie, wskaźniki wydajności) są fundamentem, a Skuteczność pokazuje, czy prace przekładają się na ruch. Dalsze sekcje przewodnika omawiają każdą grupę po kolei.</p>

              <h3>O czym pamiętać, czytając dane?</h3>
              <p>Według pomocy Google <a href="https://support.google.com/webmasters/answer/96568?hl=en" rel="noopener">dane pojawiają się zwykle po 2-3 dniach</a>, a tabele w interfejsie pokazują maksymalnie 1000 wierszy. Wiele raportów opiera się na reprezentatywnej próbce adresów - wyjątkiem są m.in. raport indeksowania stron i raport filmów.</p>
              <p>Search Console przechowuje dane z 16 miesięcy, co <a href="https://support.google.com/analytics/answer/10737381?hl=en" rel="noopener">potwierdza pomoc Google Analytics</a> przy opisie integracji obu usług. Jeśli potrzebujesz dłuższej historii, zapisuj dane samodzielnie, np. przez eksport do BigQuery.</p>

              <h2 id="skutecznosc">Co pokazuje raport Skuteczność i jak go analizować?</h2>
              <p>To najczęściej otwierany raport w Google Search Console. Pokazuje, jak często witryna pojawia się w wynikach Google, ile kliknięć zdobywa i na jakie zapytania.</p>

              <h3>Kliknięcia, wyświetlenia, CTR i średnia pozycja</h3>
              <p>Kliknięcie to przejście z wyników wyszukiwania na stronę, a wyświetlenie - pojawienie się linku w wynikach. CTR to stosunek kliknięć do wyświetleń, a średnia pozycja odnosi się do najwyższego wyniku z Twojej witryny (<a href="https://support.google.com/webmasters/answer/7576553?hl=en" rel="noopener">definicje w pomocy Google</a>).</p>
              <p>Domyślny zakres to ostatnie 3 miesiące. Typy wyszukiwania obejmują internet (tekst), internet (multimodalne - m.in. Google Lens i Zakreśl, aby wyszukać), grafikę, wideo i wiadomości, a Discover i Google News mają osobne raporty.</p>
              <p>Dane można grupować według zapytań, stron, krajów, urządzeń, wyglądu w wyszukiwarce i dat. Kliknięcia na duplikaty Google przypisuje do adresu kanonicznego, a daty liczone są według czasu pacyficznego - wyjątkiem jest widok 24-godzinny, który korzysta ze strefy czasowej z ustawień przeglądarki (<a href="https://support.google.com/webmasters/answer/17011259?hl=en" rel="noopener">wymiary raportu</a>). Przy wyszukiwaniu multimodalnym nie przeanalizujesz zapytań, bo te wyszukiwania opierają się głównie na obrazach i wymiar zapytań jest niedostępny.</p>

              <h3>Filtry, porównania i wyrażenia regularne</h3>
              <p>Filtry pozwalają łączyć kilka wymiarów, np. kraj i urządzenie przy grupowaniu po zapytaniach. Dla zapytań i stron dostępne są wyrażenia regularne w składni RE2.</p>
              <p>Ruch brandowy oddzielisz też wbudowanym filtrem zapytań (opcje „Związane z marką” i „Niezwiązane z marką”), który ma dane od marca 2025 r., ale nie działa dla usług obejmujących tylko część witryny (np. example.com/blog/) ani dla witryn z małą liczbą wyświetleń (<a href="https://support.google.com/webmasters/answer/17010961?hl=en" rel="noopener">typowe zadania w raporcie</a>).</p>
              <p>Tryb porównania zestawia dwa okresy, kraje, urządzenia, typy wyszukiwania lub strony i dodaje kolumnę z różnicą. Jednocześnie może działać tylko jedno porównanie (<a href="https://support.google.com/webmasters/answer/17011165?hl=en" rel="noopener">zaawansowane filtrowanie</a>).</p>

              <h3>Adnotacje, czyli oznaczanie zmian na wykresie</h3>
              <p>Adnotacje to notatki przypięte do konkretnej daty na wykresie skuteczności. Google dodaje adnotacje systemowe (np. o problemach z przetwarzaniem danych), a Ty możesz dodać własne - np. o wdrożeniu nowego szablonu czy migracji.</p>
              <p>Według <a href="https://support.google.com/webmasters/answer/16530728?hl=en" rel="noopener">pomocy dotyczącej adnotacji</a> notatka może mieć do 120 znaków, a usługa - do 200 adnotacji, które są automatycznie usuwane po 500 dniach. Dodawać je mogą właściciele i pełni użytkownicy; nie są widoczne w trybie porównania ani w widoku 24-godzinnym.</p>

              <h3>Dane o funkcjach generatywnej AI w wyszukiwarce</h3>
              <p>Osobny <a href="https://support.google.com/webmasters/answer/16984139?hl=en" rel="noopener">raport skuteczności generatywnej AI</a> pokazuje kliknięcia, wyświetlenia i CTR dla AI Overviews oraz trybu AI. Nie obejmuje Search Labs ani aplikacji Gemini, a przy zbyt małej liczbie wyświetleń raport może nie być dostępny.</p>
              <p>Od 1 grudnia 2026 r. raporty generatywnej AI dla wyszukiwarki i Discover pokazują kliknięcia i średni CTR obok wyświetleń - Google opisało to we <a href="https://developers.google.com/search/blog/2026/12/search-generative-ai-insights" rel="noopener">wpisie o nowych danych AI w Search Console</a> i w <a href="https://developers.google.com/search/blog/2026/12/the-ai-search-conversation" rel="noopener">poradniku o widoczności w wyszukiwaniu AI</a>. Z kolei 9 grudnia 2026 r. <a href="https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms" rel="noopener">dodano do Search Analytics API</a> parametr scope z wartością generativeAi - dane są dostępne od 18 maja 2026 r., bez średniej pozycji i bez podziału na zapytania (<a href="https://developers.google.com/webmaster-tools/v1/searchanalytics/query" rel="noopener">dokumentacja API</a>).</p>
              <p>Raport AI korzysta z danych typu wyszukiwania „internet” ze zwykłego raportu Skuteczność, więc te same kliknięcia i wyświetlenia są już ujęte w raporcie głównym. Nie sumuj więc wyników obu raportów, bo policzysz ruch podwójnie.</p>
              <p>To praktyczne uzupełnienie prac z zakresu <Link href="/pozycjonowanie-w-ai">pozycjonowania w AI</Link>. O tym, jak zwiększyć obecność w tych miejscach, piszemy w tekstach <Link href="/blog/jak-zoptymalizowac-strone-pod-google-ai-overviews">o przygotowaniu treści pod podsumowania AI w Google</Link> i <Link href="/blog/google-ai-mode-jak-sie-pojawic">o szansach na pojawienie się w trybie AI</Link>.</p>

              <h3>Raport Statystyki (Insights) jako szybki przegląd</h3>
              <p><a href="https://support.google.com/webmasters/answer/16308503?hl=en" rel="noopener">Raport Statystyki</a> to uproszczony widok kluczowych wskaźników: najlepsze i rosnące strony, zapytania, kraje oraz ruch z grafiki, wideo, wiadomości i Discover. Zawiera też podział na ruch brandowy i niebrandowy, klasyfikowany automatycznie i podawany wyłącznie informacyjnie.</p>
              <p>W karcie funkcji generatywnej AI raport pokazuje grupy zapytań, a dla grup z co najmniej 100 wyświetleniami także ich udział w wyświetleniach w przedziałach co 20%. Google udostępnia raport stopniowo.</p>

              <h2 id="indeksowanie">Jak sprawdzić indeksowanie i skanowanie strony?</h2>
              <p>Strona spoza indeksu nie zdobędzie ruchu z wyszukiwarki. Cztery narzędzia Google Search Console opisane poniżej pozwalają ustalić, czy Google zna Twoje adresy, czy może je pobrać i czy uznał je za warte indeksowania.</p>

              <h3>Raport Strony: dlaczego część adresów nie jest zindeksowana</h3>
              <p><a href="https://support.google.com/webmasters/answer/7440203?hl=en" rel="noopener">Raport indeksowania stron</a> dzieli adresy na zindeksowane i niezindeksowane, podając przyczynę dla drugiej grupy. Najczęstsze statusy to „Strona zeskanowana, ale jeszcze niezindeksowana”, „Strona wykryta - obecnie niezindeksowana”, duplikat bez wybranej przez użytkownika wersji kanonicznej, wykluczenie tagiem noindex, błąd 404 oraz strona z przekierowaniem.</p>
              <p>Google podkreśla, że nie należy oczekiwać indeksacji wszystkich adresów. Celem jest zindeksowana wersja kanoniczna każdej ważnej strony; jeśli chcesz uporządkować duplikaty, przeczytaj, <Link href="/blog/tag-kanoniczny-seo-jak-wdrozyc-w-2026">jak wskazać preferowany adres strony</Link>.</p>
              <p>Po naprawie błędu możesz kliknąć „Sprawdź poprawkę”. Walidacja trwa zwykle do około dwóch tygodni i kończy się niepowodzeniem, jeśli Google znajdzie choć jeden nienaprawiony przypadek.</p>

              <h3>Mapy witryn i ich statusy</h3>
              <p><a href="https://support.google.com/webmasters/answer/7451001?hl=en" rel="noopener">Raport Mapy witryn</a> służy do przesyłania map i sprawdzania, czy Google je odczytał. Statusy to: „Sukces”, „Nie udało się pobrać” oraz informacja o liczbie błędów.</p>
              <p>Pojedyncza mapa może mieć do 50 MB (bez kompresji) i 50 000 adresów; większe zbiory dzieli się i łączy indeksem map witryn. Według pomocy raportu do przesłania mapy potrzebujesz uprawnień właściciela, a usunięcie mapy z raportu nie sprawia, że Google zapomni o zawartych w niej adresach.</p>

              <h3>Sprawdzanie adresu URL: wersja z indeksu i test na żywo</h3>
              <p>Narzędzie pokazuje, co Google ma w indeksie dla konkretnego adresu: datę ostatniego skanowania, wybrany adres kanoniczny i pobrany kod HTML. Przycisk „Sprawdź URL wersji opublikowanej” uruchamia test na żywo ze zrzutem ekranu, a po poprawkach możesz poprosić o zindeksowanie (<a href="https://support.google.com/webmasters/answer/12482179?hl=en" rel="noopener">pomoc dotycząca sprawdzania adresu URL</a>).</p>
              <p>Status „Adres URL znajduje się w Google” nie gwarantuje obecności w wynikach. Narzędzie nie sprawdza ręcznych działań ani naruszeń zasad dotyczących spamu.</p>

              <h3>Statystyki indeksowania w ustawieniach</h3>
              <p><a href="https://support.google.com/webmasters/answer/9679690?hl=en" rel="noopener">Raport statystyk indeksowania</a> znajduje się w ustawieniach usługi i pokazuje łączną liczbę żądań Googlebota, rozmiar pobranych danych, średni czas odpowiedzi oraz stan hosta. Rozbija też żądania według kodów odpowiedzi, typów plików, celu (wykrywanie lub odświeżanie) i rodzaju Googlebota.</p>
              <p>Według Google witryny poniżej 1000 stron zwykle go nie potrzebują, ale w dużych serwisach pokazuje, czy serwer nadąża za robotem - więcej w <Link href="/blog/technical-seo-audit-checklist">checkliście technicznej kontroli serwisu</Link>.</p>

              <h2 id="jakosc-bezpieczenstwo">Gdzie szukać problemów z jakością, bezpieczeństwem i linkami?</h2>
              <p>Te raporty pokazują, czy coś obniża jakość wyników witryny albo naraża użytkowników.</p>

              <h3>Podstawowe wskaźniki internetowe (Core Web Vitals)</h3>
              <p><a href="https://support.google.com/webmasters/answer/9205520?hl=en" rel="noopener">Raport Podstawowe wskaźniki internetowe</a> korzysta z danych rzeczywistych użytkowników z raportu CrUX. Ocenia LCP, INP i CLS osobno dla urządzeń mobilnych i komputerów, grupując podobne adresy.</p>
              <Tabela naglowki={['Wskaźnik', 'Dobry', 'Wymaga poprawy', 'Słaby']} wiersze={PROGI} />
              <p>Wartości liczone są dla 75. percentyla wizyt, a status grupy wyznacza jej najsłabszy wskaźnik. Więcej o znaczeniu tych metryk przeczytasz w tekście o tym, <Link href="/blog/core-web-vitals-a-pozycje-google">jak wskaźniki szybkości wpływają na pozycje</Link>.</p>

              <h3>Raporty ulepszeń i danych strukturalnych</h3>
              <p>Dla każdego typu wyników z elementami rozszerzonymi, który Google wykrył w witrynie, pojawia się <a href="https://support.google.com/webmasters/answer/7552505?hl=en" rel="noopener">osobny raport</a> w sekcji Ulepszenia (fragmenty produktów i informacje o sprzedawcy trafiają do sekcji Zakupy). Elementy dzielą się na prawidłowe i nieprawidłowe, a błędy krytyczne blokują wyświetlanie wyniku rozszerzonego.</p>
              <p>Raporty pokazują próbkę elementów, a nie pełną listę. Poprawki trzeba wprowadzić w kodzie strony, a pojedynczy adres najlepiej sprawdzić testem wyników z elementami rozszerzonymi.</p>

              <h3>Bezpieczeństwo i ręczne działania</h3>
              <p><a href="https://support.google.com/webmasters/answer/9044175?hl=en" rel="noopener">Ręczne działanie</a> nakłada pracownik Google, gdy uzna, że strony naruszają zasady dotyczące spamu - np. przez nienaturalne linki, ukryty tekst czy treści o niewielkiej wartości. Po naprawie wszystkich stron wysyłasz prośbę o ponowne rozpatrzenie z opisem problemu i wprowadzonych zmian.</p>
              <p>Raport problemów dotyczących bezpieczeństwa informuje o włamaniach, złośliwym oprogramowaniu i socjotechnice, np. phishingu. Prośbę o weryfikację wysyła się dopiero po usunięciu problemu; według <a href="https://support.google.com/webmasters/answer/6347750?hl=en" rel="noopener">pomocy Google</a> przegląd w przypadku złośliwego oprogramowania trwa kilka dni, a przy spamie po włamaniu - nawet kilka tygodni.</p>

              <h3>Raport Linki: linki zewnętrzne i wewnętrzne</h3>
              <p><a href="https://support.google.com/webmasters/answer/9049606?hl=en" rel="noopener">Raport Linki</a> pokazuje najczęściej linkowane strony, witryny linkujące najczęściej i najpopularniejsze teksty anchorów, a także linki wewnętrzne. To próbka, a nie pełna lista, i raport nie informuje, czy link ma atrybut nofollow.</p>
              <p>Eksport „Najnowsze linki” obejmuje do 100 000 wierszy. Przy planowaniu działań <Link href="/link-building">link buildingowych</Link> warto zestawić te dane z narzędziami zewnętrznymi.</p>

              <h2 id="gsc-vs-ga4">Czym różnią się dane Search Console i Google Analytics 4?</h2>
              <p>Liczby w obu narzędziach prawie nigdy się nie zgadzają. Google opisuje różnice w <a href="https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console" rel="noopener">przewodniku o łączeniu danych GSC i GA</a>: Search Console pokazuje to, co dzieje się w wyszukiwarce przed wejściem na stronę, a Analytics - zachowanie użytkownika już w witrynie.</p>
              <Tabela naglowki={['Aspekt', 'Search Console', 'Google Analytics 4']} wiersze={GSC_GA4} />
              <p>Według Google pierwsze narzędzie jest źródłem prawdy o skuteczności w wyszukiwarce, a drugie - o zachowaniu na stronie. Analizę warto więc zaczynać od GSC, a kończyć w GA4, gdzie sprawdzisz, czy ruch organiczny przynosi konwersje.</p>

              <h3>Połączenie usług w GA4</h3>
              <p>Usługi łączy się w panelu administracyjnym GA4 w sekcji połączeń z usługami. Potrzebujesz roli edytującego w GA4 i statusu zweryfikowanego właściciela w Search Console, a jeden strumień danych internetowych łączy się tylko z jedną usługą GSC (<a href="https://support.google.com/analytics/answer/10737381?hl=en" rel="noopener">pomoc Analytics</a>).</p>
              <p>Po połączeniu GA4 udostępnia raporty zapytań i ruchu z bezpłatnych wyników Google oraz raport generatywnej AI, ale nie pojawią się one same w menu. Kolekcja Search Console jest domyślnie nieopublikowana - trzeba ją opublikować w Bibliotece (Library) GA4. Dane trafiają tam po około 48 godzinach i obejmują maksymalnie 16 miesięcy.</p>

              <h2 id="data-studio">Jak połączyć Google Search Console z Data Studio (dawniej Looker Studio)?</h2>
              <p>Data Studio (dawniej Looker Studio) to bezpłatne narzędzie Google do tworzenia interaktywnych raportów i dashboardów. W kwietniu 2026 r. Google <a href="https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio" rel="noopener">przywróciło mu dawną nazwę</a>, a istniejące raporty i źródła danych przeniesiono automatycznie.</p>
              <p>Interfejs Google Search Console dobrze sprawdza się w diagnozie, ale gorzej w cyklicznym raportowaniu dla zarządu czy klienta. Data Studio pozwala połączyć dane z kilku źródeł i udostępnić je bez nadawania dostępu do samego panelu.</p>

              <h3>Oficjalny konektor: Site Impression czy URL Impression?</h3>
              <p>Google udostępnia <a href="https://docs.cloud.google.com/data-studio/connect-to-search-console" rel="noopener">oficjalny konektor Search Console</a> dla Data Studio. Logujesz się tym samym kontem Google co w GSC i potrzebujesz co najmniej uprawnień do wyświetlania danych usługi.</p>
              <p>Przy tworzeniu źródła danych wybierasz witrynę, tabelę i typ wyszukiwania. Tabela Site Impression agreguje dane na poziomie całej usługi (obsługuje internet, grafikę, wideo i wiadomości), a URL Impression - na poziomie adresów (dodatkowo Discover i Google News).</p>
              <p>Jedno źródło danych korzysta tylko z jednej metody agregacji. Jeśli chcesz zestawić oba widoki, utwórz dwa źródła i dodaj je do jednego raportu.</p>

              <h3>Przewodnik po konfiguracji krok po kroku</h3>
              <ol>
                <li>W Data Studio wybierz „Utwórz”, a następnie „Źródło danych”.</li>
                <li>Wskaż konektor Search Console i zatwierdź dostęp.</li>
                <li>Wybierz witrynę, tabelę (Site lub URL Impression) i typ wyszukiwania.</li>
                <li>Kliknij „Połącz”, sprawdź pola i ewentualnie dodaj pola obliczeniowe.</li>
                <li>Utwórz raport i dodaj wykresy.</li>
              </ol>
              <p>Konektor może grupować anonimizowane zapytania w jeden wiersz z pustą wartością zapytania. Odfiltruj go tylko w tabeli zapytań - filtr na całym raporcie zaniży sumy na kartach KPI.</p>

              <h3>Szablon dashboardu: wykresy, wymiary i metryki</h3>
              <p>Poniższy układ dashboardu w Data Studio to nasza rekomendacja na start raportu SEO. Możesz go rozbudować o dane z GA4, korzystając z <a href="https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console" rel="noopener">szablonu i wskazówek Google</a>.</p>
              <Tabela naglowki={['Wykres', 'Wymiary', 'Metryki', 'Tabela konektora']} wiersze={DASHBOARD} />
              <p>Dodaj kontrolkę zakresu dat i filtr typu wyszukiwania. Przy szukaniu nowych tematów przyda się też tekst o tym, <Link href="/blog/content-gap-analysis">jak znaleźć tematy, których brakuje w serwisie</Link>.</p>

              <h3>Eksport zbiorczy do BigQuery i API</h3>
              <p>Przy dużych serwisach limity interfejsu i konektora szybko przestają wystarczać. <a href="https://support.google.com/webmasters/answer/12918484?hl=en" rel="noopener">Eksport zbiorczy</a> codziennie przesyła dane skuteczności do BigQuery - do tabel searchdata_site_impression i searchdata_url_impression oraz dziennika ExportLog. Wiersze z anonimizowanymi zapytaniami też tam trafiają: są oznaczone polem is_anonymized_query i brakuje w nich jedynie treści zapytania (<a href="https://support.google.com/webmasters/answer/12917991?hl=en" rel="noopener">opis tabel</a>).</p>
              <p>Eksport wymaga projektu Google Cloud z włączonymi płatnościami i nie działa wstecz - obejmuje dane od momentu konfiguracji (<a href="https://support.google.com/webmasters/answer/12917675?hl=en" rel="noopener">wymagania</a>). Historię wcześniejszą można pobrać przez Search Analytics API, które zwraca do 25 000 wierszy na zapytanie, a łącznie udostępnia maksymalnie 50 000 wierszy na dzień danych i typ wyszukiwania (<a href="https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data" rel="noopener">pobieranie danych przez API</a>). Dane z BigQuery da się następnie podpiąć do Data Studio.</p>

              <h2 id="faq">Najczęściej zadawane pytania</h2>
              {FAQ.map((f) => {
                const [przed, po] = f.link ? f.odpowiedz.split(f.link.kotwica) : [f.odpowiedz];
                return (
                  <div key={f.pytanie}>
                    <h3>{f.pytanie}</h3>
                    <p>{przed}{f.link && <><Link href={f.link.href}>{f.link.kotwica}</Link>{po}</>}</p>
                  </div>
                );
              })}

              <h2 id="podsumowanie">Podsumowanie: Google Search Console jako podstawa decyzji SEO</h2>
              <p>Google Search Console pokazuje, skąd pochodzi ruch z wyszukiwarki i co go blokuje, dzięki czemu decyzje SEO opierasz na danych, a nie na domysłach. Najpierw wybierz typ usługi i przejdź weryfikację: rekord DNS dla domeny, a dla prefiksu URL np. tagowanie strony tagiem HTML lub kontenerem GTM.</p>
              <p>Potem regularnie czytaj raporty: Skuteczność z adnotacjami i danymi o AI, indeksowanie stron, mapy witryn, wskaźniki wydajności, bezpieczeństwo i linki. Ten przewodnik możesz traktować jak listę kontrolną, wracając do kolejnych sekcji przy przeglądzie miesięcznym.</p>
              <p>Do raportowania wykorzystaj Data Studio z oficjalnym konektorem, a przy dużych serwisach - eksport do BigQuery. Jeśli chcesz, by dane z Search Console przełożyły się na konkretny plan działań, zacznij od <Link href="/audyt-seo">audytu SEO</Link> i <Link href="/copywriting-seo">treści przygotowanych pod wyszukiwarkę</Link>.</p>

              <Zrodla zrodla={ZRODLA} />

              <BlogCTA locale={locale} currentSlug={SCIEZKA} />
          </div>
        </div>
      </article>

      <Contact />
      <Footer />
    </main>
  );
}
