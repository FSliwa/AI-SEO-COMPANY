// Jedno wejście dla zdarzeń niestandardowych GA4 / Google Ads. Bez gtag
// (blokada skryptów, SSR) nic się nie dzieje. gtag rozsyła każde zdarzenie do
// obu właściwości GA4 i do tagu Ads, bo wszystkie trzy są skonfigurowane
// w app/[locale]/layout.js.
export function track(name, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', name, {
    page_type: pageType(window.location.pathname),
    ...(window.__aiscInternal ? { traffic_type: 'internal' } : {}),
    ...bezWpisanegoAdresu(),
    ...params,
  });
}

// Narzędzia dopisują sprawdzany adres do ?url= (link do udostępnienia). W zdarzeniach go nie wysyłamy.
function bezWpisanegoAdresu() {
  const u = new URL(window.location.href);
  if (!u.searchParams.has('url')) return {};
  u.searchParams.delete('url');
  return { page_location: u.toString() };
}

// 4.11.2026 (etap 0 planu z filmu, T0.1): typ strony przy kazdym zdarzeniu, zeby
// leady z organic liczyc per szablon (usluga / porownanie / narzedzie / blog...).
// W GA4 trzeba zarejestrowac wymiar niestandardowy „page_type” (zakres: zdarzenie),
// inaczej parametr jest zbierany, ale nie widac go w raportach.
// Klucze to sciezki PL i EN z i18n/routing.js; nowe szablony dopisywac tutaj.
const PAGE_TYPES = [
  // Wersja niemiecka (18.11.2026): adresy /de/... z lib/stronyDe.js; PRZED regułami PL/EN
  // (tamte wymagają prefiksu /en albo ścieżki PL, więc /de i tak by nie pasowało).
  [/^\/de\/?$/, 'home'],
  [/^\/de\/seo-kosten(\/|$)/, 'cennik'],
  [/^\/de\/ki-suchoptimierung(\/|$)/, 'geo'],
  [/^\/de\/(ki-sichtbarkeit-pruefen|tools\/?$|tools\/(llms-txt-generator|kostenloser-seo-audit|domain-authority-checker|seo-verlustrechner|ki-crawler-robots-txt-pruefen|core-web-vitals-vergleich|website-relaunch-mockup|geo-zitierbarkeit-pruefen|weiterleitungen-hreflang-pruefen|indexnow-generator-bing-chatgpt-test|entity-graph-json-ld-validator|lokales-seo-nap-qr-generator))(\/|$)/, 'narzedzie'],
  [/^\/de\/tools\/[^/]+(\/|$)/, 'szablon'],
  [/^\/de\/vergleiche(\/|$)/, 'porownanie'],
  [/^\/de\/blog\/.+/, 'blog'],
  [/^\/de\/blog\/?$/, 'blog_lista'],
  [/^\/de\/(ki-studien|seo-fehler-studie)(\/|$)/, 'raport'],
  [/^\/de\/kundenportal(\/|$)/, 'panel'],
  [/^\/de\/(seo-fuer-unternehmen|seo-audit|seo-agentur-polen|google-unternehmensprofil-optimieren|wordpress-seo-agentur|webflow-seo-agentur|seo-texte-schreiben|linkbuilding-agentur|webdesign-agentur|seo-fuer-bauunternehmen|seo-fuer-industrie-und-produktion|seo-fuer-gastronomie-und-restaurants|seo-fuer-schulungsanbieter-und-zertifizierung)(\/|$)/, 'usluga'],
  [/^\/de\/seo-agentur-wechseln(\/|$)/, 'poradnik'],
  [/^\/(en\/?)?$/, 'home'],
  [/^(\/en)?\/(cennik-pozycjonowania|seo-pricing)(\/|$)/, 'cennik'],
  [/^(\/en)?\/(pozycjonowanie-w-ai|ai-search-optimization)(\/|$)/, 'geo'],
  // 18.11.2026: narzedzia (13 aplikacji, slugi PL i EN z lib/stronyEn.js) PRZED regula szablonow;
  // kazdy inny adres pod /narzedzia/<slug> i /tools/<slug> to szablon do pobrania (lib/szablony/*,
  // raport-seo). Wczesniej szablonow wymieniano tylko raport-seo i nieistniejaca umowe, wiec reszta
  // (checklisty, briefy) dostawala 'narzedzie', a adresy /en/tools/<slug> nie pasowaly do niczego.
  // Nowa aplikacja: dopisac jej slug PL i EN w pierwszej regule. Raporty AI (PR-A): osobny typ.
  [/^(\/en)?\/(narzedzia|tools)\/(generator-llms-txt|llms-txt-generator|audyt-seo|free-seo-audit|autorytet-domeny|domain-authority-checker|kalkulator-strat-seo|seo-loss-calculator|makieta-redesignu|website-redesign-mockup|tester-robotow-ai-robots-txt|ai-crawler-robots-txt-checker|test-core-web-vitals-porownanie|core-web-vitals-competitor-comparison|sprawdz-cytowalnosc-strony-ai|geo-citability-checker|sprawdz-przekierowania-hreflang|redirect-canonical-hreflang-checker|generator-indexnow-test-bing-chatgpt|indexnow-generator-bing-chatgpt-test|walidator-grafu-encji-json-ld|entity-graph-json-ld-validator|audyt-lokalnego-seo-wizytowki|local-seo-nap-qr-generator)(\/|$)/, 'narzedzie'],
  // 18.11.2026: przykładowy audyt (raport do przeczytania, nie aplikacja i nie plik do pobrania) = poradnik.
  [/^(\/en)?\/(narzedzia|tools)\/seo-audit-example(\/|$)/, 'poradnik'],
  [/^(\/en)?\/(narzedzia|tools)\/[^/]+(\/|$)/, 'szablon'],
  [/^(\/en)?\/(raporty-ai|ai-reports|raport-bledow-seo-w-polsce|seo-errors-benchmark-report)(\/|$)/, 'raport'],
  [/^(\/en)?\/(sprawdz-widocznosc-w-ai|ai-visibility-check|narzedzia|tools)(\/|$)/, 'narzedzie'],
  [/^(\/en)?\/(porownania|comparisons)(\/|$)/, 'porownanie'],
  [/^(\/en)?\/(szablony|templates)(\/|$)/, 'szablon'],
  [/^(\/en)?\/blog\/.+/, 'blog'],
  [/^(\/en)?\/blog\/?$/, 'blog_lista'],
  [/^(\/en)?\/(pozycjonowanie-stron-internetowych|seo-services|audyt-seo|seo-audit|seo-lokalne-warszawa|local-seo-warsaw|pozycjonowanie-stron-mazowsze|local-seo-mazovia|projektowanie-stron-internetowych|web-design|pozycjonowanie-wizytowki-google|google-business-profile-optimization|copywriting-seo|seo-copywriting|link-building|link-building-services|pozycjonowanie-wordpress|wordpress-seo-services|pozycjonowanie-webflow|webflow-seo-services|seo-dla-firm-budowlanych|seo-for-construction-companies|seo-dla-firm-produkcyjnych-b2b|manufacturing-industrial-seo|seo-dla-restauracji-i-gastronomii|restaurant-hospitality-seo|seo-dla-firm-szkoleniowych-i-iso|seo-for-training-and-iso-companies)(\/|$)/, 'usluga'],
  // 24.12.2026 (rozszerzenia airSlate): strony tylko EN i tylko PL.
  [/^\/en\/ai-visibility-tracking(\/|$)/, 'geo'],
  [/^(\/en\/(b2b-seo-agency|seo-agency-poland)|\/pozycjonowanie-stron-w-niemczech)(\/|$)/, 'usluga'],
  [/^\/bledy-seo\//, 'poradnik'],
  [/^(\/en)?\/(panel-klienta|client-portal)(\/|$)/, 'panel'],
  [/^(\/en)?\/(zmiana-agencji-seo|switching-seo-agency)(\/|$)/, 'poradnik'],
];

export function pageType(pathname = '') {
  for (const [re, type] of PAGE_TYPES) if (re.test(pathname)) return type;
  return 'inne';
}

// Zdarzenie DOM, którym przyciski „Wybierz" w cenniku przekazują pakiet do
// formularza kontaktowego (components/AnalyticsEvents.jsx -> Contact.jsx).
export const PRESELECT_PLAN_EVENT = 'aiseo:preselect-plan';
