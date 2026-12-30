# Nowa strona AI SEO COMPANY: zasady wyglądu

Stan: 30.12.2026, gałąź `nowa-strona`. Dotyczy stron w `app/(nowa)/`. Pozostałe strony (`app/[locale]/`) mają stary układ (`DESIGN.md`) z nowymi częściami wspólnymi, patrz „Podstrony w starym układzie”. Oba układy to osobne główne layouty Next.js: przejście między nimi wczytuje stronę od nowa.

## Pomysł

**Szukają cię i dzwonią, a krzywa rośnie.** Strona mówi tym samym językiem co baner i kafelki na LinkedIn oraz logo 68S: płaskie pola, jedna rosnąca krzywa z kropką startu, biały pasek od lewej krawędzi, karta „połączenie przychodzące”, wielkie liczby.

Podpis strony to krzywa w hero. Jej kształt to kliknięcia klienta z Google dzień po dniu od pierwszego dnia danych (`lib/nowa/odZera.js`). Kropkę można przesuwać, a na końcu dzwoni nowy klient.

## Pole i przedmiot

- **Pole** to płaski kolor na całą szerokość: `.pole-czarne`, `.pole-pomarancz`, `.pole-brzoskwinia`, `.pole-biale`. Pole nie ma zaokrągleń, ramek ani cienia. Pola stykają się ze sobą bez odstępów.
- **Przedmiot** leży na polu i jest zaokrąglony: karta połączenia, okno panelu, telefon, przycisk, pasek. Promień 28 px, pigułki 999 px.
- Nie ma trzeciej kategorii. Biała karta z cienką ramką i ikoną w kwadraciku to szablon i jest zakazana.

## Kolory

`#111111`, `#E1532C`, `#FBE6DD`, `#FFFFFF` oraz drugi ton tekstu: `#5B5B5B` na jasnym, `#CAC6C3` na czarnym. Na pomarańczu tekst jest czarny (biały ma za mały kontrast). W kodzie używaj zmiennych: `--czarny`, `--pomarancz`, `--brzoskwinia`, `--bialy`, `--drugi`, `--kreska`. `--drugi` i `--kreska` same dopasowują się do pola.

## Pismo

Montserrat, dwie grubości: 700 na nagłówki, liczby i przyciski, 500 na tekst (600 tylko w szarej linii nad nagłówkiem i podpisach). Wielkości: `--t-h1`, `--t-h2`, `--t-h3`, `--t-h4`, `--t-wstep`, `--t-tekst`, `--t-przypis`, `--t-liczba`. Duże napisy mają ciasny rozstrzał (od −0,045 do −0,065 em) i interlinię 1,0-1,05.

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

### Wejścia sekcji (runda 11)
Każdy element sekcji wchodzi raz, a ruch zależy od jego roli. Działa sam na każdej podstronie: `components/Wejscia.jsx` w obu układach, logika w `lib/wejscia.js`, style w `app/wejscia.css`.

| Rola | Co to jest | Ruch | Czas |
|---|---|---|---|
| tytul | H2 | odsłania się od góry, 16 px | 760 ms |
| lead | zdanie pod nagłówkiem | dochodzi 12 px | 620 ms, 100 ms później |
| karta | karty, wiersze, pozycje list, tabele | dochodzą 16 px, jedna po drugiej co 60 ms (najwyżej 5 kroków) | 620 ms |
| obraz | zdjęcie, rysunek, okno panelu | odsłania się od lewej | 900 ms |

- Krzywa `cubic-bezier(0.16, 1, 0.3, 1)`, bez odbijania. Start, gdy element jest 12% nad dolną krawędzią okna. Wcześniejsze wejścia kończyły się na pierwszych 140 px od dołu i nikt ich nie widział.
- Nic nie jest chowane, dopóki użytkownik nie zacznie przewijać. Roboty, wydruk i pierwszy ekran widzą całą treść. Po skoku do sekcji treść jest od razu gotowa.
- Element z własną animacją (krzywa, linie wierszy, słupki) nie dostaje roli. Nie chcesz wejścia w jakimś miejscu: dodaj `data-bez-wejscia`.
- Nie dokładaj ogólnych wejść przez `animation-timeline: view()`. Tam zostają tylko ruchy treści: linie, słupki, krzywe, kolumny tabel.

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
