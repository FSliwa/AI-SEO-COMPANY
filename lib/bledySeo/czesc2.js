// Strony błędów SEO, część 2 (24.12.2026): Open Graph, noindex, sitemap.xml, 404 i zepsute linki, przekierowanie 301.
// Liczby z migawki statystyk audytu (statystyki.js), fakty o Google z .audyt/fakty/bledy.json.
import { PROBA, procent, zDomen } from './statystyki.js';
import { AUDYT } from '../narzedziaLiczby.js';

const DZIS = '2026-12-24';
const dzien = (iso) => iso.split('-').reverse().join('.');
const PROBKA = `najnowsze audyty ${PROBA.domen} domen z okresu od ${dzien(PROBA.od)} do ${dzien(PROBA.do)}, odczyt ${dzien(PROBA.odczyt)}`;
const ZRODLA_DANYCH = `Dane: nasz darmowy audyt SEO, ${PROBKA}. Fakty o Google i standardach z dokumentacji podanej w źródłach, sprawdzonej ${dzien(DZIS)}.`;
const a = (href, tekst) => `<a href="${href}">${tekst}</a>`;
const AUDYT_LINK = a('/narzedzia/audyt-seo', 'darmowy audyt SEO');
const RAPORT = a('/raport-bledow-seo-w-polsce', 'raporcie błędów SEO');

const RODZIC = { href: '/raport-bledow-seo-w-polsce', pl: 'Raport błędów SEO', en: 'SEO errors report' };
const CTA = {
  tekst: 'Sprawdź swoją stronę w darmowym audycie',
  plan: 'standard',
  linki: [
    { tekst: 'Uruchom darmowy audyt SEO', href: '/narzedzia/audyt-seo' },
    { tekst: 'Zobacz raport błędów SEO', href: '/raport-bledow-seo-w-polsce' },
  ],
};

const zrodlo = (url, nazwa) => ({ url, nazwa, data: DZIS });
const G = 'https://developers.google.com/search/docs';
const S_TITLE = zrodlo(`${G}/appearance/title-link`, 'Google Search Central: linki z tytułami w wynikach');
const S_NOINDEX = zrodlo(`${G}/crawling-indexing/block-indexing`, 'Google Search Central: blokowanie indeksowania przez noindex');
const S_MAPA_PRZEGLAD = zrodlo(`${G}/crawling-indexing/sitemaps/overview`, 'Google Search Central: czym jest mapa witryny');
const S_MAPA_BUDOWA = zrodlo(`${G}/crawling-indexing/sitemaps/build-sitemap`, 'Google Search Central: tworzenie mapy witryny');
const S_HTTP = zrodlo(`${G}/crawling-indexing/http-network-errors`, 'Google: kody HTTP i błędy sieci a roboty Google');
const S_SOFT = zrodlo(`${G}/crawling-indexing/troubleshoot-crawling-errors`, 'Google Search Central: rozwiązywanie błędów indeksowania (soft 404)');
const S_BUDZET = zrodlo(`${G}/crawling-indexing/large-site-managing-crawl-budget`, 'Google: zarządzanie budżetem indeksowania w dużych witrynach');
const S_LINKI = zrodlo(`${G}/crawling-indexing/links-crawlable`, 'Google Search Central: linki, które Google może śledzić');
const S_PRZENOSINY = zrodlo(`${G}/crawling-indexing/site-move-with-url-changes`, 'Google Search Central: przenoszenie witryny ze zmianą adresów');
const S_KANONICZNE = zrodlo(`${G}/crawling-indexing/consolidate-duplicate-urls`, 'Google Search Central: scalanie duplikatów adresów');

const wspolne = (slug) => ({
  slug,
  sciezka: `/bledy-seo/${slug}`,
  rodzic: RODZIC,
  dataCta: `blad_${slug.replace(/-/g, '_')}`,
  published: DZIS,
  updated: DZIS,
  zrodlaDanych: ZRODLA_DANYCH,
  cta: CTA,
});

const kolumnyZleDobrze = [
  { key: 'co', label: 'Element' },
  { key: 'zle', label: 'Źle' },
  { key: 'dobrze', label: 'Dobrze' },
];

// ---------------------------------------------------------------------------------------------
const OPEN_GRAPH = {
  ...wspolne('open-graph'),
  title: 'Open Graph i og image: jak naprawić podgląd linku',
  description: 'Open Graph i og image decydują o podglądzie linku w social mediach. Zobacz, jak sprawdzić znaczniki w 2 minuty i poprawić je w WordPressie i kodzie.',
  nazwa: 'Brak Open Graph',
  okruszek: 'Open Graph',
  tag: 'Błąd SEO: podgląd linku',
  h1: 'Open Graph i og image: jak naprawić podgląd linku',
  answer: `<strong>Open Graph</strong> to znaczniki w kodzie strony, które opisują podgląd linku. Tag <strong>og image</strong> wskazuje obrazek. W naszej próbie ${procent('brak_og')} domen (${zDomen('brak_og')}) miało podstronę bez og:title i og:image. Dodaj cztery wymagane właściwości: og:title, og:type, og:image i og:url.`,
  opis: 'Co to są znaczniki Open Graph i og image, jak często ich brakuje, jak je sprawdzić i jak dodać w WordPressie oraz własnym kodzie.',
  sections: [
    {
      id: 'czym-jest',
      h2: 'Co to jest Open Graph i og image',
      html: '<p>Gdy ktoś wkleja link na Facebooku czy LinkedIn, serwis buduje kartę z tytułem i obrazkiem. Czyta do tego znaczniki <code>&lt;meta property="og:..."&gt;</code> z sekcji <code>&lt;head&gt;</code>.</p><p>Protokół Open Graph wymaga na każdej stronie czterech właściwości: <code>og:title</code>, <code>og:type</code>, <code>og:image</code> i <code>og:url</code>. Opis <code>og:description</code> nie należy do tej czwórki, ale warto go dodać.</p>',
    },
    {
      id: 'jak-czesto',
      h2: 'Jak często brakuje znaczników Open Graph',
      html: `<p>Problem wystąpił w ${procent('brak_og')} badanych domen, czyli ${zDomen('brak_og')}. Próba to ${PROBKA}.</p><p>Audyt sprawdza do ${AUDYT.stron} podstron domeny. Zgłasza błąd, gdy indeksowalna podstrona nie ma ani <code>og:title</code>, ani <code>og:image</code>. Wystarczy jedna taka podstrona, żeby domena trafiła do statystyki. Strona tylko z tytułem przejdzie ten test, choć jej podgląd nadal będzie bez obrazka.</p><p>To próba firm i osób, które same uruchomiły audyt. Nie opisuje całego polskiego internetu. Pełną listę błędów znajdziesz w ${RAPORT}.</p>`,
    },
    {
      id: 'co-mowi-google',
      h2: 'Czy Open Graph wpływa na pozycje w Google',
      html: '<p>Google wymienia zawartość <code>og:title</code> wśród źródeł, z których automatycznie buduje tytuł w wynikach. Obok niej czyta między innymi element <code>&lt;title&gt;</code> i nagłówki.</p><p>Nie znaleźliśmy oficjalnego stanowiska Google, że Open Graph jest czynnikiem rankingowym, ani że nim nie jest. Traktuj te znaczniki przede wszystkim jako sposób na czytelny podgląd linku. Nie obiecuj sobie po nich wzrostu pozycji.</p>',
    },
    {
      id: 'jak-sprawdzic',
      h2: 'Jak sprawdzić og image w 2 minuty',
      html: '<ol><li>Otwórz podstronę i wyświetl jej źródło (Ctrl+U, na Macu Cmd+Option+U).</li><li>Wyszukaj w źródle <code>og:</code>.</li><li>Skopiuj adres z <code>og:image</code> i otwórz go w nowej karcie. Powinien pokazać obrazek.</li><li>Sprawdź nie tylko stronę główną, lecz także ofertę i jeden wpis blogowy.</li></ol><p>Z terminala możesz użyć polecenia <code>curl -s https://twojadomena.pl/ | grep -i "og:"</code>.</p>',
    },
    {
      id: 'jak-naprawic',
      h2: 'Jak naprawić podgląd linku',
      html: '<p>Minimalny zestaw w sekcji head wygląda tak:</p><p><code>&lt;meta property="og:title" content="Audyt instalacji dla hal"&gt;</code><br><code>&lt;meta property="og:type" content="website"&gt;</code><br><code>&lt;meta property="og:url" content="https://twojadomena.pl/audyt"&gt;</code><br><code>&lt;meta property="og:image" content="https://twojadomena.pl/grafiki/audyt.jpg"&gt;</code></p>',
      tabela: {
        id: 'tabela-og',
        caption: 'Znaczniki Open Graph: źle i dobrze',
        columns: kolumnyZleDobrze,
        rows: [
          { id: 'adres-obrazka', co: 'Adres og:image', zle: '/grafiki/audyt.jpg', dobrze: 'https://twojadomena.pl/grafiki/audyt.jpg' },
          { id: 'tytul', co: 'og:title', zle: 'Ten sam tytuł na każdej podstronie', dobrze: 'Tytuł opisujący konkretną podstronę' },
          { id: 'url', co: 'og:url', zle: 'Adres strony głównej wszędzie', dobrze: 'Adres kanoniczny danej podstrony' },
          { id: 'obraz', co: 'Obrazek', zle: 'Samo logo albo plik, który zwraca 404', dobrze: 'Czytelna grafika związana z treścią' },
        ],
      },
    },
    {
      id: 'wordpress-i-kod',
      h2: 'WordPress i własny kod',
      html: '<p><strong>WordPress.</strong> Wtyczki SEO zwykle generują znaczniki Open Graph. Włącz tę opcję, ustaw obrazek domyślny i dodaj obrazki wyróżniające do wpisów. Sprawdź, czy motyw nie wstawia drugiego, sprzecznego zestawu.</p><p><strong>Własny kod.</strong> Generuj znaczniki w szablonie z tych samych danych, co tytuł i opis strony. Wstawiaj je po stronie serwera. Nie wszystkie roboty uruchamiają JavaScript.</p>',
    },
    {
      id: 'po-poprawce',
      h2: 'Jak przetestować podgląd po poprawce',
      html: '<p>Po wdrożeniu sprawdź źródło strony jeszcze raz. Upewnij się, że każdy znacznik występuje tylko raz. Potem przetestuj adres w narzędziu podglądu linków serwisu, na którym publikujesz.</p><ul><li>Czy tytuł mówi, co znajdę po kliknięciu?</li><li>Czy opis nie urywa się w połowie ważnej informacji?</li><li>Czy tekst na grafice da się przeczytać na telefonie?</li><li>Czy ważne elementy grafiki nie leżą przy samych krawędziach?</li></ul><p>Serwisy przycinają obrazki na różne sposoby. Dlatego zostaw margines wokół napisów i logo. Jeśli wysyłasz ofertę w wiadomości, wklej link najpierw do siebie. Zobaczysz to samo, co odbiorca.</p>',
    },
    {
      id: 'czeste-bledy',
      h2: 'Częste błędy przy og image',
      html: '<ul><li>Znaczniki są tylko na stronie głównej.</li><li>Obrazek stoi za logowaniem albo jest zablokowany dla robotów.</li><li>Kopia szablonu zostawia cudzy tytuł lub adres.</li><li>Po poprawce serwis społecznościowy nadal pokazuje starą kartę z pamięci podręcznej. Użyj jego narzędzia do podglądu linków.</li></ul>' + `<p>Przy okazji sprawdź ${a('/bledy-seo/meta-title-i-naglowek-h1', 'tytuł strony i nagłówek H1')} oraz ${a('/bledy-seo/meta-description', 'opis meta')}.</p>`,
    },
  ],
  faqTytul: 'Pytania o Open Graph',
  faq: [
    { question: 'Czy brak znaczników Open Graph obniża pozycje w Google?', answer: 'Nie znaleźliśmy oficjalnej informacji, która by to potwierdzała. Google wymienia natomiast og:title jako jedno ze źródeł tytułu w wynikach.' },
    { question: 'Które znaczniki Open Graph są wymagane?', answer: 'Protokół wymienia cztery: <code>og:title</code>, <code>og:type</code>, <code>og:image</code> i <code>og:url</code>.' },
    { question: 'Dlaczego og image się nie wyświetla?', answer: 'Sprawdź, czy adres obrazka jest pełny i otwiera się bez logowania. Potem odśwież pamięć podręczną w narzędziu danego serwisu.' },
    { question: 'Czy każda podstrona potrzebuje osobnego obrazka?', answer: 'Nie musi. Jedna grafika domyślna wystarczy na start. Osobne obrazki warto dać ofercie i artykułom, które udostępniasz.' },
  ],
  sources: [zrodlo('https://ogp.me/', 'The Open Graph protocol'), S_TITLE, zrodlo(`${G}/crawling-indexing/javascript/javascript-seo-basics`, 'Google Search Central: podstawy SEO dla JavaScriptu')],
};

// ---------------------------------------------------------------------------------------------
const NOINDEX = {
  ...wspolne('noindex'),
  title: 'Noindex: kiedy to błąd i jak usunąć go ze strony',
  description: 'Noindex usuwa stronę z wyników Google. Sprawdź, które podstrony mają noindex celowo, a które przez pomyłkę, i jak to naprawić w WordPressie i kodzie.',
  nazwa: 'Podstrony z noindex',
  okruszek: 'Noindex',
  tag: 'Błąd SEO: indeksowanie',
  h1: 'Noindex: celowe wyłączenie z Google czy przypadkowy błąd',
  answer: `<strong>Noindex</strong> to polecenie, by Google nie pokazywał strony w wynikach. W naszej próbie ${procent('noindex')} domen (${zDomen('noindex')}) miało co najmniej jedną taką podstronę. To nie zawsze błąd: koszyk czy strona z podziękowaniem często mają noindex celowo. Problemem jest noindex na ofercie, artykułach lub produktach.`,
  opis: 'Co robi noindex, kiedy jest celowy, jak go znaleźć w meta robots i nagłówku X-Robots-Tag oraz jak go bezpiecznie usunąć.',
  sections: [
    {
      id: 'co-to-jest',
      h2: 'Co robi noindex',
      html: '<p>Regułę zapisujesz w kodzie jako <code>&lt;meta name="robots" content="noindex"&gt;</code> albo w nagłówku odpowiedzi <code>X-Robots-Tag: noindex</code>.</p><p>Gdy Googlebot ją odczyta, Google całkowicie usuwa stronę z wyników wyszukiwania. Robi to także wtedy, gdy inne witryny do niej linkują.</p>',
    },
    {
      id: 'ile-domen',
      h2: 'Ile domen ma podstrony z noindex',
      html: `<p>Audyt znalazł noindex na co najmniej jednej podstronie w ${procent('noindex')} domen (${zDomen('noindex')}). Próba to ${PROBKA}. Sprawdzamy do ${AUDYT.stron} podstron każdej domeny.</p><p>Ta liczba nie mówi, że tyle stron ma błąd. Mówi tylko, że coś zostało wyłączone z indeksu. Stronę główną liczymy osobno. Noindex na stronie głównej: ${zDomen('noindex_glowna')}.</p><p>Inne wyniki znajdziesz w ${RAPORT}.</p>`,
      tabela: {
        id: 'tabela-noindex-kiedy',
        caption: 'Gdzie noindex ma sens, a gdzie szkodzi',
        columns: kolumnyZleDobrze,
        rows: [
          { id: 'koszyk', co: 'Koszyk i kasa', zle: 'W indeksie pojawiają się puste koszyki', dobrze: 'noindex' },
          { id: 'dziekujemy', co: 'Strona „dziękujemy”', zle: 'Widoczna w wynikach bez wysłania formularza', dobrze: 'noindex' },
          { id: 'oferta', co: 'Oferta, kategoria, produkt', zle: 'noindex po wersji testowej', dobrze: 'indeksowalna' },
          { id: 'blog', co: 'Artykuł, który ma przynosić ruch', zle: 'noindex ustawiony we wtyczce', dobrze: 'indeksowalny' },
        ],
      },
    },
    {
      id: 'co-mowi-google',
      h2: 'Noindex a robots.txt: co mówi dokumentacja Google',
      html: '<p>Reguła działa tylko wtedy, gdy strony nie blokuje <code>robots.txt</code>. Zablokowanego adresu robot nie pobiera, więc nigdy nie zobaczy noindex.</p><p>Dlatego nie łącz obu metod na tym samym adresie, gdy chcesz usunąć go z wyników. Najpierw pozwól go pobrać i zostaw noindex.</p>',
    },
    {
      id: 'jak-sprawdzic',
      h2: 'Jak sprawdzić noindex w 2 minuty',
      html: '<ol><li>Otwórz źródło strony (Ctrl+U) i wyszukaj <code>noindex</code>.</li><li>Sprawdź nagłówki: <code>curl -sI https://twojadomena.pl/oferta | grep -i x-robots-tag</code>.</li><li>W Google Search Console wklej adres w pole sprawdzania adresu URL.</li><li>Powtórz to dla stron, które mają sprzedawać: oferty, kategorii i cennika.</li></ol><p>Samo źródło nie wystarczy. Nagłówka serwera w nim nie zobaczysz.</p>',
    },
    {
      id: 'jak-usunac',
      h2: 'Jak usunąć przypadkowy noindex',
      html: '<p><strong>WordPress.</strong> Wejdź w Ustawienia, potem Czytanie. Odznacz „Proś wyszukiwarki o nieindeksowanie”. Następnie sprawdź ustawienia wtyczki SEO dla typów treści i pojedynczych wpisów.</p><p><strong>Własny kod.</strong> Poszukaj noindex w szablonach, middleware i konfiguracji serwera. Często zostaje warunek dla środowiska testowego, który działa też na produkcji.</p><p>Po poprawce poproś w Search Console o ponowne zindeksowanie najważniejszych adresów. Google sam decyduje, kiedy je odwiedzi i czy zaindeksuje.</p>',
      tabela: {
        id: 'tabela-noindex-kod',
        caption: 'Meta robots: źle i dobrze',
        columns: kolumnyZleDobrze,
        rows: [
          { id: 'oferta-meta', co: 'Strona oferty', zle: '<meta name="robots" content="noindex">', dobrze: 'brak meta robots albo content="index, follow"' },
          { id: 'srodowisko', co: 'Warunek w szablonie', zle: 'noindex dla wszystkich środowisk', dobrze: 'noindex tylko na wersji testowej' },
          { id: 'mapa', co: 'Mapa strony', zle: 'adres z noindex w sitemap.xml', dobrze: 'w mapie tylko adresy indeksowalne' },
        ],
      },
    },
    {
      id: 'decyzja',
      h2: 'Jak zdecydować, czy strona ma mieć noindex',
      html: '<p>Zadaj sobie jedno pytanie: czy chcę, żeby ktoś trafił na tę stronę prosto z Google? Jeśli tak, noindex trzeba usunąć. Jeśli nie, może zostać.</p><p>Przejrzyj listę wyłączonych adresów grupami. Zacznij od wersji językowych i całych katalogów, bo tam jedna pomyłka obejmuje wiele stron. Potem sprawdź pojedyncze wpisy.</p><p>Zapisz, które typy stron mają noindex celowo. Po przebudowie serwisu porównasz wynik z listą i szybko zauważysz różnicę. Noindex nie chroni też poufnych danych. Strona nadal otwiera się każdemu, kto zna jej adres. Do ochrony użyj logowania.</p>',
    },
    {
      id: 'czeste-bledy',
      h2: 'Częste błędy',
      html: `<ul><li>Cała wersja językowa ma noindex, bo powstała z kopii testowej.</li><li>Strona z noindex nadal jest w ${a('/bledy-seo/sitemap-xml', 'mapie strony XML')}.</li><li>Noindex dodany razem z blokadą w robots.txt.</li><li>Usunięta reguła z meta, a nagłówek serwera został.</li></ul>`,
    },
  ],
  faqTytul: 'Pytania o noindex',
  faq: [
    { question: 'Czy noindex to zawsze błąd?', answer: 'Nie. Koszyk, panel klienta czy strona z podziękowaniem często mają go celowo. Błędem jest noindex na stronie, która ma być widoczna w Google.' },
    { question: 'Czy robots.txt zastępuje noindex?', answer: 'Nie. Robots.txt blokuje pobieranie. Zablokowanej strony robot nie czyta, więc nie zobaczy też noindex.' },
    { question: 'Jak szybko strona wróci do Google po usunięciu noindex?', answer: 'Nie ma gwarantowanego terminu. Robot musi ponownie odwiedzić adres. Możesz poprosić o to w Google Search Console.' },
    { question: 'Gdzie może siedzieć noindex, którego nie widzę w kodzie?', answer: 'W nagłówku HTTP <code>X-Robots-Tag</code>. Sprawdzisz go w narzędziach deweloperskich przeglądarki albo poleceniem curl.' },
  ],
  sources: [S_NOINDEX],
};

// ---------------------------------------------------------------------------------------------
const SITEMAP = {
  ...wspolne('sitemap-xml'),
  title: 'Sitemap XML: mapa strony, błędy i poprawna budowa',
  description: 'Sitemap XML pomaga Google odkrywać podstrony. Zobacz, jak sprawdzić mapę strony, jakie adresy z niej usunąć i jak ją stworzyć w WordPressie lub kodzie.',
  nazwa: 'Mapa strony XML',
  okruszek: 'Sitemap XML',
  tag: 'Błąd SEO: mapa strony',
  h1: 'Sitemap XML: mapa strony, która nie wysyła sprzecznych sygnałów',
  answer: `<strong>Sitemap XML</strong> to plik z listą adresów, które mają trafić do wyszukiwarek. Brak mapy wykryliśmy w ${procent('brak_mapy')} domen (${zDomen('brak_mapy')}). Błędne adresy w mapie miało ${procent('mapa_bledne_adresy')} domen. Zostaw w niej tylko adresy z kodem 200, bez noindex, które same są swoją wersją kanoniczną.`,
  opis: 'Czym jest sitemap.xml, kiedy jest potrzebna, jakie adresy psują mapę strony i jak ją wygenerować oraz zgłosić w Search Console.',
  sections: [
    {
      id: 'czym-jest',
      h2: 'Czym jest sitemap XML (mapa strony)',
      html: '<p>To plik, zwykle pod adresem <code>/sitemap.xml</code>, z listą adresów Twojej witryny. Jeden plik może mieć najwyżej 50 000 adresów albo 50 MB bez kompresji. Większe serwisy dzielą listę na kilka map i spinają je plikiem indeksu.</p><p>Mapa dla robotów to coś innego niż strona „mapa witryny” z linkami dla ludzi.</p>',
    },
    {
      id: 'dwa-problemy',
      h2: 'Dwa problemy z mapą strony w naszej próbie',
      html: `<p>Próba to ${PROBKA}.</p><ul><li>Brak czytelnej mapy: ${procent('brak_mapy')} domen (${zDomen('brak_mapy')}).</li><li>Mapa z adresami, które nie powinny być indeksowane: ${procent('mapa_bledne_adresy')} domen (${zDomen('mapa_bledne_adresy')}).</li></ul><p>Drugi błąd jest w próbie częstszy niż pierwszy. Sama obecność pliku nie załatwia więc sprawy. Za błędny uznajemy adres z noindex, przekierowaniem, błędem lub innym adresem kanonicznym. Porównanie z innymi błędami znajdziesz w ${RAPORT}.</p>`,
    },
    {
      id: 'co-mowi-google',
      h2: 'Czego mapa strony nie robi',
      html: '<p>Google pisze jasno, że mapa pomaga odkrywać adresy. Nie gwarantuje jednak, że wszystkie zostaną pobrane i zaindeksowane. Część witryn w ogóle jej nie potrzebuje.</p><p>Google ignoruje też wartości <code>priority</code> i <code>changefreq</code>. Nie trać czasu na ich ustawianie. Mapa nie zastępuje linków wewnętrznych: ważne strony powinny mieć link z innej podstrony.</p>',
    },
    {
      id: 'jak-sprawdzic',
      h2: 'Jak sprawdzić sitemap.xml w 2 minuty',
      html: '<ol><li>Otwórz <code>/robots.txt</code> i poszukaj wiersza <code>Sitemap:</code>.</li><li>Otwórz wskazany plik albo <code>/sitemap.xml</code> i <code>/sitemap_index.xml</code>.</li><li>Kliknij kilka adresów. Żaden nie powinien zwracać błędu ani przekierowywać.</li><li>Poszukaj adresów testowych, z parametrami lub w wersji <code>http://</code>.</li><li>W Search Console otwórz raport map witryn i sprawdź, czy plik został odczytany.</li></ol>',
    },
    {
      id: 'jak-naprawic',
      h2: 'Jak naprawić mapę strony',
      html: '<p>Poprawny wpis jest krótki: <code>&lt;url&gt;&lt;loc&gt;https://twojadomena.pl/oferta&lt;/loc&gt;&lt;/url&gt;</code>. W <code>robots.txt</code> dodaj <code>Sitemap: https://twojadomena.pl/sitemap.xml</code>.</p>',
      tabela: {
        id: 'tabela-mapa',
        caption: 'Adresy w sitemap.xml: źle i dobrze',
        columns: kolumnyZleDobrze,
        rows: [
          { id: 'przekierowanie', co: 'Przekierowanie', zle: 'stary adres, który zwraca 301', dobrze: 'adres docelowy' },
          { id: 'blad', co: 'Błąd', zle: 'usunięta strona z kodem 404', dobrze: 'brak wpisu' },
          { id: 'noindex', co: 'Noindex', zle: 'koszyk lub strona testowa', dobrze: 'tylko strony do wyników' },
          { id: 'wariant', co: 'Wariant adresu', zle: 'http:// i adres z parametrem', dobrze: 'kanoniczny adres https://' },
        ],
      },
    },
    {
      id: 'wordpress-i-kod',
      h2: 'WordPress i własny kod',
      html: '<p><strong>WordPress.</strong> Mapę zwykle tworzy wtyczka SEO. Włącz jedną mapę i wyklucz typy treści z noindex, na przykład puste archiwa. Po zmianie adresów wyczyść pamięć podręczną.</p><p><strong>Własny kod.</strong> Generuj mapę z bazy lub z tras aplikacji, nigdy ręcznie. Filtruj wpisy nieopublikowane i przekierowane. Frameworki często mają do tego gotowe mechanizmy.</p>',
    },
    {
      id: 'po-zmianie',
      h2: 'Kiedy sprawdzić mapę strony ponownie',
      html: '<p>Mapa psuje się po cichu, bo nikt jej nie ogląda. Wróć do niej po każdej zmianie, która dotyka adresów:</p><ul><li>przebudowa strony lub nowy motyw,</li><li>zmiana domeny, wersji www albo przejście na https,</li><li>usunięcie oferty, produktów lub kategorii,</li><li>dodanie nowej wersji językowej,</li><li>zmiana wtyczki SEO.</li></ul><p>Potem porównaj liczbę adresów w pliku z liczbą stron, które chcesz mieć w Google. Duża różnica to sygnał do przeglądu. Brakujące adresy oznaczają błąd generatora. Nadmiarowe to zwykle archiwa, tagi i strony techniczne. Jeśli dodajesz datę zmiany strony, pilnuj, żeby była prawdziwa i zgodna z treścią.</p>',
    },
    {
      id: 'czeste-bledy',
      h2: 'Częste błędy w mapie XML',
      html: `<ul><li>Plik ręczny sprzed przebudowy strony.</li><li>Mapa z domeny testowej skopiowana na produkcję.</li><li>Dwie wtyczki i dwie sprzeczne mapy.</li><li>Adresy z ${a('/bledy-seo/noindex', 'noindex')} lub ${a('/bledy-seo/przekierowanie-301', 'przekierowaniem 301')}.</li></ul>`,
    },
  ],
  faqTytul: 'Pytania o sitemap XML',
  faq: [
    { question: 'Czy każda strona musi mieć sitemap XML?', answer: 'Nie. Google przyznaje, że niektóre witryny jej nie potrzebują. Mapa pomaga, gdy stron jest dużo, często się zmieniają albo są słabo linkowane.' },
    { question: 'Czy dodanie mapy strony gwarantuje indeksowanie?', answer: 'Nie. Mapa pomaga Google odkryć adresy. O pobraniu i indeksowaniu decyduje Google.' },
    { question: 'Czy ustawiać priority i changefreq?', answer: 'Dla Google nie ma to znaczenia, bo ignoruje te wartości.' },
    { question: 'Gdzie zgłosić sitemap XML?', answer: 'W Google Search Console oraz wierszem <code>Sitemap:</code> w pliku robots.txt.' },
    { question: 'Ile adresów może mieć jedna mapa strony?', answer: 'Najwyżej 50 000 adresów lub 50 MB bez kompresji. Powyżej tego podziel ją na kilka plików.' },
  ],
  sources: [S_MAPA_PRZEGLAD, S_MAPA_BUDOWA, S_LINKI],
};

// ---------------------------------------------------------------------------------------------
const BLAD_404 = {
  ...wspolne('blad-404-i-zepsute-linki'),
  title: 'Błąd 404 i zepsute linki: jak je znaleźć i naprawić',
  description: 'Błąd 404 na usuniętej stronie jest normalny, ale zepsute linki i soft 404 szkodzą. Zobacz, jak je znaleźć w 2 minuty i naprawić w WordPressie i kodzie.',
  nazwa: 'Błąd 404 i zepsute linki',
  okruszek: 'Błąd 404',
  tag: 'Błąd SEO: kody odpowiedzi',
  h1: 'Błąd 404 i zepsute linki: co naprawić, a co zostawić',
  answer: `<strong>Błąd 404</strong> oznacza, że pod adresem nie ma strony. Dla usuniętej treści to poprawna odpowiedź, więc nie musisz z nią walczyć. Naprawić trzeba <strong>zepsute linki</strong>, które prowadzą do takich adresów. W naszej próbie zepsute linki wewnętrzne miało ${procent('zepsute_linki')} domen, a ${procent('soft_404')} zwracało kod 200 dla stron, których nie ma.`,
  opis: 'Kiedy błąd 404 jest w porządku, czym są zepsute linki i soft 404, jak je wykryć i jak poprawić w WordPressie oraz własnym kodzie.',
  sections: [
    {
      id: 'cztery-problemy',
      h2: 'Błąd 404, zepsute linki i soft 404 to różne problemy',
      html: `<p>Próba to ${PROBKA}. Audyt sprawdza do ${AUDYT.stron} podstron domeny, więc nie przegląda całych dużych serwisów.</p>`,
      tabela: {
        id: 'tabela-404-statystyki',
        caption: 'Jak często występują problemy z kodami odpowiedzi',
        columns: [
          { key: 'problem', label: 'Problem' },
          { key: 'udzial', label: 'Odsetek domen' },
          { key: 'domeny', label: 'Liczba domen' },
        ],
        rows: [
          { id: 'soft', problem: 'Soft 404', udzial: procent('soft_404'), domeny: zDomen('soft_404') },
          { id: 'kod', problem: 'Podstrony z błędem 4xx lub 5xx', udzial: procent('kod_bledu'), domeny: zDomen('kod_bledu') },
          { id: 'wewn', problem: 'Zepsute linki wewnętrzne', udzial: procent('zepsute_linki'), domeny: zDomen('zepsute_linki') },
          { id: 'zewn', problem: 'Niedziałające linki zewnętrzne', udzial: procent('zepsute_linki_zewnetrzne'), domeny: zDomen('zepsute_linki_zewnetrzne') },
        ],
      },
      htmlPo: `<p>Pozostałe błędy z audytu opisujemy w ${RAPORT}.</p>`,
    },
    {
      id: 'co-mowi-google',
      h2: 'Co Google robi z adresami 404',
      html: '<p>Google nie indeksuje adresów z kodem 4xx. Te już zaindeksowane usuwa z indeksu. Gdy strona naprawdę zniknęła, to oczekiwany efekt. Dokumentacja, którą sprawdziliśmy, nie opisuje za to kary dla całej witryny.</p><p><strong>Soft 404</strong> to adres, który mówi „nie ma takiej strony”, ale zwraca kod 200. Google nadal go pobiera. W dużych serwisach marnuje to budżet indeksowania.</p><p>Nie znaleźliśmy też oficjalnej informacji, że zepsute linki wewnętrzne są czynnikiem rankingowym. Szkodzą jednak na pewno użytkownikom. Google zaleca, by każda ważna strona miała link z innej podstrony, w elemencie <code>&lt;a href&gt;</code>.</p>',
    },
    {
      id: 'jak-sprawdzic',
      h2: 'Jak znaleźć zepsute linki w 2 minuty',
      html: '<ol><li>Wpisz adres, którego na pewno nie ma, na przykład <code>/test-404-abc</code>.</li><li>Sprawdź kod: <code>curl -sI https://twojadomena.pl/test-404-abc</code>. Oczekujesz 404 lub 410, a nie 200.</li><li>W Search Console otwórz raport indeksowania stron i pozycję „Nie znaleziono (404)”.</li><li>Kliknij menu, stopkę i linki na stronie głównej.</li><li>Uruchom crawler albo nasz audyt, żeby sprawdzić więcej adresów.</li></ol>',
    },
    {
      id: 'jak-naprawic',
      h2: 'Jak naprawić błąd 404 i zepsute linki',
      html: '<p>Najpierw ustal, co stało się z treścią. Dopiero potem wybierz rozwiązanie.</p>',
      tabela: {
        id: 'tabela-404-naprawa',
        caption: 'Naprawa błędów 404: źle i dobrze',
        columns: kolumnyZleDobrze,
        rows: [
          { id: 'przeniesiona', co: 'Treść przeniesiona', zle: 'zostawiony 404', dobrze: 'przekierowanie 301 na nowy adres' },
          { id: 'usunieta', co: 'Treść usunięta bez zamiennika', zle: 'przekierowanie wszystkiego na stronę główną', dobrze: '404 lub 410 z pomocną stroną błędu' },
          { id: 'literowka', co: 'Literówka w linku', zle: 'przekierowanie zamiast poprawki', dobrze: 'poprawiony <a href>' },
          { id: 'soft-404', co: 'Strona błędu', zle: 'komunikat „brak strony” z kodem 200', dobrze: 'ten sam komunikat z kodem 404' },
        ],
      },
      htmlPo: `<p>Więcej o przekierowaniach opisujemy w poradniku o ${a('/bledy-seo/przekierowanie-301', 'przekierowaniu 301')}.</p>`,
    },
    {
      id: 'wordpress-i-kod',
      h2: 'WordPress i własny kod',
      html: '<p><strong>WordPress.</strong> Po zmianie adresu wpisu popraw linki w menu, treściach i widżetach. Przekierowania dodasz wtyczką albo w konfiguracji serwera. Sprawdź też, czy motyw nie zwraca kodu 200 na pustych stronach.</p><p><strong>Własny kod.</strong> Ustaw status odpowiedzi po stronie serwera. W aplikacji jednostronicowej (SPA) sam widok błędu nie zmienia kodu HTTP. Skonfiguruj serwer albo renderowanie po stronie serwera.</p>',
    },
    {
      id: 'strona-bledu',
      h2: 'Jak zbudować pomocną stronę 404',
      html: '<p>Ktoś i tak kiedyś wpisze zły adres. Dobra strona błędu pomaga mu iść dalej:</p><ul><li>mówi wprost, że takiej strony nie ma,</li><li>ma menu i link do strony głównej,</li><li>prowadzi do oferty, kontaktu lub wyszukiwarki,</li><li>nadal zwraca kod 404.</li></ul><p>Przy większej liczbie błędów ustal kolejność pracy. Najpierw napraw adresy linkowane z menu i stopki, bo widzi je najwięcej osób. Potem te, do których prowadzą linki z innych witryn. Sprawdzisz je w raporcie linków w Search Console. Na końcu popraw odsyłacze w starszych artykułach.</p>',
    },
    {
      id: 'czeste-bledy',
      h2: 'Częste błędy przy 404',
      html: `<ul><li>Masowe przekierowanie usuniętych adresów na stronę główną.</li><li>Usunięte strony pozostawione w ${a('/bledy-seo/sitemap-xml', 'sitemap.xml')}.</li><li>Poprawione menu, a stare linki w artykułach.</li><li>Linki do źródeł zewnętrznych, których nikt nie sprawdza od lat.</li></ul>`,
    },
  ],
  faqTytul: 'Pytania o błąd 404',
  faq: [
    { question: 'Czy błąd 404 szkodzi pozycjom w Google?', answer: 'Sam adres z kodem 404 wypada z indeksu. Dla usuniętej treści to normalne. Problemem jest, gdy 404 zwraca strona, która powinna działać.' },
    { question: 'Czym różni się soft 404 od zwykłego 404?', answer: 'Zwykły 404 zwraca kod błędu. Soft 404 pokazuje komunikat o braku strony, ale odpowiada kodem 200.' },
    { question: 'Czy wszystkie 404 przekierować na stronę główną?', answer: 'Nie. Przekieruj tylko na treść, która zastępuje usuniętą. W pozostałych przypadkach zostaw 404 lub 410.' },
    { question: 'Jak często sprawdzać zepsute linki?', answer: 'Po każdej przebudowie, zmianie adresów i usunięciu treści. Poza tym okresowo, na przykład raz na kwartał.' },
  ],
  sources: [S_HTTP, S_SOFT, S_BUDZET, S_LINKI],
};

// ---------------------------------------------------------------------------------------------
const PRZEKIEROWANIE = {
  ...wspolne('przekierowanie-301'),
  title: 'Przekierowanie 301: łańcuchy, https i www bez błędów',
  description: 'Przekierowanie 301 prowadzi ze starego adresu na nowy. Zobacz, jak usunąć łańcuchy, wymusić https i jedną wersję www w Apache, nginx i WordPressie.',
  nazwa: 'Przekierowanie 301',
  okruszek: 'Przekierowanie 301',
  tag: 'Błąd SEO: przekierowania',
  h1: 'Przekierowanie 301: jeden skok prosto do właściwego adresu',
  answer: `<strong>Przekierowanie 301</strong> to stałe przeniesienie adresu. Użyj go przy zmianie adresu na dobre. Powinno prowadzić prosto do celu, w jednym skoku. W naszej próbie łańcuchy przekierowań miało ${procent('lancuch_przekierowan')} domen. ${procent('wariant_hosta')} nie łączyło wersji z www i bez, a ${procent('http_bez_przekierowania')} nie przekierowywało http na https.`,
  opis: 'Jak działa przekierowanie 301, ile skoków toleruje Google, jak sprawdzić łańcuchy oraz ustawić https i jedną wersję www.',
  sections: [
    {
      id: 'do-czego-sluzy',
      h2: 'Kiedy użyć przekierowania 301',
      html: '<p>Kod 301 mówi przeglądarce i robotowi, że adres przeniósł się na stałe. Użyj go po zmianie struktury adresów, domeny lub po scaleniu dwóch stron. Przy krótkiej przerwie lub teście lepszy jest kod tymczasowy, na przykład 302.</p>',
    },
    {
      id: 'trzy-pomylki',
      h2: 'Trzy częste pomyłki w liczbach',
      html: `<p>Próba to ${PROBKA}. Za łańcuch uznajemy więcej niż jedno przekierowanie pod rząd. Sprawdzamy do ${AUDYT.stron} podstron domeny.</p><ul><li>Łańcuchy przekierowań: ${procent('lancuch_przekierowan')} (${zDomen('lancuch_przekierowan')}).</li><li>Brak jednego adresu dla www i bez www: ${procent('wariant_hosta')} (${zDomen('wariant_hosta')}).</li><li>Brak przekierowania z http na https: ${procent('http_bez_przekierowania')} (${zDomen('http_bez_przekierowania')}).</li></ul><p>Pełne zestawienie jest w ${RAPORT}.</p>`,
    },
    {
      id: 'co-mowi-google',
      h2: 'Ile przekierowań toleruje Google',
      html: '<p>Googlebot przy zwykłych treściach zazwyczaj podąża za maksymalnie 10 przekierowaniami. To granica techniczna, a nie cel. Narzędzia do sprawdzania adresu w Google nie podążają za nimi w ogóle. Każdy skok wydłuża też <a href="/bledy-seo/ttfb-wolna-odpowiedz-serwera">czas do pierwszego bajtu (TTFB)</a>.</p><p>Google radzi przekierowywać od razu na adres końcowy. Jeśli to niemożliwe, łańcuch powinien mieć najlepiej najwyżej 3 przekierowania i mniej niż 5.</p><p>Spośród wariantów tego samego adresu wybierz jeden i przekieruj na niego pozostałe. Przy braku innych, sprzecznych sygnałów Google woli wersję https jako kanoniczną.</p>',
    },
    {
      id: 'jak-sprawdzic',
      h2: 'Jak sprawdzić przekierowanie 301 w 2 minuty',
      html: '<ol><li>Uruchom <code>curl -sIL http://twojadomena.pl/</code>.</li><li>Policz odpowiedzi z kodem 3xx przed końcowym 200.</li><li>Powtórz dla czterech wariantów: http i https, z www i bez.</li><li>Sprawdź kilka starych adresów po ostatniej przebudowie.</li></ol><p>Bez terminala użyj karty Sieć w narzędziach deweloperskich. Zaznacz zachowywanie dziennika.</p>',
    },
    {
      id: 'jak-naprawic',
      h2: 'Jak naprawić przekierowania',
      html: '<p>Przykład dla nginx, w bloku serwera obsługującym wersję niedocelową: <code>return 301 https://www.twojadomena.pl$request_uri;</code></p><p>Przykład dla pojedynczego adresu w Apache (<code>.htaccess</code>): <code>Redirect 301 /stara-oferta https://www.twojadomena.pl/oferta</code></p><p>Przed zmianą zrób kopię konfiguracji. Potem sprawdź, czy nie powstała pętla.</p>',
      tabela: {
        id: 'tabela-301',
        caption: 'Przekierowania: źle i dobrze',
        columns: kolumnyZleDobrze,
        rows: [
          { id: 'lancuch', co: 'Zmiana adresu', zle: '/a → /b → /c', dobrze: '/a → /c oraz /b → /c' },
          { id: 'host', co: 'http i www', zle: 'http → https → www (dwa skoki)', dobrze: 'http://domena.pl → https://www.domena.pl' },
          { id: 'linki', co: 'Linki wewnętrzne', zle: 'link do starego adresu', dobrze: 'link do adresu końcowego' },
          { id: 'kod', co: 'Stałe przeniesienie', zle: '302 na lata', dobrze: '301' },
        ],
      },
    },
    {
      id: 'wordpress-i-kod',
      h2: 'WordPress i własny kod',
      html: '<p><strong>WordPress.</strong> Ustaw docelowy adres w Ustawieniach ogólnych, z https i wybraną wersją www. Przekierowania starych adresów trzymaj w jednym miejscu: w jednej wtyczce albo na serwerze. Dwa miejsca łatwo tworzą łańcuchy.</p><p><strong>Własny kod.</strong> Trzymaj mapę starych i nowych adresów w konfiguracji. Przy każdej zmianie zaktualizuj też starsze wpisy, aby wskazywały najnowszy cel.</p>' + `<p>Przed przenosinami przejdź ${a('/narzedzia/checklista-migracji-strony', 'checklistę migracji strony')}. Przy wersjach językowych pomoże ${a('/narzedzia/sprawdz-przekierowania-hreflang', 'tester przekierowań i hreflang')}.</p>`,
    },
    {
      id: 'mapa-przekierowan',
      h2: 'Mapa przekierowań przed zmianą adresów',
      html: '<p>Przed przebudową spisz wszystkie obecne adresy. Weź je z mapy strony, z Search Console i ze statystyk ruchu. Przy każdym wpisz nowy adres albo decyzję o usunięciu.</p><p>Dopasuj strony tematycznie. Stara usługa powinna prowadzić do nowej strony tej samej usługi. Po wdrożeniu przejdź listę jeszcze raz i sprawdź kod oraz cel każdego wpisu.</p><p>Zostaw przekierowania na długo. Stare linki żyją w zakładkach, wiadomościach i na cudzych stronach. Po ich wyłączeniu takie wejścia zaczną kończyć się błędem. Zapisz też, kto i kiedy dodał regułę. Po roku łatwiej ocenisz, która jest jeszcze potrzebna.</p>',
    },
    {
      id: 'czeste-bledy',
      h2: 'Częste błędy przy migracji',
      html: `<ul><li>Wszystkie stare adresy trafiają na stronę główną.</li><li>Pętla między regułami serwera i CDN.</li><li>Stare adresy zostają w ${a('/bledy-seo/sitemap-xml', 'mapie strony')}.</li><li>Cel przekierowania zwraca ${a('/bledy-seo/blad-404-i-zepsute-linki', 'błąd 404')}.</li></ul>`,
    },
  ],
  faqTytul: 'Pytania o przekierowanie 301',
  faq: [
    { question: 'Jak sprawdzić, czy działa przekierowanie 301?', answer: 'Użyj polecenia <code>curl -sIL</code> z adresem albo karty Sieć w przeglądarce. Zobaczysz kod i adres docelowy każdego skoku.' },
    { question: 'Ile przekierowań może być w łańcuchu?', answer: 'Najlepiej jedno. Google radzi, by w razie konieczności było najwyżej 3 i mniej niż 5.' },
    { question: 'Czy wybrać wersję z www czy bez?', answer: 'Obie są poprawne. Ważne, aby wybrać jedną i przekierować na nią drugą.' },
    { question: 'Czym różni się 301 od 302?', answer: '301 oznacza przeniesienie na stałe. 302 oznacza przeniesienie tymczasowe.' },
  ],
  sources: [
    S_HTTP, S_PRZENOSINY, S_KANONICZNE,
    zrodlo('https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections', 'MDN: przekierowania HTTP'),
  ],
};

export const CZESC_2 = [OPEN_GRAPH, NOINDEX, SITEMAP, BLAD_404, PRZEKIEROWANIE];
