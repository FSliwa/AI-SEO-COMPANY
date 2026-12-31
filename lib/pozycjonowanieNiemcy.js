// /pozycjonowanie-stron-w-niemczech: strona usługi tylko po polsku (StronaTresci), 24.12.2026.
// Fakty zewnętrzne: .audyt/fakty/rynki.json. Ceny: CENY z narzedziaLiczby.js (netto).

import { cena } from './narzedziaLiczby.js';
import { zPodpisem } from './nowa/uslugaPozycjonowanie.js';

const a = (href, tekst) => `<a href="${href}">${tekst}</a>`;

const G_REGIONY = 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites';
const G_HREFLANG = 'https://developers.google.com/search/docs/specialty/international/localized-versions';
const G_ADAPTIVE = 'https://developers.google.com/search/docs/specialty/international/locale-adaptive-pages';
const G_SPAM = 'https://developers.google.com/search/docs/essentials/spam-policies';
const G_WIZYTOWKA = 'https://support.google.com/business/answer/3038177?hl=en';
const DDG = 'https://www.gesetze-im-internet.de/ddg/__5.html';
const TDDDG = 'https://www.gesetze-im-internet.de/ttdsg/__25.html';

// Strony dla ludzi (odczyt 24.12.2026 przez eksport CSV i API tych samych serwisów: .audyt/fakty/rynki.json).
const statcounter = (urzadzenia, kraj) => `https://gs.statcounter.com/search-engine-market-share/${urzadzenia}/${kraj}`;
const SC_DE = statcounter('all', 'germany');
const SC_DE_DESKTOP = statcounter('desktop', 'germany');
const SC_DE_MOBILE = statcounter('mobile', 'germany');
const SC_PL = statcounter('all', 'poland');
const SC_PL_DESKTOP = statcounter('desktop', 'poland');
const SC_PL_MOBILE = statcounter('mobile', 'poland');

const eurostat = (zbior) => `https://ec.europa.eu/eurostat/databrowser/view/${zbior}/default/table`;
const LUDNOSC = eurostat('demo_gind');
const INTERNET = eurostat('isoc_ci_ifp_iu');
const ZAKUPY = eurostat('isoc_ec_ib20');

const zrodlo = (url, nazwa) => ({ url, nazwa, data: '2026-12-24' });

const OPIS = 'Pozycjonowanie stron w Niemczech: dane o rynku, domena .de czy katalog /de, hreflang, Impressum, zgoda na cookies, etapy prac i ceny netto.';

export const NIEMCY = {
  sciezka: '/pozycjonowanie-stron-w-niemczech',
  okruszek: 'Pozycjonowanie w Niemczech',
  tag: 'Pozycjonowanie zagraniczne',
  rodzic: { href: '/pozycjonowanie-stron-internetowych', pl: 'Pozycjonowanie stron', en: 'SEO services' },
  usluga: {
    nazwa: 'Pozycjonowanie stron w Niemczech',
    typ: 'Search engine optimization',
    opis: OPIS,
    obszar: ['Germany'],
    cenaOd: { nazwa: 'SEO Standard', waluta: 'PLN', kwota: 1900 },
  },
  dataCta: 'niemcy',
  ctaHero: zPodpisem('Wyceń projekt', 'Zapytaj o wejście na rynek niemiecki'),
  h1: 'Pozycjonowanie stron w Niemczech dla polskich firm',
  title: 'Pozycjonowanie stron w Niemczech dla polskich firm',
  description: OPIS,
  opis: OPIS,
  zrodlaDanych: 'Dane: Statcounter (listopad 2026), Eurostat, dokumentacja Google, niemieckie ustawy DDG i TDDDG. Sprawdzone 24 grudnia 2026.',
  answer: `<strong>Pozycjonowanie stron w Niemczech</strong> wymaga osobnych adresów po niemiecku, fraz dobranych do niemieckich wyszukiwań, poprawnego hreflang i linków. Samo tłumaczenie polskiej strony zwykle nie wystarcza. Do tego dochodzą wymogi niemieckiego prawa, między innymi Impressum i zgoda na cookies. Pakiet SEO Standard kosztuje od ${cena('seoStandard')} netto miesięcznie.`,
  published: '2026-12-24',
  updated: '2026-12-24',
  sections: [
    {
      id: 'rynek-niemiecki-w-liczbach',
      etykieta: 'Dane',
      h2: 'Rynek niemiecki w liczbach',
      html: '<p>SEO w Niemczech to przede wszystkim praca pod Google. Na komputerach duży udział ma jednak także Bing. Dla porównania obok podajemy dane dla Polski.</p>',
      tabela: {
        id: 'niemcy-polska-liczby',
        caption: 'Niemcy i Polska: ludność, internet i udziały wyszukiwarek',
        columns: [
          { key: 'wskaznik', label: 'Wskaźnik' },
          { key: 'niemcy', label: 'Niemcy' },
          { key: 'polska', label: 'Polska' },
        ],
        rows: [
          { id: 'ludnosc', wskaznik: 'Ludność, 1 stycznia 2026 (Eurostat)', niemcy: '83 467 117', polska: '36 332 765' },
          { id: 'internet', wskaznik: 'Osoby korzystające z internetu w ostatnich 3 miesiącach, 2026', niemcy: '94,61%', polska: '91,39%' },
          { id: 'zakupy', wskaznik: 'Osoby kupujące online w ostatnich 12 miesiącach, 2026', niemcy: '81,45%', polska: '72,88%' },
          { id: 'google', wskaznik: 'Google, wszystkie urządzenia, listopad 2026', niemcy: '87,87%', polska: '89,04%' },
          { id: 'bing', wskaznik: 'Bing, wszystkie urządzenia, listopad 2026', niemcy: '6,55%', polska: '7,85%' },
          { id: 'google-desktop', wskaznik: 'Google na komputerach, listopad 2026', niemcy: '70,34%', polska: '81,25%' },
          { id: 'bing-desktop', wskaznik: 'Bing na komputerach, listopad 2026', niemcy: '18,97%', polska: '15,12%' },
          { id: 'google-mobile', wskaznik: 'Google na telefonach, listopad 2026', niemcy: '96,44%', polska: '96,07%' },
        ],
        przypis: 'Udziały wyszukiwarek: Statcounter. Ludność, internet i zakupy online: Eurostat.',
      },
      htmlPo: '<p>Jeśli Twoi klienci to firmy, które szukają dostawców na komputerze, sprawdź też widoczność w Bing. Sama pozycja w niemieckim Google nie pokazuje całego obrazu.</p>',
    },
    {
      id: 'dlaczego-samo-tlumaczenie-nie-wystarcza',
      etykieta: 'Frazy',
      h2: 'Dlaczego samo tłumaczenie nie wystarcza',
      html: '<p>Niemiecki klient nie wpisuje w Google dosłownego przekładu polskiej frazy. Używa słów, które sam zna z pracy i z rynku. Trzy przykłady:</p>',
      tabela: {
        id: 'frazy-pl-de',
        caption: 'Polskie pojęcie, dosłowne tłumaczenie i niemiecka fraza',
        columns: [
          { key: 'pl', label: 'Po polsku' },
          { key: 'doslownie', label: 'Dosłownie po niemiecku' },
          { key: 'szukane', label: 'Czego szukają Niemcy' },
        ],
        rows: [
          { id: 'produkcja', pl: 'produkcja na zlecenie', doslownie: 'Produktion auf Auftrag', szukane: 'Lohnfertigung' },
          { id: 'agencja', pl: 'agencja pozycjonowania', doslownie: 'Positionierungsagentur', szukane: 'SEO Agentur' },
          { id: 'wizytowka', pl: 'wizytówka Google', doslownie: 'Google Visitenkarte', szukane: 'Google Unternehmensprofil' },
        ],
      },
      htmlPo: `<p>Dlatego zaczynamy od badania fraz po niemiecku, a dopiero potem piszemy teksty. Google uznaje wersje językowe za duplikaty tylko wtedy, gdy ${a(G_HREFLANG, 'główna treść pozostaje nieprzetłumaczona')}.</p><p>Uważaj też na masowe tłumaczenie automatyczne. ${a(G_SPAM, 'Zasady Google dotyczące spamu')} wymieniają tłumaczenie wśród automatycznych przekształceń, które mogą być nadużyciem. Dotyczy to wielu stron, które dają użytkownikom niewiele wartości.</p>`,
      h3: [
        {
          id: 'nasze-wlasne-doswiadczenie',
          h3: 'Nasze doświadczenie z wersją niemiecką',
          html: `<p>Sami prowadzimy niemiecką wersję tej strony: 93 adresy w katalogu /de, z frazami zbadanymi po niemiecku, hreflang i Impressum. Działa od niedawna, więc nie pokazujemy jej jako dowodu wyników.</p><p>Dla STANIAX przygotowaliśmy wersje /de i /en, pod Niemcy i USA.</p>`,
        },
      ],
    },
    {
      id: 'domena-de-katalog-czy-subdomena',
      etykieta: 'Adresy',
      h2: 'Domena .de, katalog /de czy subdomena',
      html: `<p>Każda wersja językowa powinna mieć własny adres. ${a(G_REGIONY, 'Google zaleca osobne adresy URL')} zamiast zmiany języka przez pliki cookie lub ustawienia przeglądarki. Wybór adresu wygląda tak:</p>`,
      tabela: {
        id: 'warianty-adresu',
        caption: 'Warianty adresu dla wersji niemieckiej według dokumentacji Google',
        columns: [
          { key: 'wariant', label: 'Wariant' },
          { key: 'plusy', label: 'Zalety' },
          { key: 'minusy', label: 'Wady' },
        ],
        rows: [
          { id: 'cctld', wariant: 'Domena .de (np. firma.de)', plusy: 'Silny sygnał, że strona jest kierowana do Niemiec', minusy: 'Koszt, więcej infrastruktury, tylko jeden kraj' },
          { id: 'katalog', wariant: 'Katalog na obecnej domenie (np. firma.com/de/)', plusy: 'Łatwy start i mało utrzymania', minusy: 'Z adresu nie zawsze widać kraj, jedna lokalizacja serwera, trudniej rozdzielić serwisy' },
          { id: 'subdomena', wariant: 'Subdomena (np. de.firma.com)', plusy: 'Łatwy start, dowolna lokalizacja serwera, łatwo rozdzielić serwisy', minusy: 'Z samego adresu nie zawsze widać, czy „de” to język, czy kraj' },
        ],
        przypis: 'Google opisuje katalogi dla domen ogólnych, takich jak .com. Źródło: Google Search Central.',
      },
      htmlPo: `<p>Przy katalogu /de masz jedną domenę i jedno miejsce, do którego prowadzą linki. Domena .de nie obejmie osobno Austrii ani Szwajcarii, bo wskazuje jeden kraj.</p>`,
      h3: [
        {
          id: 'hreflang',
          h3: 'Hreflang i przekierowania',
          html: `<ul><li>Każda wersja językowa wskazuje siebie i wszystkie pozostałe wersje.</li><li>Gdy dwie strony nie wskazują na siebie nawzajem, ${a(G_HREFLANG, 'Google ignoruje te znaczniki')}.</li><li>W hreflang podajesz język, np. <code>de</code>, i opcjonalnie region, np. <code>de-DE</code>. Sam kod kraju jest błędem.</li><li>Google ${a(G_REGIONY, 'odradza automatyczne przekierowania')} według domniemanego języka użytkownika.</li><li>Strona, która zmienia treść zależnie od lokalizacji pod jednym adresem, ${a(G_ADAPTIVE, 'może nie zostać w całości zaindeksowana')}.</li></ul><p>Meta tagi z geolokalizacją nie pomogą, bo Google je ignoruje.</p>`,
        },
      ],
    },
    {
      id: 'impressum-i-zgoda-na-cookies',
      etykieta: 'Prawo',
      h2: 'Impressum i zgoda na cookies',
      html: `<p>Poniżej są wymogi niemieckiego prawa w brzmieniu ustaw. Czy i jak dotyczą polskiej firmy, powinien ocenić prawnik. To nie jest porada prawna.</p>`,
      h3: [
        {
          id: 'impressum',
          h3: 'Impressum (§ 5 DDG)',
          html: `<p>${a(DDG, '§ 5 ustawy DDG')} obejmuje dostawców usług cyfrowych świadczonych zarobkowo, zwykle odpłatnie. Dane muszą być łatwo rozpoznawalne, bezpośrednio dostępne i stale widoczne. Między innymi:</p><ul><li>nazwa i adres siedziby,</li><li>dla osób prawnych forma prawna i osoba uprawniona do reprezentacji,</li><li>dane do szybkiego kontaktu elektronicznego, w tym adres e-mail,</li><li>rejestr handlowy lub podobny oraz numer wpisu,</li><li>numer VAT lub identyfikator gospodarczy, jeśli firma go ma.</li></ul>`,
        },
        {
          id: 'zgoda-na-cookies',
          h3: 'Zgoda na cookies (§ 25 TDDDG)',
          html: `<p>Według ${a(TDDDG, '§ 25 ustawy TDDDG')} zapis i odczyt informacji na urządzeniu użytkownika wymaga zgody. Zgoda ma opierać się na jasnej informacji i spełniać wymogi RODO.</p><p>Wyjątki obejmują dostęp potrzebny wyłącznie do przesłania wiadomości przez sieć. Obejmują też to, co jest bezwzględnie konieczne do usługi, o którą użytkownik wyraźnie prosi.</p>`,
        },
      ],
    },
    {
      id: 'krok-po-kroku',
      etykieta: 'Proces',
      h2: 'Jak prowadzimy pozycjonowanie stron w Niemczech krok po kroku',
      html: `<ol><li><strong>Cel i oferta.</strong> Ustalamy, co chcesz sprzedawać w Niemczech i kto ma to kupować.</li><li><strong>Frazy po niemiecku.</strong> Szukamy słów, których używają Twoi klienci, a nie przekładu polskiej listy.</li><li><strong>Adresy.</strong> Wybieramy katalog /de, subdomenę albo domenę .de.</li><li><strong>Technika.</strong> Ustawiamy hreflang, adresy kanoniczne, mapę strony i pomiar w Google Search Console.</li><li><strong>Treść.</strong> Piszemy strony oferty pod niemieckie zapytania. Przed publikacją powinna je sprawdzić osoba, która zna niemiecki i Twoją branżę.</li><li><strong>Elementy prawne.</strong> Przygotowujesz z prawnikiem Impressum, politykę prywatności i zgody. My wdrażamy je na stronie.</li><li><strong>Linki.</strong> Planujemy ${a('/link-building', 'link building')} ze stron związanych z Twoją branżą.</li><li><strong>Pomiar.</strong> Sprawdzamy wyświetlenia, kliknięcia i zapytania z Niemiec, a potem poprawiamy plan.</li></ol><p>Jeśli produkujesz dla firm, zobacz też ${a('/seo-dla-firm-produkcyjnych-b2b', 'SEO dla firm produkcyjnych B2B')}. Nie obiecujemy pozycji ani wyników, bo o kolejności decyduje Google.</p>`,
    },
    {
      id: 'wizytowka-google-w-niemczech',
      etykieta: 'Mapy',
      h2: 'Wizytówka Google w Niemczech',
      html: `<p>Wizytówkę możesz mieć tylko tam, gdzie firma naprawdę działa. Wynika to z ${a(G_WIZYTOWKA, 'zasad Profilu Firmy w Google')}.</p><ul><li>Wirtualne biuro, czyli wynajęty adres pocztowy bez działalności, nie kwalifikuje się do wizytówki.</li><li>Biuro coworkingowe wymaga czytelnego oznaczenia, przyjmowania klientów i własnych pracowników w godzinach otwarcia.</li><li>Firma dojeżdżająca do klientów, bez oznaczonego lokalu, ma jeden profil obszaru działania i ukrywa adres.</li><li>Obszar działania zasadniczo nie powinien sięgać dalej niż około 2 godziny jazdy od bazy.</li></ul><p>Jeśli nie masz w Niemczech miejsca ani dojazdów w tym zasięgu, nie zakładaj tam wizytówki. Skup się na wynikach organicznych.</p>`,
    },
    {
      id: 'ceny',
      etykieta: 'Cennik',
      h2: 'Ceny',
      html: '<p>To są ceny naszych usług SEO. Kwoty są netto.</p>',
      tabela: {
        id: 'ceny-netto',
        caption: 'Ceny usług AI SEO COMPANY, netto',
        columns: [
          { key: 'usluga', label: 'Usługa' },
          { key: 'cena', label: 'Cena netto' },
          { key: 'uwagi', label: 'Uwagi' },
        ],
        rows: [
          { id: 'audyt', usluga: 'Audyt SEO jako osobna usługa', cena: `od ${cena('audytSeo')}`, uwagi: 'Jednorazowo' },
          { id: 'standard', usluga: 'SEO Standard', cena: `od ${cena('seoStandard')} miesięcznie`, uwagi: 'Umowa miesięczna' },
          { id: 'premium', usluga: 'SEO Premium', cena: `${cena('seoPremium')} miesięcznie`, uwagi: 'Umowa miesięczna' },
          { id: 'booster', usluga: 'Booster Pack z nową stroną', cena: `${cena('boosterPack')} miesięcznie`, uwagi: 'Umowa na minimum 3 miesiące' },
        ],
      },
      htmlPo: `<p>Zakres wersji niemieckiej, w tym teksty, potwierdzamy w wycenie przed startem. Pełne pakiety opisuje ${a('/cennik-pozycjonowania', 'cennik pozycjonowania')}.</p>`,
    },
    {
      id: 'kiedy-to-nie-ma-sensu',
      etykieta: 'Ograniczenia',
      h2: 'Kiedy to nie ma sensu',
      html: '<ul><li>Nie możesz obsłużyć zapytania po niemiecku ani po angielsku.</li><li>Nie dostarczasz do Niemiec i nie planujesz tego robić.</li><li>Liczysz na zapytania w ciągu kilku tygodni. SEO na nowym rynku zwykle potrzebuje czasu.</li><li>Budżet wystarcza tylko na tłumaczenie, bez treści pod frazy i bez linków.</li><li>Polska strona oferty nie przynosi jeszcze zapytań i nie wiesz dlaczego. Najpierw napraw ją.</li></ul>',
    },
  ],
  faqTytul: 'Pytania o rynek niemiecki',
  faq: [
    {
      question: 'Ile kosztuje pozycjonowanie stron w Niemczech?',
      answer: `SEO Standard kosztuje od ${cena('seoStandard')} netto miesięcznie, a SEO Premium ${cena('seoPremium')} netto. Zakres wersji niemieckiej potwierdzamy w wycenie. Szczegóły podaje <a href="/cennik-pozycjonowania">cennik pozycjonowania</a>.`,
    },
    {
      question: 'Czy potrzebuję domeny .de?',
      answer: 'Nie zawsze. Domena .de to silny sygnał kierowania do Niemiec, ale oznacza dodatkowy koszt i obejmuje jeden kraj. Katalog /de na obecnej domenie jest łatwiejszy w utrzymaniu.',
    },
    {
      question: 'Czy wystarczy przetłumaczyć stronę wtyczką?',
      answer: 'Zwykle nie. Tłumaczenie nie dobiera fraz, których szukają Niemcy. Masowe tłumaczenie automatyczne o małej wartości może też naruszać zasady Google dotyczące spamu.',
    },
    {
      question: 'Czy polska firma musi mieć Impressum?',
      answer: `Obowiązek Impressum wynika z <a href="${DDG}">§ 5 DDG</a>. Czy dotyczy polskiej firmy kierującej ofertę do Niemiec, powinien ocenić prawnik.`,
    },
    {
      question: 'Czy mogę mieć wizytówkę Google w Niemczech bez biura?',
      answer: 'Wirtualne biuro się nie kwalifikuje. Firma dojeżdżająca do klientów może mieć profil obszaru działania, zasadniczo do około 2 godzin jazdy od bazy.',
    },
    {
      question: 'Kiedy zobaczę efekty w niemieckim Google?',
      answer: 'Nie podajemy terminu ani pozycji, bo zależą od konkurencji, treści i linków. Postęp mierzymy w Google Search Console: wyświetlenia, kliknięcia i zapytania z Niemiec.',
    },
  ],
  sources: [
    zrodlo(SC_DE, 'Statcounter: wyszukiwarki w Niemczech, wszystkie urządzenia, listopad 2026'),
    zrodlo(SC_DE_DESKTOP, 'Statcounter: wyszukiwarki w Niemczech na komputerach, listopad 2026'),
    zrodlo(SC_DE_MOBILE, 'Statcounter: wyszukiwarki w Niemczech na telefonach, listopad 2026'),
    zrodlo(SC_PL, 'Statcounter: wyszukiwarki w Polsce, wszystkie urządzenia, listopad 2026'),
    zrodlo(SC_PL_DESKTOP, 'Statcounter: wyszukiwarki w Polsce na komputerach, listopad 2026'),
    zrodlo(SC_PL_MOBILE, 'Statcounter: wyszukiwarki w Polsce na telefonach, listopad 2026'),
    zrodlo(LUDNOSC, 'Eurostat demo_gind: ludność Niemiec i Polski'),
    zrodlo(INTERNET, 'Eurostat isoc_ci_ifp_iu: korzystanie z internetu w Niemczech i w Polsce'),
    zrodlo(ZAKUPY, 'Eurostat isoc_ec_ib20: zakupy online w Niemczech i w Polsce'),
    zrodlo(G_REGIONY, 'Google Search Central: witryny dla wielu regionów i języków'),
    zrodlo(G_HREFLANG, 'Google Search Central: zlokalizowane wersje stron i hreflang'),
    zrodlo(G_ADAPTIVE, 'Google Search Central: strony dostosowujące się do lokalizacji'),
    zrodlo(G_SPAM, 'Google Search Central: zasady dotyczące spamu'),
    zrodlo(G_WIZYTOWKA, 'Pomoc Profilu Firmy w Google: wytyczne dotyczące reprezentowania firmy'),
    zrodlo(DDG, 'DDG § 5: Allgemeine Informationspflichten'),
    zrodlo(TDDDG, 'TDDDG § 25: Schutz der Privatsphäre bei Endeinrichtungen'),
  ],
  cta: {
    tekst: 'Zapytaj o wejście na rynek niemiecki',
    plan: 'standard',
    linki: [
      { tekst: 'Cennik pozycjonowania', href: '/cennik-pozycjonowania' },
      { tekst: 'SEO dla firm produkcyjnych B2B', href: '/seo-dla-firm-produkcyjnych-b2b' },
    ],
  },
};
