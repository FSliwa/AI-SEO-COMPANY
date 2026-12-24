// Strony /bledy-seo/*, część 1 (24.12.2026). Statystyki z ./statystyki.js, fakty o Google i web.dev
// z .audyt/fakty/bledy.json.
import { PROBA, procent, zDomen } from './statystyki.js';

const data = (iso) => iso.split('-').reverse().join('.');
const OKRES = `od ${data(PROBA.od)} do ${data(PROBA.do)}`;
const ODCZYT = data(PROBA.odczyt);
const DZIEN = '2026-12-24';

const ZRODLA_DANYCH = `Dane: ${PROBA.domen} domen z naszego darmowego audytu, pomiary ${OKRES}, odczyt ${ODCZYT}. Dokumentacja sprawdzona 24.12.2026.`;

const PROBA_HTML = `<p>Jedna domena to jeden głos: liczy się tylko jej najnowszy audyt. Sprawdzamy do 25 adresów w witrynie. To nie jest losowa próba polskich stron, więc nie przenoś tych liczb na cały rynek. Pełne zestawienie pokazuje <a href="/raport-bledow-seo-w-polsce">raport błędów SEO</a>, a jego dane zmieniają się na żywo.</p>`;

const zrodlo = (url, nazwa) => ({ url, nazwa, data: DZIEN });
const RAPORT = zrodlo('https://www.ai-seo-company.pl/raport-bledow-seo-w-polsce', 'AI SEO COMPANY: raport błędów SEO (próba i metoda)');

const TITLE_LINK = zrodlo('https://developers.google.com/search/docs/appearance/title-link', 'Google Search Central: linki tytułowe w wynikach');
const STARTER = zrodlo('https://developers.google.com/search/docs/fundamentals/seo-starter-guide', 'Google Search Central: przewodnik SEO dla początkujących');

const kolumnyZleDobrze = [
  { key: 'przypadek', label: 'Przypadek' },
  { key: 'zle', label: 'Źle' },
  { key: 'dobrze', label: 'Dobrze' },
];

const wspolne = (slug) => ({
  slug,
  sciezka: '/bledy-seo/' + slug,
  rodzic: { href: '/raport-bledow-seo-w-polsce', pl: 'Raport błędów SEO', en: 'SEO errors report' },
  dataCta: 'blad_' + slug.replace(/-/g, '_'),
  published: DZIEN,
  updated: DZIEN,
  zrodlaDanych: ZRODLA_DANYCH,
  cta: {
    tekst: 'Sprawdź swoją stronę w darmowym audycie',
    plan: 'standard',
    linki: [
      { tekst: 'Uruchom darmowy audyt SEO', href: '/narzedzia/audyt-seo' },
      { tekst: 'Zobacz raport błędów SEO', href: '/raport-bledow-seo-w-polsce' },
    ],
  },
});

const OBRAZY = {
  ...wspolne('obrazy-bez-wymiarow-cls'),
  title: 'Obrazy bez wymiarów a cumulative layout shift (CLS)',
  description: 'Obrazy bez width i height mogą przesuwać układ strony. Zobacz nasze dane, sprawdź CLS w 2 minuty i napraw błąd w WordPress lub we własnym kodzie.',
  opis: 'Czym są obrazy bez wymiarów, jak wpływają na cumulative layout shift i jak je naprawić w WordPress oraz we własnym kodzie.',
  nazwa: 'Obrazy bez wymiarów (CLS)',
  okruszek: 'Obrazy bez wymiarów',
  tag: 'Błąd SEO: stabilność układu',
  h1: 'Obrazy bez wymiarów i cumulative layout shift: jak to naprawić',
  answer: `Gdy obraz nie ma atrybutów <code>width</code> i <code>height</code>, przeglądarka nie zna jego proporcji przed pobraniem. Treść pod nim może przeskoczyć. Takie przesunięcia mierzy <strong>cumulative layout shift</strong> (CLS). Naprawa: podaj wymiary w kodzie albo zarezerwuj miejsce przez CSS <code>aspect-ratio</code>.`,
  sections: [
    {
      id: 'na-czym-polega',
      h2: 'Co to za błąd',
      html: `<p>Przeglądarka układa stronę, zanim pobierze wszystkie pliki. Bez wymiarów obraz zajmuje na początku mało miejsca albo nie zajmuje go wcale. Po pobraniu rozpycha układ. Czytelnik traci wiersz, który czytał, albo klika nie ten przycisk.</p>
<p>Wymiary w HTML nie muszą oznaczać sztywnej szerokości na ekranie. Liczy się proporcja. Gdy dodasz w CSS <code>height: auto</code> i <code>max-width: 100%</code>, obraz nadal dopasuje się do telefonu.</p>`,
    },
    {
      id: 'jak-czesto',
      h2: 'Jak często to widzimy',
      html: `<p>Obraz bez wymiarów znaleźliśmy u <strong>${zDomen('obrazy_bez_wymiarow')}</strong>, czyli w ${procent('obrazy_bez_wymiarow')} przypadków. Pomiary trwały ${OKRES}, a liczby odczytaliśmy ${ODCZYT}.</p>
<p>Gdy mamy pomiar Lighthouse, oceniamy nim stronę główną, razem z wymiarami podanymi w CSS. Bez tego pomiaru sprawdzamy atrybuty w kodzie HTML. Wystarczy jeden taki obraz, aby domena trafiła do tej grupy. Wynik nie mówi więc, że te strony mają zły CLS. Mówi, że mają w kodzie ryzyko przesunięcia.</p>${PROBA_HTML}`,
    },
    {
      id: 'znaczenie-dla-google',
      h2: 'Czy cumulative layout shift ma znaczenie dla Google',
      html: `<p>Poradnik web.dev zaleca, aby obrazy i filmy zawsze miały atrybuty <code>width</code> i <code>height</code>. Jako alternatywę podaje rezerwację miejsca przez <code>aspect-ratio</code>.</p>
<p>Ten sam poradnik podaje progi CLS: dobry wynik to 0,1 lub mniej, słaby to więcej niż 0,25. CLS należy do podstawowych wskaźników internetowych. Sam brak atrybutu nie jest jednak wynikiem CLS. Obraz ładowany poza ekranem albo w ramce o stałym rozmiarze może nie przesunąć niczego.</p>
<p>Więcej o tym, ile te wskaźniki znaczą dla pozycji, piszemy w artykule <a href="/blog/core-web-vitals-a-pozycje-google">Core Web Vitals a pozycje w Google</a>.</p>`,
    },
    {
      id: 'jak-sprawdzic',
      h2: 'Jak sprawdzić to w 2 minuty',
      html: `<ol>
<li>Otwórz stronę w Chrome, kliknij obraz prawym przyciskiem i wybierz „Zbadaj”.</li>
<li>Sprawdź, czy znacznik <code>img</code> ma <code>width</code> i <code>height</code>.</li>
<li>Wpisz w konsoli <code>document.querySelectorAll('img:not([width]), img:not([height])')</code>, aby zobaczyć listę braków.</li>
<li>W zakładce Performance odśwież stronę z nagrywaniem i poszukaj przesunięć układu.</li>
</ol>
<p>Obrazy bez atrybutów mogą mieć miejsce zarezerwowane w CSS. Dlatego listę z konsoli obejrzyj, zanim coś zmienisz. Porównać wyniki z konkurencją możesz w <a href="/narzedzia/test-core-web-vitals-porownanie">teście Core Web Vitals</a>.</p>`,
    },
    {
      id: 'jak-naprawic',
      h2: 'Jak naprawić',
      html: `<p>Wpisz rzeczywiste wymiary pliku. Liczby podajesz bez jednostki <code>px</code>.</p>`,
      tabela: {
        id: 'tabela-obrazy-zle-dobrze',
        caption: 'Obrazy i rezerwacja miejsca: źle i dobrze',
        columns: kolumnyZleDobrze,
        rows: [
          { id: 'zdjecie', przypadek: 'Zdjęcie w treści', zle: '<img src="biuro.webp">', dobrze: '<img src="biuro.webp" width="1200" height="800">' },
          { id: 'css', przypadek: 'Skalowanie na telefonie', zle: 'img { width: 100% } bez wymiarów w HTML', dobrze: 'img { max-width: 100%; height: auto } i wymiary w HTML' },
          { id: 'tlo', przypadek: 'Kafel o nieznanym rozmiarze pliku', zle: 'Pusty kontener bez wysokości', dobrze: 'aspect-ratio: 16 / 9 na kontenerze' },
          { id: 'film', przypadek: 'Osadzony film', zle: 'iframe bez wymiarów', dobrze: 'iframe z aspect-ratio: 16 / 9; width: 100%' },
        ],
      },
      h3: [
        {
          id: 'wordpress',
          h3: 'W WordPress',
          html: `<ul>
<li>Wstawiaj zdjęcia z biblioteki mediów, a nie przez wklejony adres w bloku HTML.</li>
<li>Obejrzyj kod obrazów w nagłówku, sliderze i kreatorze stron. Tam najłatwiej o ręcznie pisany znacznik.</li>
<li>Przy logo w formacie SVG wpisz wymiary w szablonie.</li>
<li>Po zmianie wyczyść pamięć podręczną i sprawdź stronę ponownie.</li>
</ul>`,
        },
        {
          id: 'wlasny-kod',
          h3: 'We własnym kodzie',
          html: `<p>Zapisuj wymiary razem z plikiem przy jego wgrywaniu i przekazuj je do szablonu. Gdy framework ma komponent obrazu, sprawdź, czy wymaga wymiarów albo kontenera o znanej proporcji. Dla <code>picture</code> z różnymi kadrami podaj wymiary także na elementach <code>source</code>.</p>`,
        },
      ],
    },
    {
      id: 'typowe-pomylki',
      h2: 'Typowe pomyłki',
      html: `<ul>
<li>Wymiary niezgodne z proporcją pliku, przez co obraz się rozciąga.</li>
<li>Sama szerokość bez wysokości.</li>
<li>Pominięcie <code>height: auto</code> w CSS po dodaniu atrybutów.</li>
<li>Sprawdzenie tylko strony głównej, choć braki siedzą we wpisach blogowych.</li>
<li>Uznanie, że CLS to wyłącznie obrazy. Układ przesuwają też czcionki, reklamy i banery wstawiane nad treścią.</li>
<li>Poprawa wymiarów bez uzupełnienia opisu. Przy okazji sprawdź <a href="/bledy-seo/tekst-alternatywny-alt">tekst alternatywny</a>.</li>
</ul>`,
    },
  ],
  faqTytul: 'Obrazy bez wymiarów: częste pytania',
  faq: [
    { question: 'Co to jest cumulative layout shift?', answer: 'To wskaźnik tego, jak bardzo elementy strony niespodziewanie zmieniają położenie. Według web.dev dobry wynik to 0,1 lub mniej, a słaby to więcej niż 0,25.' },
    { question: 'Czy atrybuty width i height zepsują wersję mobilną?', answer: 'Nie, jeśli CSS ma <code>max-width: 100%</code> i <code>height: auto</code>. Atrybuty podają wtedy proporcję, a szerokość dopasowuje się do ekranu.' },
    { question: 'Czy aspect-ratio wystarczy zamiast atrybutów?', answer: 'Tak, web.dev wymienia tę metodę jako alternatywę. Ważne, aby miejsce było zarezerwowane przed pobraniem pliku.' },
    { question: 'Czy każdy obraz bez wymiarów obniża CLS strony?', answer: 'Nie. Obraz może mieć miejsce zarezerwowane w CSS albo nie wpływać na widoczny układ. Sprawdź pomiar, a nie tylko kod.' },
    { question: 'Czy po naprawie pozycje wzrosną?', answer: 'Tego nie da się obiecać. Poprawka usuwa przyczynę przesunięć i pomaga czytelnikowi. Pozycje zależą od wielu czynników.' },
  ],
  sources: [zrodlo('https://web.dev/articles/optimize-cls', 'web.dev: Optimize Cumulative Layout Shift'), RAPORT],
};

const TYTULY = {
  ...wspolne('meta-title-i-naglowek-h1'),
  title: 'Meta title i nagłówek H1: błędy i jak je poprawić',
  description: 'Za długi, za krótki lub powtórzony meta title, brak albo kilka nagłówków H1. Dane z naszych audytów, zasady Google i poprawki dla WordPress i kodu.',
  opis: 'Najczęstsze błędy w meta title i nagłówku H1, co mówi o nich dokumentacja Google i jak je poprawić w WordPress oraz w kodzie.',
  nazwa: 'Meta title i H1',
  okruszek: 'Meta title i H1',
  tag: 'Błąd SEO: tytuły i nagłówki',
  h1: 'Meta title i nagłówek H1: najczęstsze błędy i poprawki',
  answer: `<strong>Meta title</strong> to element <code>&lt;title&gt;</code>: widać go na karcie przeglądarki i często w wynikach Google. <strong>Nagłówek H1</strong> to główny tytuł widoczny na stronie. Każda ważna podstrona powinna mieć własny, opisowy tytuł i jeden H1. Google nie wyznacza limitu długości elementu title.`,
  sections: [
    {
      id: 'roznica',
      h2: 'Meta title a nagłówek H1: czym się różnią',
      html: `<p>Title siedzi w sekcji <code>head</code>. Czytelnik widzi go przed wejściem na stronę. H1 jest w treści i potwierdza, że trafił we właściwe miejsce. Oba mogą brzmieć podobnie, ale nie muszą być identyczne.</p>
<p>Typowe błędy to brak H1, kilka H1, ten sam title na wielu podstronach oraz tytuł zbyt długi lub zbyt krótki, aby opisać stronę.</p>`,
    },
    {
      id: 'jak-czesto',
      h2: 'Jak często to widzimy',
      html: `<p>Pomiary trwały ${OKRES}, odczyt z ${ODCZYT}. Domena trafia do wiersza, gdy problem ma co najmniej jedna sprawdzona podstrona.</p>`,
      tabela: {
        id: 'tabela-tytuly-proba',
        caption: `Błędy tytułów i nagłówków w próbie ${PROBA.domen} domen (odczyt ${ODCZYT})`,
        columns: [
          { key: 'blad', label: 'Błąd' },
          { key: 'udzial', label: 'Udział domen' },
          { key: 'liczba', label: 'Liczba' },
        ],
        rows: [
          { id: 'dlugi', blad: 'Tytuł ponad 60 znaków', udzial: procent('tytul_dlugi'), liczba: zDomen('tytul_dlugi') },
          { id: 'brak-h1', blad: 'Brak nagłówka H1', udzial: procent('brak_h1'), liczba: zDomen('brak_h1') },
          { id: 'krotki', blad: 'Tytuł poniżej 20 znaków', udzial: procent('tytul_krotki'), liczba: zDomen('tytul_krotki') },
          { id: 'wiele-h1', blad: 'Kilka nagłówków H1', udzial: procent('wiele_h1'), liczba: zDomen('wiele_h1') },
          { id: 'duplikat', blad: 'Ten sam tytuł na kilku podstronach', udzial: procent('tytul_duplikat'), liczba: zDomen('tytul_duplikat') },
        ],
      },
      htmlPo: `<p>Progi 60 i 20 znaków to praktyczne granice widoczności i opisowości przyjęte w naszym audycie. To nie są limity Google.</p>${PROBA_HTML}`,
    },
    {
      id: 'co-mowi-google',
      h2: 'Co mówi dokumentacja Google',
      html: `<ul>
<li><strong>Długość title:</strong> Google nie ustala limitu. Link tytułowy w wynikach jest jednak przycinany, zwykle do szerokości urządzenia.</li>
<li><strong>Źródła tytułu:</strong> Google tworzy link tytułowy automatycznie. Korzysta z elementu title, głównego tytułu na stronie, nagłówków, <code>og:title</code> i innych źródeł. W wynikach możesz więc zobaczyć inny tekst niż Twój.</li>
<li><strong>Powtórzenia:</strong> Google prosi o odrębny, opisowy title dla każdej strony i odradza tytuły szablonowe. Nie znaleźliśmy w dokumentacji zapisu o karze za duplikaty.</li>
<li><strong>Kolejność i liczba nagłówków:</strong> dla wyszukiwarki kolejność nie ma znaczenia i nie istnieje idealna liczba nagłówków. Porządek pomaga za to czytnikom ekranu.</li>
</ul>
<p>Nie znaleźliśmy też zapisu, że H1 jest wymagany do rankingu. MDN zaleca mimo to jeden H1 opisujący treść strony. Standard HTML dopuszcza więcej, ale to nie jest dobra praktyka.</p>`,
    },
    {
      id: 'jak-sprawdzic',
      h2: 'Jak sprawdzić to w 2 minuty',
      html: `<ol>
<li>Najedź na kartę przeglądarki i przeczytaj tytuł strony.</li>
<li>W konsoli wpisz <code>document.title.length</code>, aby poznać liczbę znaków.</li>
<li>Wpisz <code>document.querySelectorAll('h1').length</code>. Wynik 0 lub większy niż 1 wymaga sprawdzenia.</li>
<li>Otwórz trzy różne podstrony i porównaj ich tytuły.</li>
<li>W Google wpisz <code>site:twojadomena.pl</code> i poszukaj powtórek. To tylko szybki podgląd, nie pełna lista.</li>
</ol>`,
    },
    {
      id: 'jak-poprawic',
      h2: 'Jak poprawić meta title i nagłówek H1',
      html: `<p>Napisz najpierw, o czym jest strona i dla kogo. Najważniejsze słowa daj na początku tytułu. Nazwę firmy możesz dopisać na końcu.</p>`,
      tabela: {
        id: 'tabela-tytuly-zle-dobrze',
        caption: 'Tytuły i nagłówki: źle i dobrze',
        columns: kolumnyZleDobrze,
        rows: [
          { id: 'krotki', przypadek: 'Za krótki title', zle: 'Oferta', dobrze: 'Montaż rolet dla firm: oferta i wycena' },
          { id: 'dlugi', przypadek: 'Za długi title', zle: 'Rolety, żaluzje, plisy, moskitiery, montaż, serwis, naprawa i pomiar, sklep', dobrze: 'Rolety i żaluzje na wymiar z montażem' },
          { id: 'duplikat', przypadek: 'Ten sam title wszędzie', zle: 'Firma XYZ | Strona', dobrze: 'Osobny opis każdej usługi i marka na końcu' },
          { id: 'h1', przypadek: 'H1', zle: 'Logo lub hasło „Witamy” jako jedyny H1', dobrze: '<h1>Serwis rolet zewnętrznych</h1>' },
        ],
      },
      h3: [
        {
          id: 'wordpress',
          h3: 'W WordPress',
          html: `<p>Title ustawisz w polu swojej wtyczki SEO, osobno dla każdej strony. Sprawdź też szablon tytułów dla kategorii i archiwów, bo stamtąd biorą się powtórki. H1 to w wielu motywach tytuł wpisu. Jeśli dodasz w treści drugi blok H1, powstanie duplikat. W kreatorach stron zmień poziom nagłówka na H2.</p>`,
        },
        {
          id: 'wlasny-kod',
          h3: 'We własnym kodzie',
          html: `<p>Zrób z title i H1 wymagane pola danych każdej trasy. Dodaj test, który zgłasza pusty tytuł, powtórkę i inną liczbę H1 niż jeden. Logo w nagłówku oznacz zwykłym linkiem z obrazem, nie nagłówkiem. Wielkość liter i rozmiar ustawiaj w CSS, a nie wyborem poziomu nagłówka.</p>`,
        },
      ],
    },
    {
      id: 'typowe-pomylki',
      h2: 'Typowe pomyłki',
      html: `<ul>
<li>Skracanie każdego title do równej liczby znaków kosztem sensu.</li>
<li>Upychanie kilku fraz po przecinku.</li>
<li>Kilka H1 tylko po to, aby uzyskać większą czcionkę.</li>
<li>Tytuł, który obiecuje coś, czego nie ma w treści.</li>
</ul>
<p>Po poprawkach uzupełnij także <a href="/bledy-seo/meta-description">meta description</a>. Jeśli udostępniasz linki w mediach społecznościowych, sprawdź <a href="/bledy-seo/open-graph">znaczniki Open Graph</a>.</p>`,
    },
  ],
  faqTytul: 'Meta title i H1: częste pytania',
  faq: [
    { question: 'Ile znaków powinien mieć meta title?', answer: 'Google nie ustala limitu. W naszym audycie 60 znaków to praktyczna granica widoczności, bo dłuższy tytuł częściej bywa przycięty. Ważniejszy jest jasny początek.' },
    { question: 'Czy nagłówek H1 musi być taki sam jak title?', answer: 'Nie. Powinny opisywać ten sam temat. H1 może być dłuższy i bardziej naturalny.' },
    { question: 'Czy dwa nagłówki H1 to błąd?', answer: 'Standard HTML na to pozwala, a Google nie podaje idealnej liczby nagłówków. MDN zaleca jednak jeden H1, więc traktuj to jako rzecz do uporządkowania.' },
    { question: 'Dlaczego Google pokazuje inny tytuł niż mój meta title?', answer: 'Google tworzy linki tytułowe automatycznie z kilku źródeł. Sprawdź, czy title jest opisowy, zgodny z H1 i nie powtarza się na innych stronach.' },
    { question: 'Kiedy zobaczę nowy tytuł w Google?', answer: 'Dopiero po ponownym odwiedzeniu strony przez robota. Terminu nie da się zagwarantować.' },
  ],
  sources: [
    TITLE_LINK,
    STARTER,
    zrodlo('https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements', 'MDN: elementy nagłówków h1 do h6'),
    RAPORT,
  ],
};

const OPISY = {
  ...wspolne('meta-description'),
  title: 'Meta description: brak, zbyt długi lub powtórzony opis',
  description: 'Jak napisać meta description, gdy go brakuje, jest za długi albo się powtarza. Dane z naszych audytów, zasady Google i instrukcja dla WordPress oraz kodu.',
  opis: 'Czym jest meta description, kiedy Google go używa i jak naprawić brakujące, zbyt długie oraz powtórzone opisy podstron.',
  nazwa: 'Meta description',
  okruszek: 'Meta description',
  tag: 'Błąd SEO: opisy w wynikach',
  h1: 'Meta description: jak naprawić brak, długość i powtórki',
  answer: `<strong>Meta description</strong> to krótki opis strony w sekcji <code>head</code>. Google może pokazać go pod tytułem w wynikach, ale zwykle buduje fragment z treści. Brak opisu nie oznacza braku fragmentu. Dobry opis jest osobny dla każdej ważnej podstrony i mówi, co czytelnik na niej znajdzie.`,
  sections: [
    {
      id: 'trzy-problemy',
      h2: 'Trzy problemy z opisami',
      html: `<p>Pierwszy to brak opisu. Drugi to opis tak długi, że koniec zdania znika. Trzeci to ten sam tekst na wielu podstronach, na przykład hasło firmy powielone przez szablon.</p>
<p>Każdy z nich naprawia się inaczej. Brak uzupełniasz, długi opis skracasz od końca, a powtórki usuwasz w szablonie.</p>`,
    },
    {
      id: 'jak-czesto',
      h2: 'Jak często to widzimy',
      html: `<ul>
<li>Brak opisu: <strong>${procent('brak_opisu')}</strong> (${zDomen('brak_opisu')}).</li>
<li>Opis ponad 160 znaków: <strong>${procent('opis_dlugi')}</strong> (${zDomen('opis_dlugi')}).</li>
<li>Powtórzone opisy: <strong>${procent('opis_duplikat')}</strong> (${zDomen('opis_duplikat')}).</li>
</ul>
<p>Pomiary trwały ${OKRES}, a odczyt pochodzi z ${ODCZYT}. Próg 160 znaków to praktyczna granica widoczności w naszym audycie, a nie limit Google. Jedna domena może mieć kilka z tych problemów naraz, więc nie sumuj procentów.</p>${PROBA_HTML}`,
    },
    {
      id: 'kiedy-google-uzywa',
      h2: 'Kiedy Google używa meta description',
      html: `<p>Dokumentacja Google mówi, że fragment w wynikach powstaje przede wszystkim z treści strony. Opis z meta description bywa użyty, gdy lepiej opisuje stronę niż fragment z treści. Dlatego przy różnych zapytaniach możesz widzieć różne fragmenty.</p>
<p>Google nie ustala też limitu długości opisu. Sam fragment jest przycinany w razie potrzeby, zwykle do szerokości urządzenia.</p>
<p>Traktuj więc opis jako propozycję dla wyszukiwarki i czytelnika. Nie traktuj go jako gwarancji. Treść pod nagłówkami nadal musi jasno odpowiadać na pytanie, bo to ona najczęściej trafia do fragmentu.</p>`,
    },
    {
      id: 'jak-sprawdzic',
      h2: 'Jak sprawdzić to w 2 minuty',
      html: `<ol>
<li>Otwórz źródło strony i poszukaj <code>name="description"</code>.</li>
<li>W konsoli wpisz <code>document.querySelector('meta[name="description"]')?.content.length</code>. Wynik <code>undefined</code> oznacza brak znacznika.</li>
<li>Sprawdź ten sam kod na stronie usługi, kategorii i wpisie blogowym.</li>
<li>Porównaj teksty. Identyczne opisy zwykle pochodzą z szablonu.</li>
</ol>
<p>Większą liczbę adresów naraz przejrzysz w <a href="/narzedzia/audyt-seo">darmowym audycie SEO</a>.</p>`,
    },
    {
      id: 'jak-napisac',
      h2: 'Jak napisać dobry opis',
      html: `<p>Zacznij od tego, co czytelnik dostanie. Dodaj konkret: zakres, lokalizację usługi, cenę, jeśli ją publikujesz, albo następny krok. Pisz zdaniami, nie listą fraz.</p>`,
      tabela: {
        id: 'tabela-opisy-zle-dobrze',
        caption: 'Meta description: źle i dobrze',
        columns: kolumnyZleDobrze,
        rows: [
          { id: 'ogolnik', przypadek: 'Ogólnik', zle: 'Zapraszamy na naszą stronę. Sprawdź ofertę.', dobrze: 'Serwis bram garażowych: naprawa napędów, przeglądy i wymiana sprężyn. Zobacz, jak umówić wizytę.' },
          { id: 'frazy', przypadek: 'Lista fraz', zle: 'bramy, bramy garażowe, naprawa bram, serwis bram', dobrze: 'Brama nie domyka się? Sprawdź typowe przyczyny i kiedy wezwać serwis.' },
          { id: 'dlugosc', przypadek: 'Sens na końcu', zle: 'Długi wstęp o firmie, a usługa dopiero w ostatnim zdaniu', dobrze: 'Usługa w pierwszych słowach, szczegóły dalej' },
          { id: 'kod', przypadek: 'Zapis w kodzie', zle: 'Dwa znaczniki description z różnym tekstem', dobrze: '<meta name="description" content="..."> tylko raz' },
        ],
      },
      h3: [
        {
          id: 'wordpress',
          h3: 'W WordPress',
          html: `<p>Uzupełnij pole opisu w swojej wtyczce SEO pod edytorem strony. Zacznij od stron usług i wpisów z największym ruchem. Potem sprawdź domyślne szablony dla kategorii, tagów i produktów. Uważaj, aby motyw i wtyczka nie wstawiały dwóch opisów.</p>`,
        },
        {
          id: 'wlasny-kod',
          h3: 'We własnym kodzie',
          html: `<p>Przechowuj opis jako pole każdej podstrony i wypisuj go po stronie serwera. Nie ustawiaj jednej wartości domyślnej dla całego serwisu: lepszy brak niż sto kopii hasła. Przy dużych katalogach możesz składać opis z prawdziwych cech produktu, na przykład nazwy, rozmiaru i przeznaczenia.</p>`,
        },
      ],
    },
    {
      id: 'typowe-pomylki',
      h2: 'Typowe pomyłki',
      html: `<ul>
<li>Cudzysłów wewnątrz atrybutu bez zapisu <code>&amp;quot;</code>, który ucina tekst.</li>
<li>Pisanie opisów dla stron, które i tak mają <a href="/bledy-seo/noindex">noindex</a>.</li>
<li>Kopiowanie pierwszego akapitu bez sprawdzenia, czy ma sens osobno.</li>
<li>Obietnice, których strona nie spełnia.</li>
</ul>
<p>Razem z opisem przejrzyj <a href="/bledy-seo/meta-title-i-naglowek-h1">tytuł i nagłówek H1</a>.</p>`,
    },
  ],
  faqTytul: 'Meta description: częste pytania',
  faq: [
    { question: 'Czy meta description wpływa na pozycje?', answer: 'W dokumentacji, z której korzystamy, opis pełni rolę możliwego fragmentu w wynikach. Nie traktuj go jako sposobu na wyższą pozycję. Pomaga czytelnikowi ocenić, czy kliknąć.' },
    { question: 'Jak długi powinien być meta description?', answer: 'Google nie ustala limitu. Nasz audyt oznacza opisy ponad 160 znaków, bo to praktyczna granica widoczności. Najważniejszą informację daj na początek.' },
    { question: 'Dlaczego Google pokazuje inny fragment niż mój opis?', answer: 'Fragment powstaje głównie z treści strony i może zależeć od zapytania. Opis jest używany, gdy lepiej pasuje niż tekst ze strony.' },
    { question: 'Czy muszę pisać opis dla każdej podstrony?', answer: 'Zacznij od ważnych stron: usług, kategorii, popularnych wpisów. Brak opisu nie pozbawia strony fragmentu w wynikach.' },
    { question: 'Czy powtórzony meta description to kara od Google?', answer: 'Nie znaleźliśmy w dokumentacji zapisu o takiej karze. Powtórzony opis słabo jednak opisuje konkretną podstronę.' },
  ],
  sources: [zrodlo('https://developers.google.com/search/docs/appearance/snippet', 'Google Search Central: fragmenty w wynikach i meta description'), RAPORT],
};

const ALT = {
  ...wspolne('tekst-alternatywny-alt'),
  title: 'Tekst alternatywny (alt) obrazów: braki i poprawki',
  description: 'Tekst alternatywny opisuje obraz wyszukiwarce i czytnikom ekranu. Zobacz dane z naszych audytów, przykłady dobrych opisów i kiedy alt="" jest poprawny.',
  opis: 'Kiedy obraz potrzebuje tekstu alternatywnego, kiedy pusty alt jest poprawny i jak uzupełnić braki w WordPress oraz w kodzie.',
  nazwa: 'Tekst alternatywny (alt)',
  okruszek: 'Tekst alternatywny',
  tag: 'Błąd SEO: obrazy i dostępność',
  h1: 'Tekst alternatywny (alt): jak opisać obrazy na stronie',
  answer: `<strong>Tekst alternatywny</strong> to zawartość atrybutu <code>alt</code> w znaczniku <code>img</code>. Czytają go czytniki ekranu, a Google używa go do zrozumienia, co przedstawia obraz. Obraz niosący informację potrzebuje krótkiego opisu. Obraz czysto ozdobny, który nie wnosi żadnej treści, powinien mieć pusty <code>alt=""</code>.`,
  sections: [
    {
      id: 'po-co-alt',
      h2: 'Po co jest tekst alternatywny',
      html: `<p>Osoba korzystająca z czytnika ekranu słyszy opis zamiast oglądać zdjęcie. Ten sam tekst pojawia się, gdy plik się nie załaduje. Brak atrybutu zostawia w treści lukę: wykres, schemat albo zdjęcie produktu przestają istnieć dla części odbiorców.</p>
<p>Atrybut ma trzy stany i warto je odróżniać. Może go nie być wcale, może być pusty albo zawierać opis. Pierwszy to brak do naprawienia. Drugi bywa w pełni poprawny.</p>`,
    },
    {
      id: 'jak-czesto',
      h2: 'Jak często to widzimy',
      html: `<p>Obrazy bez tekstu alternatywnego wykryliśmy u <strong>${zDomen('obrazy_bez_alt')}</strong> (${procent('obrazy_bez_alt')}). To wynik z pomiarów ${OKRES}, odczytany ${ODCZYT}.</p>
<p>Liczba dotyczy domen, nie obrazów. Nie wiemy z niej, ile zdjęć na danej stronie czeka na opis ani które z nich są ważne.</p>${PROBA_HTML}`,
    },
    {
      id: 'alt-a-google',
      h2: 'Czy alt ma znaczenie dla Google',
      html: `<p>Google pisze, że korzysta z tekstu alt razem z rozpoznawaniem obrazu i treścią strony, aby zrozumieć temat zdjęcia. Ma to znaczenie przede wszystkim dla zrozumienia obrazów, także w Google Grafice.</p>
<p>Nie znaleźliśmy w dokumentacji zapisu, że brak alt jest bezpośrednim czynnikiem rankingowym zwykłych stron. Nie obiecuj więc sobie skoku pozycji po uzupełnieniu opisów. Zrób to dla czytelników i dla czytelności obrazów.</p>`,
    },
    {
      id: 'jak-sprawdzic',
      h2: 'Jak sprawdzić to w 2 minuty',
      html: `<ol>
<li>Otwórz konsolę i wpisz <code>document.querySelectorAll('img:not([alt])')</code>. To obrazy bez atrybutu.</li>
<li>Wpisz <code>[...document.images].map(i =&gt; [i.src, i.alt])</code>, aby przejrzeć istniejące opisy.</li>
<li>Poszukaj nazw plików typu <code>IMG_2041</code>, słowa „obrazek” i tych samych tekstów powtórzonych wiele razy.</li>
<li>Sprawdź obrazy będące linkami: ich opis powinien mówić, dokąd prowadzi kliknięcie.</li>
</ol>`,
    },
    {
      id: 'jak-pisac',
      h2: 'Jak pisać opisy alt',
      html: `<p>Wyobraź sobie, że czytasz stronę komuś przez telefon. Powiedz to, co obraz wnosi w tym miejscu. Zwykle wystarczy jedno zdanie lub jego fragment.</p>`,
      tabela: {
        id: 'tabela-alt-zle-dobrze',
        caption: 'Atrybut alt: źle i dobrze',
        columns: kolumnyZleDobrze,
        rows: [
          { id: 'zdjecie', przypadek: 'Zdjęcie realizacji', zle: 'alt="IMG_2041"', dobrze: 'alt="Szara brama segmentowa w domu jednorodzinnym"' },
          { id: 'frazy', przypadek: 'Upychanie fraz', zle: 'alt="bramy tanie bramy garażowe producent bram"', dobrze: 'alt="Montaż prowadnicy bramy garażowej"' },
          { id: 'ozdoba', przypadek: 'Ozdobne tło lub separator', zle: 'alt="linia ozdobna"', dobrze: 'alt=""' },
          { id: 'link', przypadek: 'Ikona jako link', zle: 'alt="ikona"', dobrze: 'alt="Zadzwoń do serwisu"' },
          { id: 'wykres', przypadek: 'Wykres', zle: 'alt="wykres"', dobrze: 'Krótki wniosek w alt, a liczby w tabeli lub tekście obok' },
        ],
      },
      htmlPo: `<p>MDN wskazuje pusty <code>alt=""</code> jako właściwe oznaczenie obrazów, które nie są ważną częścią treści, na przykład ozdobników i pikseli śledzących. Pusty atrybut sam w sobie nie jest błędem.</p>`,
      h3: [
        {
          id: 'wordpress',
          h3: 'W WordPress',
          html: `<p>Opis wpiszesz w polu tekstu alternatywnego w bibliotece mediów lub w ustawieniach bloku obrazu. Po zmianie w bibliotece sprawdź gotową stronę, bo wcześniej wstawione obrazy mogą zachować stary kod. Przejrzyj też galerie, slidery i kreatory stron, które mają własne pola.</p>`,
        },
        {
          id: 'wlasny-kod',
          h3: 'We własnym kodzie',
          html: `<p>Dodaj pole alt przy wgrywaniu plików i przekazuj je do szablonu. W komponencie obrazu uczyń alt wymaganym parametrem. Autor musi wtedy świadomie wybrać opis albo pusty tekst. Ikony obok podpisu, który mówi to samo, zostaw z pustym alt.</p>`,
        },
      ],
    },
    {
      id: 'typowe-pomylki',
      h2: 'Typowe pomyłki',
      html: `<ul>
<li>Zaczynanie każdego opisu od słów „zdjęcie przedstawia”.</li>
<li>Kopiowanie tytułu strony do wszystkich obrazów.</li>
<li>Ważny tekst, na przykład cennik, zapisany tylko jako grafika.</li>
<li>Automatyczne opisy publikowane bez przeczytania.</li>
<li>Poprawianie alt bez <a href="/bledy-seo/obrazy-bez-wymiarow-cls">wymiarów obrazów</a>, choć to ten sam znacznik i jedna edycja.</li>
</ul>`,
    },
  ],
  faqTytul: 'Tekst alternatywny: częste pytania',
  faq: [
    { question: 'Co to jest tekst alternatywny obrazu?', answer: 'To opis w atrybucie <code>alt</code>. Zastępuje obraz dla czytnika ekranu i pojawia się, gdy plik się nie załaduje.' },
    { question: 'Czy pusty alt to błąd?', answer: 'Nie zawsze. Dla obrazów ozdobnych <code>alt=""</code> jest poprawnym zapisem. Błędem jest pusty opis przy obrazie, który niesie informację.' },
    { question: 'Jak długi powinien być alt?', answer: 'Tyle, ile trzeba, aby przekazać sens obrazu. Zwykle wystarcza jedno krótkie zdanie. Dłuższe wyjaśnienie umieść w treści.' },
    { question: 'Czy w alt wpisywać słowa kluczowe?', answer: 'Tylko gdy naturalnie opisują to, co widać. Lista fraz utrudnia życie osobom z czytnikiem ekranu i nie opisuje obrazu.' },
    { question: 'Czy nazwa pliku zastąpi atrybut alt?', answer: 'Nie. Czytelna nazwa pliku porządkuje bibliotekę, ale czytnik ekranu powinien dostać opis z atrybutu.' },
  ],
  sources: [
    zrodlo('https://developers.google.com/search/docs/appearance/google-images', 'Google Search Central: SEO dla obrazów'),
    zrodlo('https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img', 'MDN: element img i atrybut alt'),
    RAPORT,
  ],
};

const TTFB = {
  ...wspolne('ttfb-wolna-odpowiedz-serwera'),
  title: 'TTFB: wolna odpowiedź serwera, pomiar i naprawa',
  description: 'TTFB to czas do pierwszego bajtu z serwera. Zobacz progi web.dev, dane z naszych audytów, pomiar w 2 minuty i sposoby na szybszą odpowiedź strony.',
  opis: 'Czym jest TTFB, jakie progi podaje web.dev, jak zmierzyć czas odpowiedzi serwera i jak go skrócić w WordPress oraz w kodzie.',
  nazwa: 'Wolny serwer (TTFB)',
  okruszek: 'TTFB serwera',
  tag: 'Błąd SEO: czas odpowiedzi',
  h1: 'TTFB: jak skrócić wolny czas odpowiedzi serwera',
  answer: `<strong>TTFB</strong> (Time to First Byte) to czas od żądania strony do pierwszego bajtu odpowiedzi. web.dev uznaje 0,8 sekundy lub mniej za dobry wynik, a ponad 1,8 sekundy za słaby. TTFB nie należy do Core Web Vitals. Wolna odpowiedź opóźnia jednak wszystko, co przeglądarka wczytuje potem.`,
  sections: [
    {
      id: 'z-czego-sie-sklada',
      h2: 'Z czego składa się czas odpowiedzi',
      html: `<p>Na wynik składają się przekierowania, zapytanie DNS, nawiązanie połączenia i szyfrowania, droga przez sieć oraz praca serwera. Ta ostatnia to kod, baza danych i wywołania zewnętrznych usług.</p>
<p>Dlatego sam mocniejszy hosting nie zawsze pomaga. Najpierw ustal, który etap zabiera czas. Przy dalekim serwerze problemem jest odległość. Przy wolnym systemie zarządzania treścią problemem jest generowanie strony.</p>`,
    },
    {
      id: 'jak-czesto',
      h2: 'Jak często serwer odpowiada wolno',
      html: `<p>Odpowiedź wolniejszą niż próg naszego audytu zmierzyliśmy u <strong>${zDomen('wolna_odpowiedz')}</strong>, czyli u ${procent('wolna_odpowiedz')}. Od 19.11.2026 próg to 0,5 sekundy do pierwszego bajtu. Wcześniejsze audyty z tej próby miały łagodniejszy próg: 1,5 sekundy na pobranie całej odpowiedzi. Pomiar wykonujemy z Frankfurtu. Dane obejmują okres ${OKRES}, a odczyt pochodzi z ${ODCZYT}.</p>
<p>Obecny próg 0,5 sekundy jest nasz własny i ostrzejszy od progu 0,8 sekundy z web.dev. Wynik z innej lokalizacji i o innej porze może się różnić.</p>${PROBA_HTML}`,
    },
    {
      id: 'ttfb-a-google',
      h2: 'Czy TTFB ma znaczenie dla Google',
      html: `<p>web.dev pisze wprost: TTFB nie jest wskaźnikiem Core Web Vitals, więc spełnienie progu „dobry” nie jest bezwzględnie konieczne. Progi 0,8 i 1,8 sekundy traktuje jako orientacyjne.</p>
<p>Drugi aspekt to indeksowanie. Dokumentacja o budżecie indeksowania, skierowana do dużych serwisów, mówi o limicie pobierania. Google obniża go, gdy odpowiedzi się wydłużają albo serwer zwraca błędy 5xx lub 429. Mała strona firmowa rzadko dochodzi do tego limitu.</p>`,
    },
    {
      id: 'jak-sprawdzic',
      h2: 'Jak zmierzyć TTFB w 2 minuty',
      html: `<ol>
<li>W Chrome otwórz narzędzia deweloperskie, zakładkę Network, i odśwież stronę.</li>
<li>Kliknij pierwsze żądanie dokumentu i w zakładce Timing sprawdź oczekiwanie na odpowiedź serwera.</li>
<li>W terminalu użyj <code>curl -o /dev/null -s -w "%{time_starttransfer}" https://twojadomena.pl/</code>. Wynik zawiera też DNS i połączenie.</li>
<li>Powtórz pomiar kilka razy, na stronie głównej i na podstronie z bazy danych.</li>
</ol>
<p>Pojedynczy pomiar bywa mylący. Pierwsze wejście po wyczyszczeniu pamięci podręcznej jest zwykle wolniejsze od kolejnych.</p>`,
    },
    {
      id: 'jak-skrocic',
      h2: 'Jak skrócić czas odpowiedzi serwera',
      html: `<p>Zacznij od zmian, które nie wymagają przebudowy: pamięć podręczna i usunięcie zbędnych przekierowań.</p>`,
      tabela: {
        id: 'tabela-ttfb-zle-dobrze',
        caption: 'Czas odpowiedzi serwera: źle i dobrze',
        columns: kolumnyZleDobrze,
        rows: [
          { id: 'generowanie', przypadek: 'Strona, która rzadko się zmienia', zle: 'Budowana od nowa przy każdym wejściu', dobrze: 'Zapisana w pamięci podręcznej, np. Cache-Control: public, s-maxage=3600' },
          { id: 'przekierowania', przypadek: 'Wejście na domenę', zle: 'http, potem https, potem www', dobrze: 'Jedno przekierowanie na adres końcowy' },
          { id: 'uslugi', przypadek: 'Zewnętrzne API', zle: 'Strona czeka na odpowiedź przed wysłaniem HTML', dobrze: 'Wynik z pamięci podręcznej lub pobranie w tle' },
          { id: 'lokalizacja', przypadek: 'Odbiorcy w Polsce', zle: 'Serwer na innym kontynencie bez CDN', dobrze: 'Serwer w Europie lub CDN blisko odbiorców' },
        ],
      },
      htmlPo: `<p>Przykładowy nagłówek z tabeli dotyczy stron publicznych. Nie stosuj go do koszyka, konta ani treści po zalogowaniu. Łańcuchy adresów opisujemy na stronie o <a href="/bledy-seo/przekierowanie-301">przekierowaniach 301</a>.</p>`,
      h3: [
        {
          id: 'wordpress',
          h3: 'W WordPress',
          html: `<ul>
<li>Włącz pamięć podręczną całych stron, na serwerze albo przez wtyczkę.</li>
<li>Zapytaj hostingodawcę o aktualną wersję PHP i pamięć podręczną obiektów.</li>
<li>Wyłączaj wtyczki pojedynczo na kopii strony i mierz różnicę.</li>
<li>Usuń z bazy to, co rośnie bez kontroli, po wykonaniu kopii zapasowej.</li>
</ul>`,
        },
        {
          id: 'wlasny-kod',
          h3: 'We własnym kodzie',
          html: `<p>Zmierz czas zapytań do bazy i wywołań zewnętrznych. Dodaj brakujące indeksy i usuń zapytania wykonywane w pętli. Strony o stałej treści generuj statycznie. Możesz też wysłać nagłówek <code>Server-Timing</code>, aby widzieć etapy w narzędziach przeglądarki.</p>`,
        },
      ],
    },
    {
      id: 'typowe-pomylki',
      h2: 'Typowe pomyłki',
      html: `<ul>
<li>Ocenianie serwera po jednym pomiarze z własnego komputera.</li>
<li>Kompresja obrazów jako sposób na TTFB: nie zmienia czasu generowania HTML.</li>
<li>Pamięć podręczna, która działa tylko dla zalogowanego testera albo nie działa wcale.</li>
<li>Zmiana hostingu bez sprawdzenia, gdzie czas naprawdę ucieka.</li>
</ul>
<p>Po naprawie porównaj szybkość z konkurencją w <a href="/narzedzia/test-core-web-vitals-porownanie">teście Core Web Vitals</a>.</p>`,
    },
  ],
  faqTytul: 'TTFB i czas odpowiedzi serwera: częste pytania',
  faq: [
    { question: 'Jaki TTFB jest dobry?', answer: 'web.dev podaje 0,8 sekundy lub mniej jako dobry wynik i ponad 1,8 sekundy jako słaby. To orientacyjne progi.' },
    { question: 'Czy TTFB to Core Web Vital?', answer: 'Nie. TTFB nie należy do Core Web Vitals. Pomaga natomiast znaleźć przyczynę wolnego wczytywania.' },
    { question: 'Dlaczego mój pomiar różni się od Waszego?', answer: 'Mierzymy z Frankfurtu. Na wynik wpływają lokalizacja, sieć, pora dnia i stan pamięci podręcznej.' },
    { question: 'Czy CDN zawsze pomaga?', answer: 'Skraca drogę do odbiorcy, gdy może podać stronę z pamięci podręcznej. Gdy każde żądanie trafia do wolnego serwera, zysk bywa mały.' },
    { question: 'Czy wolny serwer obniża pozycje w Google?', answer: 'Nie znaleźliśmy takiej reguły dla samego TTFB. Dokumentacja opisuje ograniczenie pobierania przy wolnych odpowiedziach w dużych serwisach.' },
  ],
  sources: [
    zrodlo('https://web.dev/articles/ttfb', 'web.dev: Time to First Byte (TTFB)'),
    zrodlo('https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget', 'Google: zarządzanie budżetem indeksowania dużych witryn'),
    RAPORT,
  ],
};

export const CZESC_1 = [OBRAZY, TYTULY, OPISY, ALT, TTFB];
