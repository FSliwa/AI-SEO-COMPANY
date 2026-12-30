# DESIGN.md - AI SEO COMPANY (układ z makiety „Desktop - 2”, 6.11.2026; kolory z grafik na LinkedIn, 24.12.2026)

Źródło: makieta `Desktop - 2.svg` (1440 × 7138). Kolory makiety zastąpione
paletą grafik z LinkedIn (tabela niżej). Treść, sekcje i podstrony
bez zmian - zmienia się tylko wygląd. Tokeny w `app/wyglad.css` (`:root`),
strony używają nazw, nie surowych wartości.

## Kolor (paleta grafik z LinkedIn, 24.12.2026)

Zmierzona na 22 grafikach profilu: biel 49%, pomarańcz 22%, czerń 18%, brzoskwinia 9%.
Granat, krem i kobalt z makiety z 6.11.2026 wycofane. Tokeny w `app/wyglad.css` (`:root`).

| Token | Wartość | Rola |
|---|---|---|
| `--w-papier`, `--w-karta` | `#FFFFFF` | tło strony i karty |
| `--w-papier-2` | `#FDF3EE` | pola formularza, tła wewnątrz kart (połowa brzoskwini) |
| `--w-brzoskwinia-tlo` | `#FBE6DD` | pola z liczbą, etykiety, ikony, plakietki |
| `--w-tusz` | `#111111` | tekst główny, nagłówki, ciemne przyciski |
| `--w-tusz-2` | `#5B5B5B` | tekst drugorzędny (6,79:1 na bieli, 5,65:1 na brzoskwini) |
| `--w-linia` | `rgba(17,17,17,.12)` | obramowania, separatory |
| `--w-noc`, `--w-noc-2` | `#111111` | ciemne sekcje: oferta, cennik, panel, kontakt, stopka |
| `--w-pomarancz`, `--w-pomarancz-przycisk` | `#E1532C` | przyciski, duże liczby, wykresy, kropki, sekcja z mapą |
| `--w-na-pomaranczu` | `#111111` | tekst na pomarańczu (4,92:1); biały tylko w dużym nagłówku i ikonie telefonu (3,84:1) |
| `--w-pomarancz-hover` | `#F06A45` | najechanie na przycisk główny |
| `--w-pomarancz-tekst` | `#B63A18` | mały tekst i linki na jasnym tle (5,82:1 na bieli); na czerni wraca `#E1532C` |

Czerń i pomarańcz stykają się ostrą krzywą, bez gradientu (jak baner i kafelki na LinkedIn):
`.results-analityka::after`. Infografika sekcji wyników to `components/TarczaDiagnostyki.jsx`
(projekt w Figmie, ramki „Dial / …”): każdy kształt jest liczbą z `lib/narzedziaLiczby.js`.

Wyniki narzędzi zachowują zieleń `#047857`, bursztyn `#B45309` i czerwień `#B3261E`, bo niosą
znaczenie (dobrze, ostrzeżenie, błąd). Grafiki tła w tej palecie są w `public/images/li/`,
podglądy narzędzi w `public/images/narzedzia/hub-li/` i `przyklady-li/`.

## Typografia

- **Geist** (nagłówki i tekst), **DM Mono** (etykiety sekcji, numeracja).
  Oba z `next/font/google`, podzbiory `latin` + `latin-ext` (polskie znaki).
- Skala: 13 / 14 / 16 / 18 / 20 / 24 / 28 / 32 / 36 px, wyżej tylko H1 i H2 ze zmiennych. Rozmiarów pośrednich
  nie dodawać. Etykieta 13 px mono (najmniejszy tekst; w ozdobnych miniaturach 12 px), wersaliki, odstęp 0,14 em ·
  tekst 16 px / 1,6 · lead 18 px · H3 24 px. Nagłówki 500 (H3 w kartach i tekście 600), odstęp −0,04 em.
- H1 i H2 tylko przez zmienne z `app/wyglad.css`, bez własnych `clamp()` w komponentach:
  `--w-h1` (do 60 px), `--w-h1-art` (artykuły i szablony, do 52), 44 px na stronie narzędzia od 1340 px (obok stoi formularz), `--w-h2` (rozdział: 56 na stronie
  głównej, 48 na podstronach), `--w-h2-tekst` (sekcja tekstu, do 36). H2 nigdy nie jest większe od H1.
- Kropka akcentu po nagłówku sekcji (makieta: „Nasza oferta.”) jako
  dekoracyjny kwadrat `::after` - nie zmienia tekstu w DOM.

## Odstępy i kształt

- Siatka 8 px. Sekcja: `--w-odstep` (64 px na telefonie, 104 na komputerze) góra/dół, tak samo na stronie głównej. Między sekcjami tekstu
  i rozdziałami narzędzi: `--w-odstep-tekst` (56-80 px). Szczegóły w „Rytm podstron”.
- Promienie: 12 (pola), 16 (element w karcie), 24 (karta, `--w-promien-karta`), 32 (panel, `--w-promien-panel`),
  pełny (przyciski, pigułki).
- Cienie: karta na papierze jest płaska (obrys 1 px `#E2E2E2`). Cień dostaje to, co pływa nad stroną, i karta po
  najechaniu. Tylko cztery tokeny: `--w-cien-karta`, `--w-cien-karta-hover`, `--w-cien-okno`, `--w-pierscien`.
- Szkło (rozmycie tła) tylko na warstwie nad treścią: nagłówek po przewinięciu, menu, pasek akcji, baner zgody.

## Komponenty

- **Przyciski**: główny (pomarańcz, ciemny tekst, strzałka ↗/→), drugorzędny
  (obrys 1,5 px tusz/brzoskwinia, przezroczysty), cichy (link z podkreśleniem).
  Wysokość 52 px, w kartach i nagłówku 44 px (`--w-przycisk-h`, `--w-przycisk-h-maly`), pismo 16 px.
  Fokus: obrys 3 px `--w-pomarancz-tekst` na papierze, `--w-brzoskwinia` na czerni.
- **Etykieta sekcji**: ✳ + tekst mono w pomarańczu.
- **Karty**: `--w-karta`, obrys 1 px, promień 24. Karta
  wyróżniona (Booster Pack): obramowanie 1,5 px pomarańcz.
- **Nagłówek strony**: przezroczysty nad hero, ciemny tekst; po przewinięciu
  papier 90 % z rozmyciem.
- **Pytania**: jeden wygląd na wszystkich stronach: tytuł i odsyłacz do formularza po lewej, pytania po prawej,
  numeracja mono `01` z licznika CSS (nie trafia do tekstu strony).

### Kafle wyników i pasek audytu (24.12.2026)

- Kafle pod hero (`components/HeroKlienci.jsx`): kolejność jak w Usługach na LinkedIn (Madame Thai, Stef-Bud, Staniax, TQL). Liczby i fala z Search Console, start z `lib/startGsc.js` (`node scripts/start-gsc.mjs`), potem API. Okres jako zakres dat, nie „91 dni do…”, bo to czyta się jak odliczanie.
- Pasek w karcie „Chcesz osiągnąć podobne wyniki?” (`components/Results.jsx`): adres idzie przez `lib/startAudytu.js` i audyt startuje sam. Zwykły link `?url=` tylko wypełnia pole (limit audytów).

### Runda 3 z LinkedIn (24.12.2026)

- „Nasze wyniki”: `components/Linia89.jsx` zamiast filmu ASE-BOT. Migawka z datą, liczba 89 jest częścią rysunku.
- Strona wizytówki Google: `components/MapaKropek.jsx`. Te same 49 punktów co na zrzucie `public/images/panel/mapy.webp`; zmieniać razem.
- Strona panelu: `components/PanelTelefon.jsx`, ekrany z publicznego demo w widoku aplikacji (User-Agent `AISEOPanelApp/1`). Po premierze w sklepach zamienić pigułkę „wkrótce” na linki.
- Tabele na telefonie: najważniejsza kolumna musi być widoczna bez przewijania. Cennik jako karty (`.tabela-cennik`), porównanie jako siatka (`.tabela-porownanie`), role ARIA zostają w JSX.
- Napisy na telefonie od 13 px, w miniaturach okien panelu od 12 px. Pole dotyku w nagłówku ma 44 px wysokości.
- Przed wydaniem usunąć nieużywane pliki (ok. 9 MB): `public/projects/ase-bot-demo.mp4`, `public/images/panel/przeglad-telefon.webp`, `public/images/panel/en/przeglad-telefon.webp` i odpowiedniki z `public/images/wyglad/`, które mają nowe wersje w `public/images/li/`. Najpierw sprawdzić, czy nie używają ich maile.

### Runda 4 z LinkedIn (24.12.2026)

- Karty usług (`.gory-oferta .service-card`): biel, brzoskwinia, biel, pomarańcz. Karty narzędzi (`.dn-siatka .dn-karta`): czerń, brzoskwinia, pomarańcz, czerń. Tekst wyróżniony w kartach dziedziczy kolor; nie wpisywać bieli na stałe (w EN znikały frazy, czyli powstawał ukryty tekst).
- Portret Filipa: `public/images/filip/`, podpis autora przez `components/PodpisPortret.jsx`, duży na „O nas”, mały w kaflu z telefonem. Tło zdjęcia to dokładnie #E1532C, więc kadr łączy się z polem bez krawędzi.
- Tabele od 3 kolumn: `CompareTable` i niemiecka `Tabelle` do 640 px zmieniają się w karty (`.tabela-karty`), nazwa kolumny z `data-kolumna`.
- Wykres tygodni (`SeriaTygodniowaGsc`): poziome słupki, na telefonie słupek ma własną linię.
- Obrys fokusu na pomarańczu jest czarny.

## Grafika

- Hero strony głównej (wariant A „hero v8”): tekst po lewej, po prawej kafle narzędzi i okno panelu, góry i mgła w dole.
  Pliki: `components/Hero*.jsx`, `components/Hero.css`, `lib/heroNarzedzia.js`.
- Hero pięciu stron usług (`components/TloGory.jsx`): góry w dolnej części, czasza po prawej, tekst do lewej.
- Kontakt: linie gór nad stopką. Cennik: poziomice u dołu. Innych pasm i fal nie dodawać.
- Telefon dostaje osobne, lekkie pliki z `public/images/li/tel/` (2000 px wystarcza na ekran 3x).
- Ikony: obrysowe, 1,5 px, kolor akcentu. Bez emoji jako ikon.
- Sceny Spline nie ma nigdzie (hero od 19.11.2026, sekcja wyników od 6.11.2026).

## Kursor

Grot i rączka czarne albo białe zależnie od jasności tła pod kursorem
(`components/KursorWgTla.jsx`): kolor tła elementu, piksel obrazka tła
(`data-kursor="obraz"`) albo `<img>`. Ustawia `html[data-kursor-tlo]`.
Bez JS działają stare reguły `.cursor-light`.

## Ruch

Jeden zestaw w `app/wyglad.css`: krzywa `--r-ease` `cubic-bezier(0.16,1,0.3,1)`, wyjścia `--r-ease-in`
`cubic-bezier(0.7,0,0.84,0)`; czasy `--r-d-mikro` 140 ms, `--r-d-std` 240 ms, `--r-d-wej` 400 ms, `--r-d-wyj` 200 ms,
`--r-d-rys` 1100 ms (jednorazowy wykres), odstęp między kartami `--r-stagger` 50 ms. Stare `--w-ruch-*` i `--transition-*`
to aliasy, nowych nie dodawać. Biblioteki animacji nie ma (framer-motion usunięty 30.12.2026).

- Animować tylko transform, translate, scale, opacity, filter i clip-path; kolor, tło i obrys przy najechaniu;
  `grid-template-rows` przy rozwijaniu. `transition: all` jest zakazane.
- Wejście sekcji: `animation-timeline: view()`, 12 px, jeden raz. Pierwszy ekran nigdy nie startuje z opacity 0.
- Najechanie: karta w górę o 4 px, przycisk o 2 px. Wciśnięcie: skala 0,97.
- Bez samoprzewijania, liczników od zera, pętli przyciągających wzrok i przejmowania przewijania.
- Ruch ma tłumaczyć zmianę stanu: przycisk mówi „Wysyłam…” i „Wysłane”, krok narzędzia kończy się znakiem gotowe,
  menu rośnie z miejsca przycisku. Animację można przerwać w połowie (przejścia, nie klatki).
- Pętle tła (chmury, czasza) stoją poza ekranem: `components/PetleWidoczne.jsx`, `data-petla`.
- Wszystko przy `prefers-reduced-motion: no-preference`.

## Cennik

Etykieta kategorii mono nad nazwą pakietu (`✳ SEO`, `✳ WWW + SEO`, aria-hidden),
nagłówek karty wyśrodkowany, ikony obrysowe przy cechach (`li[data-ikona]`,
maski SVG w `app/wyglad.css`) zamiast znacznika.

## Realizacje (portfolio)

- Układ z makiety: etykieta „✳ Wybrane realizacje”, po lewej oś na łuku z klientami
  (`role="tablist"`, strzałki/Home/End), po prawej karta: logo marki, „Widoczność w Google”,
  zdanie o kliencie, przełącznik Wyświetlenia / Kliknięcia, wykres, dwie metryki, okres i źródło, link.
- Dane tylko prawdziwe: krzywe z paneli Search Console klientów (`lib/realizacjeGsc.js`,
  generator `scripts/wykresy-gsc.py`), metryki wprost z kafelków GSC. Bez procentów i bez
  krzywych „na oko”. Dymek pokazuje wartości z „ok.”, bo to odczyt z wykresu.
- Kolory: linia i pole pomarańcz `#E1532C` (pole 26 % → 0), metryki czerń `--w-noc`,
  aktywna zakładka biała pigułka, nieaktywne 50 % krycia.
- Tło: pas z mglistymi górami (`gory-swit.webp` odbite w poziomie, maska do papieru).
- Ruch: karta wchodzi od dołu, linia rysuje się od lewej (`clip-path`), przełącznik
  przechodzi krzywą (`transition: d`), puls kropki aktywnej pauzowany poza ekranem;
  przy `prefers-reduced-motion: reduce` brak animacji i przejść.
- Telefon i tablet (≤ 900 px): oś zamienia się w przewijany rząd pigułek, karta w jednej kolumnie.

## Runda 5 (24.12.2026)

- Cena w hero: `components/CenaWHero.jsx`, jedna kwota na brzoskwiniowym polu (cennik: trzy wiersze). Kwoty
  tylko z `CENY` w `lib/narzedziaLiczby.js`. Na telefonie cena stoi pod przyciskami, bo niżej zasłania je baner zgody.
- Strony branżowe i wizytówka: przyciski przed „Krótką odpowiedzią” (`.hero-cta-row--od-razu`).
- Wynik klienta na stronach branżowych: `.kpi-gsc`, kliknięcia jako duży pomarańczowy kafel, reszta mniejsza.
- Oferta pozycjonowania w AI: `.geo-ceny`, trzy karty (pomarańcz, czerń, brzoskwinia).
- Zrzuty panelu na `/panel-klienta`: kadr jednego fragmentu (`KADRY` w `PanelPageClient.jsx`), nie cały ekran.
- Tabele artykułów: `components/TabeleArtykulu.jsx` (w `app/[locale]/blog/layout.js`) zamienia na telefonie tabele
  od 4 kolumn i 3-kolumnowe z długim tekstem w karty. Odpowiedź powyżej 36 znaków (`lib/tekstWezla.js`) zajmuje
  całą szerokość, krótsze stoją po dwie. Od 7 kolumn: przewijanie z przyklejoną pierwszą kolumną.
- Spis treści na telefonie startuje zwinięty.
- Błąd formularza stoi przy polu, którego dotyczy; komunikat po wysłaniu zapytania przewija się na środek ekranu.
- Przykład DEMO zawsze ma podpis „Przykład (DEMO)” i nie mówi, że cokolwiek wysłaliśmy.
- Jedna nawigacja po klientach w portfolio: pigułki nad zakładkami są ukryte.

## Rytm podstron (24.12.2026)

Podstrony mają ten sam układ co pytania na stronie głównej. Reguły: blok „Rytm i skala wszystkich podstron”
na końcu `app/wyglad.css`.

- Jedna lewa krawędź: okruszki, H1, nagłówki, karty, formularz i stopka zaczynają się w tym samym miejscu
  (`--container-width`, na telefonie 20 px marginesu).
- Sekcja tekstu od 1100 px: nagłówek po lewej (min. 300 px, przyklejony podczas czytania), treść po prawej,
  800 px. Klasy: `.de-abschnitt`, `.sekcja-kompakt`, `.sekcja-2kol`, `.spoke-sekcja`, `.zrodla-sekcja`,
  `.faq-apple--2kol`; strony z układu treści i huby: `main.tresc-2kol` + `.karta-tresci`. Od 769 do 1099 px:
  jedna kolumna 800 px z tą samą lewą krawędzią.
- Narzędzia i szablony: spis treści po lewej, rozdziały po prawej.
- Artykuły, porównania, opisy błędów i strony prawne: jedna wyśrodkowana kolumna do czytania; okruszki
  i pytania mają szerokość tekstu pod nimi. Tabela od 4 kolumn wychodzi w artykule po 72 px na boki.
- Tekst sekcji nie dostaje ramki. Ramka jest dla kart, które się porównuje albo klika.
- Etykieta ✳ stoi nad każdym H2 rozdziału na stronach oferty, także w sekcji tekstu (`.kolumna-tytul`). W artykułach,
  pytaniach i źródłach H2 jest sam.
- Karta zamykająca `.cta-karta`: brzoskwinia, tekst i jeden przycisk do lewej. Nic nie jest wyśrodkowane poza sekcją pakietów.
- Hero z grafiką po prawej (góry, czasza): cena stoi pod przyciskami, bo prawa kolumna jest zajęta.
- Trzy karty w dwóch kolumnach (tablet): ostatnia na całą szerokość (`.siatka-3`).
- Telefon: pole dotyku min. 44 px, tekst w karcie min. 17 px od ramki.
- Kwoty i liczby („1 900 zł”, „24 h”) nie łamią się w środku: `components/Typografia.jsx`.
- „Ogranicz ruch” obsługuje CSS. Gdy potrzebny jest JS: `useBezRuchu()` z `lib/useBezRuchu.js` (inaczej React #418).

## Runda 6: strona główna (24-25.12.2026)

Reguły są w `app/glowna.css` i działają pod klasą `.glowna` na `<main>` (`app/[locale]/page.js`, `components/de/HomeDe.jsx`). Reguły `.pricing` z tego pliku działają na wszystkich stronach z cennikiem.

- **Nagłówek sekcji.** Od 1000 px H2 stoi po lewej, wprowadzenie po prawej. Poniżej wszystko do lewej, jedno pod drugim. Rozmiar H2 pochodzi tylko z `--w-h2`.
- **Dwa tony.** `components/Dwuton.jsx` dzieli nagłówek na mocną myśl i szarą resztę. Treść nagłówka się nie zmienia.
- **Odstępy.** Góra i dół sekcji to `--g-odstep` (64-104 px). Nie dopisywać własnych marginesów w komponentach.
- **Kolejność.** Hero, wyniki klientów z ceną, usługi, dlaczego my, wyniki, portfolio, diagnostyka, cennik, panel, narzędzia, blog, pytania, kontakt. Cennik stoi przed narzędziami.
- **Kolor kart.** W jednym rzędzie jedna karta pomarańczowa, jedna brzoskwiniowa, reszta biała lub czarna.
- **Ruch.** Bez samoczynnych karuzel i liczników. `ScrollReveal` to zwykły div z klasą `r-odsl`, ruch robi CSS (`app/ruch.css`).
- **Bez `content-visibility: auto` na sekcjach.** Zaniżona wysokość zastępcza sprawiała, że odnośnik `#kontakt` zatrzymywał się około 2 000 px przed formularzem.
- **Telefon.** Zakres pakietu (`ZakresPakietu.jsx`) i filary oferty (`Zwijka.jsx`) rozwija wiersz z plusem. Treść jest zawsze w HTML, ukrywa ją tylko CSS.
- **Panel klienta.** Wszystkie trzy widoki są w HTML, widać wybrany.
- **Ceny.** `cena(klucz, 'de')` zwraca euro w zapisie niemieckim („450 €”).
- **Pasek skrótów do narzędzi zostaje.** Bez niego spada liczba wystąpień fraz „seo” i „strony” (`kontrola-fraz.py`).

## Runda 7: odstępy i sekcje po przeglądzie (25-30.12.2026)

Dziewięciu recenzentów zgłosiło 124 uwagi. Poprawki leżą w siedmiu arkuszach ładowanych po `app/glowna.css`: `r7-gora`, `r7-srodek`, `r7-dol` (strona główna od góry do stopki), `r7-de`, `r7-uslugi`, `r7-tresc`, `r7-narzedzia`.

- **Rytm nagłówka.** Etykieta, 16 px, H2, 16 px, wprowadzenie (`--w-lead`, 16-18 px), `--g-pod-glowa` (32-48 px), treść. Bez wyjątków w pojedynczych sekcjach.
- **Lewa krawędź.** Hero, kafle i sekcje stoją w kontenerze 1360 px. Na telefonie margines ma 20 px, także w narzędziach.
- **Styk sekcji z grafiką gór.** Około 200 px treść do treści na komputerze i 128 px na telefonie. Zmienia się padding, nie grafika.
- **Karty w rzędzie.** Tytuł, opis, cena, przycisk i lista leżą na wspólnych liniach (`subgrid`). Na telefonie karta przesuwana palcem ma wysokość własnej treści.
- **Cennik.** Ramka o stronie WWW stoi pod przyciskiem, więc trzy przyciski są na jednej wysokości. Zakres i dodatki są w `.pricing-reszta`.
- **Karuzele.** Jedna klasa strzałek (44 px, biała, ramka #CAC6C3). Na telefonie strzałki i licznik stoją pod kartami.
- **Narzędzia.** Jedno pole, jeden przycisk. Ustawienia dodatkowe chowa `components/narzedzia/Rozwin.jsx`; pola zostają w formularzu i zawsze się wysyłają. Ten sam układ mają wersje PL, EN i DE.
- **Artykuły.** Tekst #111111, metadane #5B5B5B, tabela nie wychodzi poza kolumnę tekstu.
- **Kontener flex zjada spacje między tekstem a `<span>`.** Tekst z `bezLamania()` w przycisku lub linku musi być w jednym `<span>` („16 PDF-Vorlagen laden”).
- **Tło z gradientem i ramką.** Dodać `no-repeat border-box`, inaczej Safari powtarza gradient pod ramką.
- **Kontrola.** Skrypty w `~/Projekty/ai-seo-prace/runda-7/`: `wsz.mjs` (309 adresów), `testy.mjs` (odnośniki, formularz, ruch, narzędzia, Safari), `zrz.mjs` (zrzuty).

## Runda 8: jeden system na wszystkich podstronach (30.12.2026)

Audyt 69 adresów i 18 nagrań o UI, ruchu i UX. Raport: `~/Desktop/AI SEO COMPANY/audyt-podstron-2026-12-30/`.

- **Hero podstrony.** Zawsze do lewej: okruszki, etykieta, H1, lead, dwa przyciski, wiersz zaufania. Klasy `.hero-2kol.hero-uklad`,
  od 1100 px „Krótka odpowiedź” albo cena w prawej kolumnie. Na telefonie główna akcja mieści się na pierwszym ekranie 390×844.
- **Dowody.** `components/DowodyGsc.jsx` pod hero stron usług: te same liczby co kafle strony głównej (`useRealizacjeGsc`).
- **Narzędzia.** Każda strona kończy się sekcją kontaktu, a przy wyniku stoi „Wyceń naprawę” (`WycenNaprawe`). Błąd pod polem
  i przyciskiem, z `role="alert"`. Jeden styl pól: 52 px, `#FDF3EE`, obrys `#8B8B8B`.
- **Suwak przed i po** na stronie makiety: `components/narzedzia/SuwakPrzedPo.jsx`, `input type="range"`.
- **Pływający „Wyceń projekt”** (`Footer.jsx`) jest tylko do 768 px i chowa się, gdy w widoku jest inne wezwanie. Linki menu się nie liczą.
- **Szablony** mają ten sam spis treści (belka na telefonie) i układ pytań co narzędzia. Na kartach w hubie stoi pierwsza strona PDF.
- **Formularz.** Potwierdzenie zostaje na ekranie i dostaje fokus. `role="status"` jest w HTML od początku.
- **`viewport-fit=cover`** jest włączone, więc `env(safe-area-inset-*)` działa: paski przy dole muszą je dodawać do paddingu.
- **Chmury bez `preload()`.** Podpowiedź z hero strony głównej szła na każdą podstronę i zabierała 146 kB z wysokim priorytetem.
- **Skrypty.** `~/Projekty/ai-seo-prace/runda-8/`: `migracja.py` (rozmiary, cienie, przejścia do tokenów), `martwy-css.cjs`
  (reguły bez użycia), `podmien.py` (podmiana w pliku współdzielonym), `skala.mjs` (ile rozmiarów, cieni i przycisków jest na stronach).

## Runda 9 (30.12.2026): charakter zamiast szablonu

Powód: po rundzie 8 serwis był równy, ale wyglądał jak szablon. Zasady pochodzą z nagrań 23-25, 28-30, 32, 35, 36 i ze skilli,
które te nagrania polecają (Impeccable, Taste Skill, Emil Kowalski, Transitions.dev). Gdy ten rozdział mówi coś innego niż
wcześniejsze, obowiązuje ten.

- **Etykieta nad H2** to zwykłe słowa: Geist 16 px, #5B5B5B, bez gwiazdki ✳, wersalików, rozstrzelenia i kroju technicznego.
  DM Mono (`--w-kod`) zostaje tylko dla kodu, adresów i pól technicznych.
- **Numery** 01, 02, 03 tylko tam, gdzie kolejność coś znaczy (`Proces`). Karty, pytania i filary nie mają numerów.
- **Skala:** H1 do 72 px, H2 do 56 px, tytuł wiersza 24-40 px, liczba w karcie 64-80 px, tekst 18 px.
- **Karta** ma wypełnienie (#FDF3EE, #FBE6DD, #111111, #E1532C) albo jej nie ma. Bez białych kart z cienką szarą ramką,
  bez karty w karcie i bez kolorowej kreski z lewej strony ramki.
- **Układ:** siatka trzech i więcej jednakowych kart nie może być podstawą sekcji. Zamiast niej `Wiersze`, `Przeglad`, `Proces`,
  filary (`service/ServiceCarousel`), scenariusze (`service/SubpagePortfolio`), `.kolumny-tekstu`. Odstęp rozdziału: do 88 px.
- **Figury** (`components/Figura.jsx`): 15 płaskich rysunków w palecie marki zamiast ikonek w kwadracikach.
- **Nagłówek:** od 1280 px pełna nawigacja (`components/NawKomputer.jsx`), pod nią panel z figurą. ≡ zostaje na mniejszych ekranach.
  Pasek jest biały, bez szkła, bo szkło nad czernią robiło się szare.
- **Ruch:** strona rusza się, kiedy rusza się użytkownik. `components/RuchStrony.jsx` daje dwa atrybuty: `data-w-oknie`
  (składanie raz, po wejściu w okno) i `data-wskaznik` (położenie myszy w `--wx`, `--wy`). Przewijaniem sterowane są linia procesu,
  ściana projektów i pierścienie tarczy (`animation-timeline`). Każda strona ma jeden mocny moment, a nie to samo wjechanie
  każdej sekcji. Po najechaniu rusza się element w środku karty. Przycisk: wciśnięcie 0,97, strzałka przejeżdża, napis stoi.
- **Dane w rysunku:** słupki w pasie dowodów i w „Dlaczego my” to prawdziwe tygodnie z Search Console, nie ozdoba.
- **Cennik:** wyróżniony jest jeden pakiet (Premium, pomarańczowe tło), kwota ma do 64 px, przyciski są czarne.
- Kropka wybranego klienta w portfolio pulsuje trzy razy i staje. Kafle hero widać od pierwszej klatki.

