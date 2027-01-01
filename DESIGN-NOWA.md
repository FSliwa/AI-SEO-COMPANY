# Nowa strona AI SEO COMPANY: zasady wyglądu

Stan: 30.12.2026, gałąź `nowa-strona`. Dotyczy stron w `app/(nowa)/`. Pozostałe strony (`app/[locale]/`) mają stary układ (`DESIGN.md`) z nowymi częściami wspólnymi, patrz „Podstrony w starym układzie”. Oba układy to osobne główne layouty Next.js: przejście między nimi wczytuje stronę od nowa.

## Pomysł

**Szukają cię i dzwonią, a krzywa rośnie.** Strona mówi tym samym językiem co baner i kafelki na LinkedIn oraz logo „Pasek wyszukiwania”: płaskie pola, jedna rosnąca krzywa z kropką startu, biały pasek od lewej krawędzi, karta „połączenie przychodzące”, wielkie liczby.

Podpis strony to krzywa w hero. Jej kształt to kliknięcia klienta z Google dzień po dniu od pierwszego dnia danych (`lib/nowa/odZera.js`). Kropkę można przesuwać, a na końcu dzwoni nowy klient.

## Pole i przedmiot

- **Pole** to płaski kolor na całą szerokość: `.pole-czarne`, `.pole-pomarancz`, `.pole-brzoskwinia`, `.pole-biale`. Pole nie ma zaokrągleń, ramek ani cienia. Pola stykają się ze sobą bez odstępów.
- **Przedmiot** leży na polu i jest zaokrąglony: karta połączenia, okno panelu, telefon, przycisk, pasek. Promień 28 px, pigułki 999 px.
- Nie ma trzeciej kategorii. Biała karta z cienką ramką i ikoną w kwadraciku to szablon i jest zakazana.

## Kolory

`#111111`, `#E1532C`, `#FBE6DD`, `#FFFFFF` oraz drugi ton tekstu: `#5B5B5B` na jasnym, `#CAC6C3` na czarnym. Na pomarańczu tekst jest czarny (biały ma za mały kontrast). W kodzie używaj zmiennych: `--czarny`, `--pomarancz`, `--brzoskwinia`, `--bialy`, `--drugi`, `--kreska`. `--drugi` i `--kreska` same dopasowują się do pola.

## Pismo

Montserrat, dwie grubości: 700 na nagłówki, liczby i przyciski, 500 na tekst (600 tylko w szarej linii nad nagłówkiem i podpisach). Duże napisy mają ciasny rozstrzał (od −0,045 do −0,065 em) i interlinię 1,0-1,1, tekst ciągły 1,5-1,65.

Rozmiar bierze się tylko ze zmiennej, w obu układach. Innych rozmiarów, `clamp`, `cqi` i `em` na pismo nie używamy.

| Zmienna | Komputer | Telefon | Do czego |
|---|---|---|---|
| `--t-przypis` | 14 | 14 | źródła, daty, podpisy, okruszki |
| `--t-tekst` | 17 | 16 | tekst, przyciski, tabele |
| `--t-wstep` | 20 | 18 | wstęp pod nagłówkiem, szara linia nad H2 |
| `--t-h4` | 24 | 20 | tytuł karty, pytania |
| `--t-h3` | 32 | 26 | H3, liczby pomocnicze |
| `--t-h2` | 48 | 30 | H2, ceny, jedna liczba w sekcji podstrony |
| `--t-h1-pod` | 64 | 36 | H1 podstrony |
| `--t-h1` | 80 | 38 | H1 strony głównej |
| `--t-liczba` | 120 | 64 | tylko wyniki klientów na stronie głównej: „0 → 230”, „1 692”, „487” |

- **Jeden duży element w sekcji.** Jeśli H2 ma 48 px, liczby w tej samej sekcji mają najwyżej 32 px, chyba że liczba jest wynikiem klienta albo ceną.
- H2 ma najwyżej 3 wiersze na komputerze i 5 na telefonie. Wiersz tekstu ma najwyżej 75 znaków.
- Długi opis: `Reszta.jsx` pokazuje pierwsze zdanie, reszta stoi w `<details>`. Cały tekst jest w HTML.
- Nagłówek sekcji ma dwa tony: szara linia (`.tytul-nad`, zwykłe zdanie, nie wersaliki) i H2 pod nią. Komponent `Tytul`.
- Zakazane: wersaliki z rozstrzałem, gwiazdka ✳, numerki 01/02/03, krój techniczny jako ozdoba, H2 wyśrodkowane.

## Krzywa i kropka

Krzywa pojawia się tylko tam, gdzie są dane albo gdzie pokazuje drogę (proces). Kształt zawsze z danych: `components/nowa/krzywa.js` (`probkuj`, `sciezka`, `naKrzywej`). Początek i koniec oznacza `.kropka`. Nie rysuj krzywej jako ozdoby.

## Pasek

`.pasek` to biała pigułka wychodząca od lewej krawędzi ekranu albo pola. Niesie jedną krótką informację przy liczbie. Najwyżej jeden na sekcję albo pole.

## Przyciski

`Guzik`: pigułka z okrągłym polem na słuchawkę. Główna akcja (wycena) ma słuchawkę, przejście do narzędzia strzałkę. Drugi przycisk to `.odnosnik` (podkreślony tekst). Jeden `Guzik` na ekran.

## Ruch

- Rusza się to, czego dotyczy treść: krzywa, telefon, liczba, okno. Do tego każda sekcja ma jedno krótkie wejście (niżej: „Wejścia sekcji”); akapity w tekście do czytania stoją.
- Jedna krzywa `--luk`, trzy czasy: `--szybko` 160 ms, `--norma` 280 ms, `--dlugo` 700 ms. Tylko `transform`, `translate`, `scale`, `rotate`, `opacity`, `clip-path`, kolor.
- Ruch od przewijania przez `animation-timeline: view()` w `@supports ((animation-timeline: view()) and (animation-range: 0% 100%))` i w `@media (prefers-reduced-motion: no-preference)`. Bez wsparcia element stoi w stanie końcowym.
- Nic na pierwszym ekranie nie zaczyna od `opacity: 0`. Żadna treść nie jest niewidoczna bez JavaScriptu.
- Zakazane: liczniki od zera, samoprzewijanie, przejmowanie przewijania, nowe biblioteki.

### Wejścia sekcji (runda 11, mocniejsze od rundy 13)
Każdy element sekcji wchodzi raz, a ruch zależy od jego roli. Działa sam na każdej podstronie: `components/Wejscia.jsx` w obu układach, logika w `lib/wejscia.js`, style w `app/wejscia.css`.

| Rola | Co to jest | Ruch | Czas |
|---|---|---|---|
| tytul | H2 | odsłania się od góry, 44 px | 860 ms |
| lead | zdanie pod nagłówkiem | dochodzi 28 px | 700 ms, 140 ms później |
| karta | karty, wiersze, pozycje list, tabele | dochodzą 32 px, jedna po drugiej co 70 ms (najwyżej 5 kroków) | 700 ms |
| obraz | zdjęcie, rysunek, okno panelu | odsłania się od lewej, skala 1,06 do 1 | 900 ms |

- Krzywa `--luk`, bez odbijania. Start, gdy element jest 18% nad dolną krawędzią okna. Runda 13 powiększyła przesunięcia i złagodziła krzywą, bo przy 16 px i ostrej krzywej właściciel nie widział ruchu.
- Nic nie jest chowane, dopóki użytkownik nie zacznie przewijać. Roboty, wydruk i pierwszy ekran widzą całą treść. Po skoku do sekcji treść jest od razu gotowa.
- Element z własną animacją (krzywa, linie wierszy, słupki) nie dostaje roli. Nie chcesz wejścia w jakimś miejscu: dodaj `data-bez-wejscia`.
- Nie dokładaj ogólnych wejść przez `animation-timeline: view()`. Tam zostają tylko ruchy treści: linie, słupki, krzywe, kolumny tabel.

### Ruch, który coś pokazuje (runda 12)

Wejście sekcji to za mało. Sekcja z danymi, listą albo rysunkiem odpowiada na mysz i dotyk, a odpowiedź mówi coś o treści:

- lista obok rysunku: wskazany wiersz zapala swoją część, reszta przygasa (tarcza audytu, okno panelu),
- wykres: słupek pod kursorem pokazuje tydzień i wartość (`PoleTygodni.jsx`, `SeriaTygodniowaGsc.jsx`),
- zakładki: jeden znacznik jedzie do wybranej pozycji (`useZnacznik.js`), strzałki na klawiaturze,
- rząd zrzutów: wskazany zostaje, pozostałe przygasają, przy kursorze nazwa klienta.

Kreski nad wierszami i znaki list rysują się raz, razem z wejściem wiersza (`app/wejscia.css`). Nigdy nie są przypięte do przewijania, bo zatrzymany ekran pokazywał urwaną kreskę. Do przewijania wolno przypiąć tylko duży rysunek, który w każdym stanie wygląda na skończony.

### Przedmiot, który odpowiada (runda 13)

Każda ważna sekcja ma jeden duży przedmiot, który pokazuje to, o czym mówi tekst, i zmienia się po działaniu użytkownika. Wzory:

- przełącznik przed i po: trzy kafle i telefon (`r13-TrzyRzeczy.jsx`), miesiąc z raportem i z panelem (`r13-Dowody.jsx`),
- jedna scena, kilka obrazów: te same elementy układają się w następny rysunek przez `clip-path` (`r13-Filary.jsx`, `r13-rt-Misja.jsx`),
- spis i jedno pole: wybór po lewej, jedna duża odpowiedź po prawej, wszystko w HTML z serwera, radio albo strzałki (`CompareTable.jsx`, układ `pytania`; `ai/r13-rg-Pytania.jsx`),
- karty leżące na sobie: rozsuwa się wybrana, reszta przesuwa się przez `translate` (`Filary.jsx`),
- liczba przy swoim wykresie: wskazany tydzień podmienia liczbę, bez liczenia (`PoleTygodni.jsx`).

Rysunek układa się raz, gdy wejdzie w okno: `r13-useWejscie.js` nadaje `data-faza="czeka"`, potem `"gra"`. Bez JavaScriptu i przy „ogranicz ruch” atrybutu nie ma, więc stoi stan końcowy. Taki rysunek dostaje `data-bez-wejscia`.
Dane przykładowe są podpisane („przykład”). Liczb z testu ChatGPT z listopada nie powiększamy.
Style sekcji na podstronach leżą w `app/r13/*.css` i importują je komponenty, które ich używają (nie `layout.js`), więc każda strona ładuje tylko swoje.
Nowe klasy i `@keyframes` mają przedrostek sekcji. Zderzenia nazw były najczęstszym błędem rundy 12.

## Nagłówek i nawigacja (runda 13)

- Nagłówek z menu wrócił (decyzja właściciela z 31.12.2026). Od 1180 px: Usługi, Narzędzia, Wyniki, Cennik, Firma, języki, `Zaloguj się` i biały `Wyceń projekt`. Usługi, Narzędzia i Firma otwierają panel z listą i pomarańczowym kaflem. Poniżej 1180 px: słuchawka i `Menu` na cały ekran.
- Logo: wersja główna z brandbooka 1.0 (31.12.2026), także na telefonie. Zasady niżej, w sekcji „Logo”. Nazwa firmy zostaje w `alt` i w `title`.
- Stan menu: `useMenu.js`. Tło pod otwartym menu nie przewija się, zmiana języka prowadzi do tej samej strony, bieżąca strona jest zaznaczona.
- Pełny spis stron stoi też w stopce: sześć grup, trzy kafle, języki, logowanie i profile firmy. Teksty odnośników liczą się do fraz, więc nie skracamy ich.
- Pływająca karta `Wyceń projekt` ze słuchawką (`PasekTel.jsx`) działa tylko poniżej 1180 px, więc na ekranie nigdy nie ma dwóch takich przycisków. Chowa się nad cennikiem, tabelami cen, formularzem i stopką.
- Profile w `lib/firma.js` (`PROFILE_FIRMY`). Dopisujemy tylko konta, które na pewno są nasze: LinkedIn firmy i Facebook. Nie dodawać `instagram.com/aiseocompany` (nie do potwierdzenia) ani `youtube.com/@aiseocompany` (cudza firma).
- Linki do własnych stron są względne. Pełna domena w treści trafia przez `lib/sciezka.js`.

## Logo (31.12.2026)

Źródło zasad: brandbook 1.0, strony 6-10 i 20-21. Pliki w `public/marka/` robi `~/Projekty/ai-seo-prace/logo-strona/pliki.py` z gotowych plików brandbooka. Kształtu nie rysujemy od nowa.

| Miejsce | Plik | Wielkość |
|---|---|---|
| Nagłówek | `logo-na-ciemne.svg` | wysokość 40 px, do 1365 px i na telefonie 34, do 359 px 28 |
| Stopka | `logo-na-ciemne.svg` | szerokość 212-560 px |
| Okno panelu, „Misja” na blogu, 404 | `logo-na-ciemne.svg` | od 120 px szerokości |
| Obrazy do udostępniania (`public/og`) | `logo-pelna-nazwa-na-jasne.svg` | 392 px |
| Karta przeglądarki | `favicon.svg` (awatar „AI i słuchawka”), `favicon.ico`, `apple-touch-icon.png` | od 16 px; decyzja właściciela z 31.12.2026, brandbook (str. 6) podaje sam przycisk. Przy zmianie podbić `?v=` w `lib/uklad.js` |
| Ikona na ekranie telefonu | `apple-touch-icon.png` (awatar) | 180 px |
| Dane strukturalne | `ai-seo-company-logotyp-v3.png` i `-v3-kwadrat.png` | 1420 i 1200 px |

- Na czarnym pasek jest biały, na białym, pomarańczowym i brzoskwiniowym czarny.
- Wolne pole z każdej strony: 3/8 wysokości logo. Najmniejsza szerokość: główna 100 px, z pełną nazwą 180, awatar 40, przycisk 16.
- Nie rozciągamy, nie obracamy, bez cienia i obrysu, bez innego napisu w pasku.
- Zrzuty panelu na podstronach mają w menu bocznym jeszcze stare logo. Do czasu nowego panelu używamy plików `*-bez-menu.webp` (`logo-strona/zrzuty.py`) albo kadru z `components/panel/kadry.js`.
- Test: `node ~/Projekty/ai-seo-prace/logo-strona/miejsca.mjs` mierzy wielkość i wolne pole, `naglowek.mjs` sprawdza nagłówek w 12 szerokościach i trzech językach.

## Telefon

Jedna kolumna, margines 20 px, cele dotyku od 44 px, bez przewijania w bok. Pola dalej są na całą szerokość. Kolejność: liczba albo obietnica, dowód, akcja, szczegóły.

## Kod

- Sekcja = `components/nowa/Nazwa.jsx` + `components/nowa/nazwa.css` w `@layer sekcje { … }`, klasy z krótkim przedrostkiem sekcji. Bez `!important`, bez stylów w JSX (poza zmiennymi CSS z danych).
- Domyślnie komponent serwerowy. `'use client'` tylko w małym pliku, który naprawdę tego potrzebuje.
- Teksty: dokładnie te same słowa co w starych komponentach (frazy). Trafiają do `lib/nowa/*.js` albo zostają w `messages/*.json`. H1, H2, H3 i zdania bez zmian.
- Kotwice (`#kontakt`, `#cennik`, `#portfolio`, `#uslugi`, `#wyniki`, `#darmowe-narzedzia`, `#panel-klienta`, `#blog`), atrybuty `data-cta`, `data-plan` i zdarzenia Analytics bez zmian.
- Bez długich myślników.

## Podstrony w starym układzie

- Nagłówek, stopka, kontakt, pytania i cennik to te same komponenty co na nowej stronie, owinięte w `<Strefa>` (`components/Header.jsx`, `Footer.jsx`, `Contact.jsx`, `Pricing.jsx`, `service/AppleFaq.jsx`). Style dostają z `app/nowa-most.css`. Ten plik jest generowany: po każdej zmianie `nowa.css`, `naglowek.css`, `stopka.css`, `kontakt.css`, `pytania.css` albo `cennik.css` uruchom `node scripts/nowa-most.mjs`.
- Treść podstron dopasowuje `app/most-tresc.css`: pismo, duże napisy 700, przyciski, hero, czarne pola.
- Na czarnym polu główny przycisk jest biały. Nowe czarne pole trzeba dopisać do listy w `most-tresc.css`.
- Hero stron usługowych rysuje `components/TloGory.jsx` (krzywa i karta połączenia; nazwa pliku jest historyczna).
- Rysunki zamiast zdjęć stockowych: `components/Figura.jsx`. Scenariusze używają ich jako plików z opisem `alt`: po zmianie rysunku uruchom `node scripts/figury-svg.mjs`.
- Odnośniki w nowych częściach bierz z `components/nowa/Lacze.jsx`. W nowym układzie nie pobierają podstron z wyprzedzeniem.

## Odstępy (runda 11)
Zasada: **przerwa między grupami jest co najmniej 2 razy większa niż przerwa w środku grupy**. Etykieta, H2 i wprowadzenie to jedna grupa.

| Miara | Zmienna | 1440 px | telefon |
|---|---|---|---|
| Zapas w polu koloru i przerwa między sekcjami na tym samym tle (łącznie, nie podwójnie) | `--o-pole` | 128 | 72 |
| Nagłówek sekcji i jej treść | `--o-glowa` | 64 | 36 |
| Między grupami w jednej sekcji | `--o-grupa` | 48 | 28 |
| Etykieta i H2 | `--o-etykieta` | 14 | 14 |
| H2 i wprowadzenie | `--o-wstep` | 24 | 24 |
| Margines strony, jedna lewa krawędź | `--margines` | 72 | 20 |

- Zmienne i wspólne reguły: `app/odstepy.css`. Poprawki grup podstron: `app/r11/<grupa>.css` (uslugi, um, sprzedaz, ai, narzedzia, tresc). Nowe reguły dopisuj do arkusza grupy, nie do starych plików.
- Tekst ciągły: H2 88 px nad i 24 pod, H3 52 nad i 14 pod, interlinia 1,65, wiersz najwyżej 75 znaków. Akapity mają `text-wrap: pretty`, nagłówki `balance`.
- Nie stawiaj dwóch pomarańczowych pól obok siebie. Pod formularzem kontaktowym zawsze stoi inne pole.

## Szlif: zasady A-L (runda 14)

Krótka wersja wytycznych, według których sprawdzamy każdą stronę. Test w nawiasie, narzędzia w `~/Projekty/ai-seo-prace/runda-14/`.

- **A. Hierarchia.** Na ekranie jest jeden główny element i jeden główny przycisk. Zmruż oczy: widać, co przeczytać najpierw.
- **B. Pismo.** Tylko rozmiary ze zmiennych. W ostatnim wierszu nagłówka stoją co najmniej dwa słowa, słowo z łącznikiem się nie dzieli. Pilnuje tego `components/Typografia.jsx`: skleja, mierzy, a gdy para się nie mieści, bierze najwyżej jeden stopień niżej. Sklejanie nie może poszerzyć kolumny (`obciete.mjs`).
- **B. Długie tytuły.** `klasaH1` i `klasaH2` z `lib/klasaH1.js`: H1 powyżej 75 znaków ma 48 px, na telefonie powyżej 45 znaków 30 px. Do 359 px szerokości H1 podstrony ma 30 px.
- **C. Odstępy.** Sekcja z własnym kolorem ma pełny odstęp z góry i z dołu, także zaraz po białej. Karta nie dotyka następnej sekcji (`styk.mjs`). Tekst zaczyna się na marginesie strony, nigdy bliżej krawędzi.
- **D. Kolor.** Tylko barwy z tabeli wyżej. Pozycja niewybrana jest czarna, a wybór pokazuje kreska albo pole. Szary oznacza tekst drugiego planu, nie „wyłączone”. Kontrast od 4,5, duże pismo od 3 (`kontrast-piksele.mjs`).
- **E. Przedmioty.** Zaokrąglenie 28 px albo pigułka. Wyjątki: 12 px mały element wewnątrz, 6 px znacznik, 44-48 px ramka telefonu. Jeden cień `2px 4px 12px rgba(17,17,17,.08)`, nad treścią `2px 4px 16px .16`. Bez szkła, bez ramek 1 px. Pojemnik bez tła i z `overflow` nie ma zaokrąglenia, bo róg ścina litery (`rogi.mjs`).
- **E. Strzałka** to zawsze `Ikona nazwa="strzalka"`, nie znak „→”.
- **F. Przyciski.** Każdy przycisk do wyceny nazywa się „Wyceń projekt” / „Get Proposal” / „Angebot anfragen”, a szczegół stoi w drugiej linii (`zPodpisem`). Zostają: „Wybierz pakiet”, wysłanie formularza, zamówienie audytu z ceną. Pole dotyku ma co najmniej 44 px.
- **F. Odnośnik w zdaniu** to pogrubienie z pomarańczowym podkreśleniem 2 px. Bez tła i bez pigułki.
- **G. Ruch.** 160, 280 albo 700 ms. Ruchomy element nie może być układem odniesienia dla napisu, który stoi obok (`transform` na rysunku, nie na wierszu). Lista, która powstaje w przeglądarce, ma od początku zarezerwowane miejsce (`cls.mjs`).
- **H. Dane.** Słupek ma kwotę, liczba ma jednostkę, wykres ma źródło i datę. Cyfry w tabelach mają stałą szerokość.
- **H. Tabele.** Długie słowa (od 14 liter) mogą się dzielić, więc ostatnia kolumna mieści się w ramce.
- **I. Telefon.** Przy dolnej krawędzi stoi jeden pasek naraz. Rząd przewijany w bok dochodzi do krawędzi ekranu.
- **J. Formularze.** Błąd stoi przy polu, przycisk od razu pokazuje wysyłanie, kilka kliknięć daje jedno zgłoszenie, potwierdzenie pojawia się w miejscu formularza (`reka.mjs`, odpowiedź serwera podstawiona).
- **K. Zaufanie.** Klauzula o danych stoi nad przyciskiem wysłania.
- **L. Spójność.** Ten sam komponent wygląda tak samo w PL, EN i DE. Poprawka idzie do źródła, nie na jedną stronę.

## Szerokie ekrany

Monitor właściciela ma 3440 × 1265 px. Układ sprawdzamy od 320 do 5120 px, także przy niskim oknie.

**Skala i pojemnik (`app/skala.css`).** Wymiary piszemy w `rem`. Powyżej 1920 px rośnie `rem`, więc cały projekt powiększa się naraz. Skala bierze mniejszą z dwóch miar, szerokość i wysokość okna. Pojemnik to `--szer`: 90rem, na monitorach 21:9 98rem. Od 1600 px pojemnik przestaje rosnąć razem z oknem, dlatego 1600 px (100em) jest jedynym progiem reguł „szeroki ekran” w `components/nowa/`.

**Progi w `em`.** Warunki `@media` piszemy w `em` (1000 px = 62.5em), a `@container` w `rem`. Kto ma w przeglądarce większe pismo, dostaje układ jak przy powiększeniu strony, a nie nagłówek wychodzący poza okno. To samo dotyczy `matchMedia` w skryptach. Narzędzie: `~/Projekty/ai-seo-prace/szerokie/progi-na-em.mjs`.

1. **Jeden układ odniesienia.** Krzywa, kropka, karta, liczba i napis jednej sceny liczą położenie od pojemnika: `--zew: max(var(--margines), calc((100vw - var(--szer)) / 2))`. Nie mieszamy `vw` i `%` okna z kolumną treści.
2. **Do krawędzi okna idzie kolor i płaskie przedłużenie kształtu.** Dane, punkty, podpisy, okna, telefony i zrzuty mieszczą się w pojemniku całe i mają wtedy pełne zaokrąglenie. Pasek od lewej krawędzi zostaje, ale kończy się przy swojej treści.
3. **Pary stoją razem:** karta i kropka, liczba i podpis, nazwa i wartość, cena i przycisk. Dziura między nimi nie przekracza jednej trzeciej pojemnika.
4. **Nadmiar miejsca dostaje treść,** nie przerwy. Wiersz tekstu ma do 75 znaków, akapitów nie rozciągamy.
5. **Strony do czytania:** tekst ze spisem treści albo boczną kolumną to jedna wyśrodkowana całość. Tabela ma szerokość ze swojej treści. Rząd kart nie kończy się samotną kartą.
6. **Sekcja nie puchnie w pionie.** Nagłówek, menu, stopka i formularz trzymają te same krawędzie co treść.
7. **Zdjęcia** nie są większe niż plik. Sprawdzamy `sizes`. Zrzuty ze stron z limitem szerokości w kodzie dostają limit w `rem`.
8. **Do 1440 px** reguły szerokiego ekranu niczego nie zmieniają.
9. **Szwy.** Przy powiększonym piśmie krawędź sekcji z `overflow: clip` wypada w połowie piksela i prześwituje pod nią biel. Czarna sekcja pod czarną dostaje 2 px zakładki. Sprawdza to `szwy.mjs`.
10. **Wejście zza krawędzi** liczymy od krawędzi okna (`--do-krawedzi`), nie od marginesu strony, bo na szerokim ekranie przedmiot stoi od niej daleko.
11. Bez `zoom`, `transform: scale`, kolumn na cały monitor i ozdób do zapełnienia pustki.

**Wąskie okna.** 900-1239 px na pierwszym ekranie strony głównej: krzywa zaczyna się za tekstem, karta stoi nad polem, podpowiedź leży na polu obok kropki. Długie niemieckie słowa dzielimy przez `hyphens: auto` z `hyphenate-limit-chars: 14 5 5`.

**Gdzie co leży.** Wspólne sekcje: `components/nowa/*.css`. Podstrony w starym układzie: `app/r16/{uslugi,branze,narzedzia,tresc}.css`, ładowane jako ostatnie. Sprawdzanie: `~/Projekty/ai-seo-prace/szerokie/nakladanie.mjs`.

## Decyzje właściciela z 31.12.2026 (runda 15)

- **Pierwszy ekran.** Pod przyciskiem i dopiskiem o wycenie stoi wiersz „dla kogo i od ilu” (`dlaKogo` w `lib/heroNarzedzia.js`), cena z `lib/narzedziaLiczby.js`. Komputer PL i EN: jeden wiersz. Telefon i cały DE: dwa wiersze, żeby cena nie łamała się w połowie i nie wchodziła na krzywą.
- **„O nas”.** Filip Śliwa = prezes (`REJESTR` w `lib/firma.js`), jego zdjęcie i opis stoją przed zespołem. Zespół to konkretne osoby z `lib/zespol.js`: zdjęcie albo inicjały, nazwisko, rola, jedno zdanie. Na produkcji widać tylko osoby z `zgoda: true`; zgodę czterech osób potwierdził właściciel 31.12.2026; podgląd osoby bez zgody: `NEXT_PUBLIC_PODGLAD_ZESPOLU=1 npm run build` (nigdy na Vercel). Sekcja jest serwerowa, żeby nazwisko bez zgody nie trafiło do plików JS.
- **Booster Pack.** Treść jak pierwotnie. Tabela pod cenami porównuje tylko SEO Standard i SEO Premium. Zakres Booster Pack opisuje jego pole w cenniku, resztę Filip wyjaśnia w rozmowie. Nie dopisywać „do ustalenia w wycenie”.
- **Etykieta nad nagłówkiem** wnosi coś, czego w nagłówku nie ma. Nie powtarza jego słów, także odmienionych („Cennik / Ile kosztuje… cennik”). Kontrola: reguła „N04 etykieta powtarza nagłówek” w audycie. Zostają trzy kafle narzędzi i jedna pigułka, bo to nazwy, nie etykiety.
- **Podpis pod tabelą lub wykresem** podaje źródło i datę, nigdy ścieżkę pliku z kodu.
- **Wykres klienta** ma podpisany najwyższy i ostatni tydzień oraz pierwszą i ostatnią datę. Resztę pokazuje dymek albo suwak.
- **Rysunek „przed i po”** używa słów z jednego przykładu (stolarnia wymyślona, podpis „przykład”), a nie szarych kresek. Słowa w trzech językach: `SLOWA` w `components/service/R12Przedmiot.jsx`. Rysunek jest `aria-hidden`.
- **Okruszki na telefonie** zawsze mieszczą się w jednym wierszu. Gdy raz mieściły się w jednym, a raz w dwóch, cała strona podskakiwała po wczytaniu fontu.
- **Obwódka fokusu** po otwarciu menu telefonu jest tylko dla klawiatury (`data-dotyk` w `Naglowek.jsx`). Safari na iPhonie rysuje ją także po dotknięciu.
