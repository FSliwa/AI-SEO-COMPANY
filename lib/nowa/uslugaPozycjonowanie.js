// Strona usługi „Pozycjonowanie stron” (hero, filary, proces): teksty słowo w słowo z components/PozycjonowanieClient.jsx
// i app/(nowa)/[locale]/pozycjonowanie-stron-internetowych/page.js (frazy). Akapity z wyróżnieniami i linkami to
// tablice kawałków: napis, ['b', tekst], ['akcent', tekst] albo ['link', tekst, adres].
import { createElement } from 'react';

// Przycisk wyceny z obietnicą w drugim wierszu (14 px): nazwa jak w nagłówku, dawne słowa nie giną.
export const zPodpisem = (nazwa, podpis) => createElement(
  'span',
  { style: { display: 'inline-grid', paddingBlock: 6, textAlign: 'left' } },
  nazwa,
  createElement('small', { style: { fontSize: 'var(--t-przypis)', fontWeight: 600, lineHeight: 1.3, letterSpacing: 0 } }, podpis),
);

export const HERO_USLUGI = {
  pl: {
    okruszek: 'Pozycjonowanie Stron Internetowych',
    nad: 'Pozycjonowanie stron bez bajek',
    h1: 'Profesjonalne pozycjonowanie stron internetowych',
    h2: 'Ruch z Google, który kończy się zapytaniem',
    lead: ['Pozycjonowanie stron internetowych od ', ['akcent', '1 900 zł netto/mies.'], ' Umowa na miesiąc, bez długoterminowych zobowiązań. Audyt techniczny, treści i linki B2B - raportujemy leady i sprzedaż, nie tylko pozycje.'],
    wycena: 'Wyceń projekt',
    wycenaPodpis: 'Odbierz bezpłatną wycenę',
    telefon: 'Zadzwoń: 518 815 055',
    korzysci: ['Wizytówka Google w cenie', 'Raport co miesiąc', 'Odpowiedź w 24 h, 7 dni w tygodniu'],
  },
  en: {
    okruszek: 'SEO Services',
    nad: 'SEO optimization',
    h1: 'SEO Optimization Services for Companies & Digital Marketing Agency',
    h2: 'Search traffic that turns into enquiries',
    lead: ['Build a lasting competitive advantage. We combine advanced technical audits with ', ['b', 'content marketing'], ' tailored for modern search engines. Our ', ['b', 'SEO optimization service'], ' comes with a client portal and a clear TOP 3 goal - whether you need an SEO company for small business growth or B2B SEO services for small businesses and mid-market teams: ', ['akcent', 'Website SEO | B2B Optimization | AI SEO COMPANY'], '.'],
    wycena: 'Get Proposal',
    wycenaPodpis: 'Get my free quote',
    telefon: 'Call: +48 518 815 055',
    korzysci: ['Google Business Profile included', 'Monthly report', 'Reply within 24 h, 7 days a week'],
  },
};

export const FILARY = {
  pl: {
    nad: 'Filary skalowania widoczności',
    tytul: 'Przewaga w Wynikach Organicznych',
    wstep: 'Odkryj mechanizmy, które napędzają wzrost Twojego biznesu w wyszukiwarce Google.',
    pola: [
      { etykieta: 'Widoczność', nazwa: 'Scenariusz', h3: 'Ruch z zapytań komercyjnych (model)', opis: 'Model skalowania ruchu z zapytań o najwyższej intencji zakupowej w wyszukiwaniu semantycznym; liczby ustalamy dopiero po audycie, a wyniki mierzymy w Search Console.' },
      { etykieta: 'Strategia', nazwa: 'TOP 3', h3: 'Kluczowe frazy branżowe', opis: 'Uzgodnione frazy lokalne prowadzimy na podium wyników organicznych wyszukiwarki Google: cel to 2-3 miesiące.' },
      { etykieta: 'Architektura', nazwa: 'Klastry', h3: 'Topic Clusters & Authority', opis: 'Tworzymy klastry tematyczne odpowiadające na pytania użytkowników, budując autorytet domeny.' },
      { etykieta: 'Autorytet', nazwa: 'Wysoki autorytet', h3: 'Jakościowy Link Building', opis: 'Pozyskujemy editorialne odnośniki z najbardziej cenionych polskich i zagranicznych portali biznesowych.' },
    ],
  },
  en: {
    nad: 'Pillars of visibility scaling',
    tytul: 'Advantage in Organic Results & Content Marketing',
    wstep: 'Discover the mechanisms driving your business growth in Google search.',
    pola: [
      { etykieta: 'Visibility', nazwa: 'Scenario', h3: 'Commercial Traffic (model)', opis: 'A model for scaling traffic from high-intent purchase queries using semantic search; we set numbers only after an audit and measure results in Search Console.' },
      { etykieta: 'Strategy', nazwa: 'TOP 3', h3: 'Key Industry Phrases', opis: 'We work to bring your agreed local keywords to the podium of organic Google search results: the goal is 2-3 months.' },
      { etykieta: 'Architecture', nazwa: 'Clusters', h3: 'Topic Clusters & Authority', opis: 'We create topic clusters answering user questions, building domain authority.' },
      { etykieta: 'Authority', nazwa: 'High authority', h3: 'Quality Link Building', opis: 'We acquire editorial links from the most respected Polish and foreign business portals.' },
    ],
  },
};

const OPINIE = '/blog/jak-pozyskiwac-opinie-google-poradnik';

export const PROCES = {
  pl: {
    nad: 'Proces',
    tytul: 'Jak Działamy',
    wstep: 'Trzyetapowa strategia wzrostu oparta na twardych danych analitycznych.',
    krok: 'Krok',
    wycena: zPodpisem('Wyceń projekt', 'Odpowiedź w\u00a024\u00a0h, 7\u00a0dni w\u00a0tygodniu'),
    kroki: [
      { h3: 'Audyt Techniczny & CWV', opis: ['Eliminujemy błędy indeksowania, przyspieszamy ładowanie i poprawiamy architekturę linkowania wewnętrznego.'] },
      { h3: 'Content Marketing', opis: ['Tworzymy klastry tematyczne oraz semantyczne treści odpowiadające na pytania użytkowników i intencje wyszukiwania. Sprawdź nasz ', ['link', 'poradnik o opiniach Google', OPINIE], '. Zasady pisania tych tekstów: ', ['link', 'copywriting SEO', '/copywriting-seo'], '.'] },
      { h3: 'Budowanie Autorytetu', opis: ['Pozyskujemy jakościowe odnośniki z cenionych portali, systematycznie budując zaufanie i autorytet Twojej domeny. Zakres i ceny: ', ['link', 'link building', '/link-building'], '.'] },
    ],
  },
  en: {
    nad: 'Process',
    tytul: 'How We Work',
    wstep: 'A three-step growth strategy based on hard analytical data.',
    krok: 'Step',
    wycena: zPodpisem('Get Proposal', 'Reply within 24\u00a0h, 7\u00a0days a\u00a0week'),
    kroki: [
      { h3: 'Technical Audit & Search Engine Optimization', opis: ['We eliminate indexing errors, speed up loading times, and improve internal linking architecture.'] },
      { h3: 'Content Marketing & SEO Digital Strategy', opis: ['We create topical clusters and semantic content answering user queries and search intent. Check out our ', ['link', 'Google reviews guide', OPINIE], '. How we write this content: ', ['link', 'SEO copywriting', '/copywriting-seo'], '.'] },
      { h3: 'Authority Building & Search Optimisation', opis: ['We acquire high-quality backlinks from respected portals, systematically building trust and authority for your domain. Scope and pricing: ', ['link', 'link building services', '/link-building'], '.'] },
    ],
  },
};
