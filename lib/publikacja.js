// Bramka publikacji nowych stron (PLAN-v2 8.1, 8.2; fundament wdrożenia 5.11.2026).
// JEDNO źródło prawdy: czy strona z planu jest już publiczna. Czysty ESM bez aliasu @/
// - działa w komponentach serwerowych i klienckich, w sitemapie (lib/sitemapEntries.js)
// i w skryptach node. Jedyny import (12.11.2026, S1-poprawki Z-00): lib/narzedziaLiczby.js,
// też czysty ESM bez importów (liczby reguł i podstron audytu w meta), z rozszerzeniem .js dla node.
//
// Kto z tego korzysta:
// - strony: wymagajStronyPl() i metadataStronyPl() z lib/stronaPl.js (notFound() = 404 dla
//   nieopublikowanej), parametryPl() dla tras [slug] (generateStaticParams);
// - sitemapa: lib/sitemapEntries.js dopisuje opublikowaneSciezki() i pomija nieopublikowane;
// - linki: hrefJesliOpublikowana() - reguła 6.0 planu: link do celu, który nie zwraca 200,
//   renderujemy jako zwykły tekst bez <a> (w kartach także bez strzałki);
// - nawigacja, ItemList hubów, llms.txt: opublikowaneSciezki(prefiks) + wpisPublikacji().
//
// Istniejących stron NIE wpisujemy: ścieżka spoza rejestru jest opublikowana z definicji.
//
// 6.11.2026 (wieczor): na zgode Filipa „wypchnij wszystkie podstrony na produkcje” opublikowane
// P3, A2, A5, L1, hub /narzedzia, N1 i P6. Za bramka zostaja: S1 /narzedzia/raport-seo (formularz
// wysyla na panel /api/wzor-raportu, ktory zwraca 404) i B1 /blog/bing-webmaster-tools-indexnow-chatgpt
// (tresc mowi, ze dodalismy strone do Bing Webmaster Tools - to wciaz zadanie T0.4b).
// 11.11.2026: S1 /narzedzia/raport-seo opublikowana (formularz wysyla na panel /api/szablony).
// 18.11.2026: B1 /blog/bing-webmaster-tools-indexnow-chatgpt opublikowana (domena potwierdzona w BWT).
//
// PUBLIKACJA KOLEJNEJ PARTII (poza kodem tego pliku): bramka 8.2 i zgoda Filipa na push,
// potem opublikowana: true tutaj, LASTMOD nowych URL-i = dzień wdrożenia (lib/lastmod.js),
// IndexNow, URL Inspection, zgłoszenie segmentu sitemapy w GSC i BWT. Sitemapa, nawigacja,
// karty hubów i linki przełączają się same po zmianie flagi.
//
// Pola wpisu:
//   partia      - numer partii z PLAN-v2 8.1 (1-5)
//   tydzien     - tydzień wydania z PLAN-v2 8.1 ('W3', 'W5'...)
//   opublikowana- true = strona publiczna (200, sitemapa, linki)
//   zbudowana   - domyślnie true; false = adres zarezerwowany, strony nie ma w kodzie.
//                 Taki adres nigdy nie jest linkowany ani zwracany, także w podglądzie.
//   segment     - segment sitemapy (musi się zgadzać z segmentOf w lib/sitemapEntries.js)
//   tytul, opis - title i meta z PLAN-v2 rozdz. 6 (llms.txt, nawigacja, karty hubów)
//   warunek     - dodatkowy warunek publikacji poza bramką 8.2 (opcjonalnie)

import { AUDYT } from './narzedziaLiczby.js';

// Podgląd stron nieopublikowanych: TYLKO lokalny build Integracji/Poprawek
// (NEXT_PUBLIC_PODGLAD_PARTII=1 npm run build). Nigdy w Vercel. Prefiks NEXT_PUBLIC_, żeby
// serwer i klient widziały tę samą wartość (inaczej błąd hydracji w linkach warunkowych).
export const PODGLAD_PARTII = process.env.NEXT_PUBLIC_PODGLAD_PARTII === '1';

// T0.2: sprawdzarka widoczności w AI (/sprawdz-widocznosc-w-ai) działa dopiero po naprawie kluczy
// DataForSEO w panelu (5.11.2026 POST panel /api/ai-check = 503). Jedna flaga dla całego serwisu
// (Integracja 5.11.2026; wcześniej 4 lokalne kopie): lib/narzedzia.js, lib/pytaniaAi.js
// i lib/blogCta.js ją reeksportują, components/GeoPageClient.jsx importuje. Przełączyć na true,
// gdy curl POST /api/ai-check z pustym body zwraca 400 (nie 503) ORAZ na sprawdzarce stoi sekcja
// A3c „Jak mierzyć widoczność w AI: 5 metryk” z id="ac-metryki" (link z A5 prowadzi do niej).
// Ta flaga nie zależy od PODGLAD_PARTII: podgląd nie naprawia API.
// 11.11.2026: panel z /api/narzedzia/widocznosc-ai wdrożony i sprawdzony na produkcji (5 silników).
export const SPRAWDZARKA_DZIALA = true;

export const PUBLIKACJA = {
  // --- Partia 1 (W3) ---------------------------------------------------------------------
  '/porownania': {
    partia: 1, tydzien: 'W3', opublikowana: true, segment: 'porownania',
    tytul: 'Porównania przed wyborem agencji SEO i modelu współpracy',
    // Recenzja 6.11.2026: bez „SEO czy Google Ads”, dopóki P3 nie jest opublikowane (po D9 dopisać
    // „, SEO czy Google Ads” po „SEO czy GEO”, tak jak getter HUB.description w lib/porownania.js).
    // 6.11.2026: P3 opublikowane razem z partiami 2-4 (zgoda Filipa „wypchnij wszystkie podstrony”).
    opis: 'Za efekt czy abonament, SEO czy GEO, SEO czy Google Ads: porównania z danymi, źródłami i datą aktualizacji. Bez ocen na oko.',
  },
  '/porownania/seo-vs-geo': {
    partia: 1, tydzien: 'W3', opublikowana: true, segment: 'porownania',
    tytul: 'SEO vs GEO: czym się różnią i od czego zacząć w 2026',
    opis: 'GEO to optymalizacja pod odpowiedzi ChatGPT, Gemini i przeglądu AI w Google. Porównanie z SEO w 8 kryteriach i nasz pomiar źródeł AI.',
  },
  '/porownania/pozycjonowanie-za-efekt-czy-abonament': {
    partia: 1, tydzien: 'W3', opublikowana: true, segment: 'porownania',
    tytul: 'Pozycjonowanie za efekt czy abonament? Porównanie 2026',
    opis: 'Za efekt czy abonament? Porównanie w 10 kryteriach, modele rozliczeń 17 agencji, koszt przy 20 frazach i zapisy umowy do sprawdzenia.',
  },
  // Wyjątek partii 1: bez D9 i eksportu z konta Ads hub startuje z 2 kartami
  // albo z robots index:false/follow:true do trzeciej karty (CB-09 wariant B) - decyzja przy wydaniu.
  '/porownania/seo-czy-google-ads': {
    partia: 1, tydzien: 'W3', opublikowana: true, segment: 'porownania',
    warunek: 'D9 + eksport udziału w wyświetleniach z konta Ads 230-348-6643 (Filip)',
    tytul: 'SEO czy Google Ads? Koszty, czas efektu i kiedy łączyć',
    opis: 'Pozycjonowanie czy Google Ads: koszt kliknięcia z naszej kampanii (7,92 zł), czas do efektu i co zostaje po wyłączeniu budżetu. Kiedy łączyć.',
  },

  // --- Partia 2 (W5) ---------------------------------------------------------------------
  '/pozycjonowanie-w-ai/chatgpt': {
    partia: 2, tydzien: 'W5', opublikowana: true, segment: 'ai-pl',
    tytul: 'Pozycjonowanie w ChatGPT: skąd bierze firmy, które poleca',
    opis: 'W naszym teście 59 z 62 linków w poleceniach ChatGPT prowadziło do Map Google. Skąd model bierze firmy i 7 kroków, żeby wymieniał Twoją.',
  },
  '/pozycjonowanie-w-ai/audyt-widocznosci': {
    partia: 2, tydzien: 'W5', opublikowana: true, segment: 'ai-pl',
    tytul: 'Audyt widoczności w AI: co dostajesz za 990 zł netto',
    opis: 'Audyt widoczności w AI: 30 pytań Twoich klientów w ChatGPT, Perplexity, Gemini i przeglądzie AI Google, źródła cytowań i plan na 90 dni.',
  },
  '/copywriting-seo': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'strony-pl',
    tytul: 'Copywriting SEO: teksty w pakiecie SEO od 1 900 zł netto',
    opis: 'Copywriting SEO w pakiecie pozycjonowania: 2 lub 4 treści miesięcznie z briefem, weryfikacją faktów i raportem w panelu. Cennik i darmowe szablony.',
  },
  '/link-building': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'strony-pl',
    tytul: 'Link building: pozyskiwanie linków w pakietach SEO',
    opis: 'Link building w pakietach SEO: audyt, zasób wart linkowania, outreach do redakcji i raport. 2 linki miesięcznie w Standard, 4 w Premium.',
  },
  '/pozycjonowanie-wizytowki-google': {
    partia: 2, tydzien: 'W5', opublikowana: true, segment: 'strony-pl',
    tytul: 'Pozycjonowanie wizytówki Google: cena i pomiar z 49 punktów',
    opis: 'Pozycjonowanie wizytówki Google: kategorie, opinie, posty i pomiar pozycji z 49 punktów w Mapach. Jawna cena i umowa miesięczna.',
  },

  // --- Partia 3 (W9) ---------------------------------------------------------------------
  // Przy publikacji partii 3 dodatkowo: 308 /szablony -> /narzedzia#szablony i
  // /szablony/:slug -> /narzedzia/:slug w next.config.mjs oraz wpis B1 w lib/blogPosts.js.
  '/narzedzia': {
    partia: 3, tydzien: 'W9', opublikowana: true, segment: 'narzedzia-szablony',
    // S1-poprawki Z-H1, Z-H2 (12.11.2026): audyt SEO w title i meta; „raport SEO” ma własną stronę
    // z frazą w title (/narzedzia/raport-seo). Autorytet domeny dopisać w dniu jego publikacji (Z-D1).
    tytul: 'Darmowe narzędzia SEO i AI: audyt SEO, widoczność w AI',
    opis: 'Darmowe narzędzia SEO i AI bez rejestracji: audyt SEO z oceną 1-100, widoczność w AI, kalkulator strat, makieta strony, generator llms.txt i szablony.',
  },
  '/narzedzia/generator-llms-txt': {
    partia: 3, tydzien: 'W9', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: 'Generator llms.txt za darmo i test dostępu botów AI',
    // Z-L2 (12.11.2026): wyróżniki (cały plik, opis każdego linku, 7 botów AI i Bingbot, bez e-maila); nazwy botów są w treści strony.
    opis: 'Wygeneruj llms.txt z mapy strony: cały plik z sekcjami i opisem każdego linku. Sprawdź dostęp 9 botów AI i Bingbot. Za darmo, bez rejestracji i e-maila.',
  },
  // 9.11.2026: darmowe aplikacje z bramką e-mail. Warunek publikacji: wdrożony panel z trasami
  // /api/narzedzia/* (migracja 0011) i klucze: PAGESPEED_API_KEY (audyt),
  // ANTHROPIC_API_KEY z saldem (makieta), DataForSEO z saldem; zgoda Filipa na wdrożenie.
  '/narzedzia/audyt-seo': {
    partia: 6, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: 'Darmowy audyt SEO strony: ocena 1-100 i lista błędów',
    // Z-A1 (12.11.2026): liczby ze stałej AUDYT (lib/narzedziaLiczby.js), nie na sztywno.
    opis: `Sprawdź za darmo do ${AUDYT.stron} podstron w ${AUDYT.regul} regułach: technika, treść, szybkość w PageSpeed i dostęp botów AI. Ocena SEO 1-100 i lista błędów, bez rejestracji.`,
    warunek: 'panel /api/narzedzia/audyt-seo + PAGESPEED_API_KEY',
  },
  '/narzedzia/autorytet-domeny': {
    partia: 6, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony', // opublikować po wysyłce shardów CC do Blob i wdrożeniu panelu
    // 12.11.2026 (decyzja właściciela): bez Ahrefs i bez klucza. Nasz wynik 0-100 z grafu linków Common Crawl,
    // panel czyta własne shardy z Blob. Publikacja = wdrożenie panelu z nową trasą i wysłane shardy (dane/RAPORT.md §8).
    tytul: 'Sprawdź autorytet domeny za darmo: wynik 0-100',
    opis: 'Sprawdź autorytet domeny za darmo: wynik 0-100 z grafu linków Common Crawl, miejsce wśród domen .pl i porównanie z 3 konkurentami, bez e-maila.',
    warunek: 'panel /api/narzedzia/autorytet na shardach Common Crawl w Blob (bez klucza zewnętrznego)',
  },
  '/narzedzia/kalkulator-strat-seo': {
    partia: 6, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    // 12.11.2026: „Kalkulator SEO” (intencja z SERP, zmiany.md Z-K7); wszystkie dotychczasowe słowa zostają.
    tytul: 'Kalkulator SEO: ile tracisz bez SEO i widoczności w AI',
    opis: 'Policz, ile zysku miesięcznie trafia do konkurencji bez TOP 3 Google i odpowiedzi ChatGPT. Twoje dane, jawne założenia i wynik od razu w widełkach.',
    warunek: 'panel /api/narzedzia/odblokuj (raport e-mailem)',
  },
  '/narzedzia/makieta-redesignu': {
    partia: 6, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    // Z-M1 (12.11.2026): obecna fraza na początku title, w meta „bez konta i karty” (wyróżnik, A4 §6).
    tytul: 'Makieta nowej strony z AI za darmo: redesign w 1-3 minuty',
    opis: 'Wpisz adres strony i zobacz w 1-3 minuty propozycję nowej strony głównej na komputer i telefon, zbudowaną z treści Twojej firmy. Bez konta i karty.',
    warunek: 'panel /api/narzedzia/makieta + ANTHROPIC_API_KEY z saldem',
  },
  '/narzedzia/raport-seo': {
    partia: 3, tydzien: 'W9', opublikowana: true, segment: 'narzedzia-szablony',
    warunek: 'endpoint /api/szablony w panelu i PDF wzor-raportu-seo (11.11.2026)',
    tytul: 'Raport SEO: co powinien zawierać? Wzór miesięczny w PDF',
    opis: 'Co powinien zawierać miesięczny raport SEO od agencji: 5 sekcji, metryki z GSC, GA4, Map i AI, czerwone flagi i wzór do pobrania w PDF.',
  },
  // 18.11.2026: opublikowany po potwierdzeniu, że ai-seo-company.pl jest w Bing Webmaster Tools
  // (T0.4b). Warunek „pomiar indeksacji W1-W8” zdjęty: tekst nie podaje czasu indeksacji
  // (FAQ mówi wprost, że go nie mierzyliśmy), a własne liczby z BWT to tylko 3 kliknięcia i 35
  // wyświetleń na 18.11.2026.
  '/blog/bing-webmaster-tools-indexnow-chatgpt': {
    partia: 3, tydzien: 'W9', opublikowana: true, segment: 'blog-pl',
    warunek: 'opublikowany 18.11.2026 po weryfikacji domeny w BWT (T0.4b)',
    tytul: 'Bing Webmaster Tools i IndexNow: konfiguracja krok po kroku',
    opis: 'Jak dodać stronę do Bing Webmaster Tools, wdrożyć IndexNow i sprawdzić indeksację w Bing. Co o roli Binga w ChatGPT piszą Microsoft i OpenAI.',
  },

  // --- Partia 4 (W12) --------------------------------------------------------------------
  '/porownania/jak-wybrac-agencje-seo': {
    partia: 4, tydzien: 'W12', opublikowana: true, segment: 'porownania',
    tytul: 'Jak wybrać agencję SEO? 12 pytań przed podpisaniem umowy',
    opis: 'Jak wybrać agencję SEO: 12 pytań o raporty, konta Google, umowę i pomiar w AI. Dobre odpowiedzi i czerwone flagi, bez rankingu na oko.',
  },

  // --- Zarezerwowane, NIEZBUDOWANE (zbudowana: false) -------------------------------------
  // Adresy z planu bez strony w kodzie. Nigdy nie są linkowane ani w sitemapie, także
  // w podglądzie. Zbudowanie strony = usunąć zbudowana: false (i dalej bramka jak wyżej).
  '/pozycjonowanie-w-ai/cennik': {
    partia: 2, tydzien: 'W5', opublikowana: true, segment: 'ai-pl',
    warunek: 'A6: 3 modele rozliczeń GEO, realne koszty API i jawne stawki (22.11.2026)',
    tytul: 'Cennik pozycjonowania w AI (GEO): koszty i modele 2026',
    opis: 'Ile kosztuje pozycjonowanie w AI (GEO)? 3 modele rozliczeń, realne składowe kosztów oraz nasze stawki: audyt 990 zł netto, pakiety od 1 900 zł.',
  },
  '/raporty-ai': {
    partia: 4, tydzien: 'W12', opublikowana: true, segment: 'strony-pl',
    warunek: 'PR-A: opublikowano hub otwartych zbiorów danych CC BY 4.0 bez nazw konkurencyjnych agencji (art. 16 u.z.n.k., 24.11.2026)',
    tytul: 'Raporty AI SEO COMPANY: dane o widoczności firm w AI',
    opis: 'Otwarte raporty i zbiory danych AI SEO COMPANY: indeks źródeł poleceń AI, benchmark 49 błędów SEO oraz wyniki Google Search Console (CC BY 4.0).',
  },
  '/raporty-ai/indeks-polecen-ai': {
    partia: 4, tydzien: 'W12', opublikowana: true, segment: 'strony-pl',
    warunek: 'PR-A: empiryczna analiza źródeł cytowań (141 AIO + 62 linki ChatGPT) według kategorii źródeł bez nazw konkurentów (24.11.2026)',
    tytul: 'Indeks poleceń AI: z jakich źródeł korzystają modele',
    opis: 'Z jakich źródeł ChatGPT, Perplexity i Google AI Overviews wybierają polecane firmy? Analiza 141 cytowań AIO i 62 linków lokalnych z plikiem CSV.',
  },
  '/porownania/agencja-seo-czy-freelancer': {
    partia: 5, tydzien: 'W15', opublikowana: true, segment: 'porownania',
    warunek: 'P4: indeksacja partii 4 ≥ 80% (pominięta na polecenie właściciela 18.11.2026: wdrożyć wszystkie poprawki z listy airSlate)',
    tytul: 'Freelancer SEO czy agencja: koszty, ryzyka i umowa',
    opis: 'Freelancer SEO czy agencja SEO: koszt miesięczny, godziny pracy, zastępstwo, konta Google i umowa. Tabela ze źródłami.',
  },
  '/porownania/ranking-agencji-seo': {
    partia: 5, tydzien: 'W15', opublikowana: false, zbudowana: false, segment: 'porownania',
    warunek: 'P5: D3 (ranking z nazwami) i prawnik; partia 4 albo 5',
    tytul: null,
    opis: null,
  },
  // 11.11.2026: szablony do pobrania (lib/szablony), PDF przez panel /api/szablony.
  '/narzedzia/checklista-seo': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: "Checklista SEO: 50 punktów kontrolnych + szablon PDF",
    opis: "Checklista SEO w 50 punktach: technika, on-page, SEO lokalne, gotowość na AI i pomiar. Z priorytetami, przykładem wypełnienia i darmowym PDF.",
  },
  '/narzedzia/content-plan': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: "Content plan: szablon PDF i harmonogram publikacji SEO",
    opis: "Content plan dla bloga i strony firmy: szablon PDF z kalendarzem publikacji na 3 miesiące, backlogiem tematów i pomiarem w Search Console.",
  },
  '/narzedzia/szablon-analizy-konkurencji-seo': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: "Szablon analizy konkurencji SEO: wzór do pobrania (PDF)",
    opis: "Szablon analizy konkurencji SEO dla 5 konkurentów: Google, Mapy, odpowiedzi AI, treści, technika, linki i oferta. Skala ocen 0-2, przykład i wzór PDF.",
  },
  '/narzedzia/szablon-strategii-seo': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: "Strategia SEO: szablon strategii SEO na 12 miesięcy (PDF)",
    opis: "Strategia SEO w jednym dokumencie: cele, frazy i podstrony, plan treści na kwartały, technika, linki, AI i budżet. Darmowy szablon PDF do wypełnienia.",
  },
  '/narzedzia/brief-strony-internetowej': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: "Brief strony internetowej: wzór z częścią SEO do pobrania",
    opis: "Brief strony internetowej w PDF: 12 części z pytaniami, mapa strony, część SEO i przekierowania. Zobacz, jak go wypełnić, żeby szybciej dostać wycenę.",
  },
  '/narzedzia/checklista-migracji-strony': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: "Migracja strony: checklista SEO i mapa przekierowań (PDF)",
    opis: "Migracja strony krok po kroku: checklista przed, w dniu i po wdrożeniu, zmiana domeny i hostingu, wzór mapy przekierowań 301 i darmowy szablon PDF.",
  },
  // 12.11.2026: 8 nowych szablonów (title i description = pole seo.pl w lib/szablony/<slug>.js;
  // przy zmianie poprawić oba miejsca). Formularz działa po wdrożeniu panelu z tymi id (lib/szablony.ts).
  '/narzedzia/dobor-slow-kluczowych': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: "Jak dobrać słowa kluczowe: darmowy szablon mapy fraz (PDF)",
    opis: "Jak dobrać słowa kluczowe krok po kroku: źródła fraz, intencja, klastry po wynikach Google, mapa podstron i kanibalizacja. Darmowy szablon PDF.",
  },
  '/narzedzia/brief-dla-copywritera': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: "Brief dla copywritera: szablon briefu SEO do pobrania (PDF)",
    opis: "Brief dla copywritera w 10 częściach: cel, fraza i intencja, analiza TOP 5, konspekt, linki, ton i checklista odbioru tekstu. Przykład i darmowy PDF.",
  },
  '/narzedzia/szablon-audytu-tresci': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: "Audyt treści: szablon PDF i content pruning krok po kroku",
    opis: "Audyt treści strony w 7 krokach: lista adresów, dane z Search Console i GA4, ocena jakości i decyzja dla każdej podstrony. Darmowy szablon PDF.",
  },
  '/narzedzia/linkowanie-wewnetrzne': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: "Linkowanie wewnętrzne: plan i audyt linków (szablon PDF)",
    opis: "Linkowanie wewnętrzne krok po kroku: mapa klastrów, plan linków z tekstami kotwic, słownik anchorów i audyt stron osieroconych. Darmowy szablon PDF.",
  },
  '/narzedzia/checklista-e-e-a-t': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: "E-E-A-T: checklista 36 punktów i szablon PDF do pobrania",
    opis: "E-E-A-T w praktyce: checklista 36 punktów o zaufaniu, autorach, treści, reputacji i YMYL. Ze sposobem sprawdzenia, przykładem i darmowym PDF.",
  },
  '/narzedzia/dane-strukturalne-json-ld': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: "Dane strukturalne: wzory JSON-LD schema.org do skopiowania",
    opis: "Dane strukturalne JSON-LD dla firmy: 7 wzorów schema.org (Organization, LocalBusiness, Article, Product i inne), zasady Google na 2026 i PDF.",
  },
  '/narzedzia/checklista-wizytowki-google': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: "Jak założyć wizytówkę Google: checklista krok po kroku (PDF)",
    opis: "Jak założyć wizytówkę Google i przejść weryfikację: checklista 40 punktów, karta danych NAP, przykład wypełnienia i darmowy szablon PDF do druku.",
  },
  '/narzedzia/zapytanie-ofertowe-seo': {
    partia: 7, tydzien: 'W11', opublikowana: true, segment: 'narzedzia-szablony',
    warunek: 'panel: id zapytanie-ofertowe-seo w lib/szablony.ts + 2 PDF w public/pliki (11.11.2026)',
    tytul: "Zapytanie ofertowe na SEO: wzór do wysłania agencjom (PDF)",
    opis: "Zapytanie ofertowe na pozycjonowanie: co wpisać, jak je napisać krok po kroku i jak porównać oferty agencji SEO. Przykład i darmowy wzór w PDF.",
  },
  '/narzedzia/umowa-na-pozycjonowanie': {
    partia: 5, tydzien: 'W15', opublikowana: true, segment: 'narzedzia-szablony',
    warunek: 'S2: wzór edukacyjny i checklista 12 klauzul z zastrzeżeniem informacyjnym (22.11.2026)',
    tytul: 'Umowa na pozycjonowanie: wzór i checklista 12 zapisów',
    opis: 'Umowa na pozycjonowanie: wzór PDF i checklista 12 zapisów. Sprawdź 1-mies. wypowiedzenie, własność kont Google, prawa do treści i trwałość linków.',
  },
  '/blog/przeglad-od-ai-jak-trafic-do-zrodel': {
    partia: 5, tydzien: 'W15', opublikowana: false, zbudowana: false, segment: 'blog-pl',
    warunek: 'B2: test lokalizacji i replikacja PR-B (W6)',
    tytul: 'Przegląd od AI w Google: co to jest i jak trafić do źródeł',
    opis: 'Jak działa przegląd od AI (AI Overviews) w Google, skąd bierze źródła i jak do nich trafić. Nasz pomiar 95 fraz: źródła a TOP 10 wyników.',
  },
  '/pozycjonowanie-sklepu-internetowego': {
    partia: 5, tydzien: 'W15', opublikowana: false, zbudowana: false, segment: 'strony-pl',
    // 18.11.2026: strona zbudowana i WYCOFANA tego samego dnia decyzją właściciela (brak klientów
    // e-commerce, więc brak realizacji do pokazania). Wraca dopiero z pierwszą realizacją sklepu.
    warunek: 'K1: D2 (e-commerce) + pierwsza realizacja sklepu; wycofana 18.11.2026',
    tytul: 'Pozycjonowanie sklepu internetowego: zakres, cena i pomiar',
    opis: 'Pozycjonowanie sklepu na Shoperze, PrestaShop i WooCommerce: kategorie, filtry, karty produktów i dane strukturalne. Umowa miesięczna.',
  },
  '/pozycjonowanie-stron-mazowsze': {
    partia: 5, tydzien: 'W15', opublikowana: true, segment: 'strony-pl',
    warunek: 'M1: regionalna strona B2B/lokalna dla Mazowsza (22.11.2026)',
    tytul: 'Pozycjonowanie stron Mazowsze: SEO dla firm z regionu',
    opis: 'Pozycjonowanie stron i Map Google dla firm z Mazowsza: Radom, Płock, Siedlce, Pruszków, Piaseczno i korytarze A2/S7/S8. Pakiety od 1 900 zł netto.',
  },
  '/blog/reklamy-w-chatgpt': {
    partia: 5, tydzien: 'W15', opublikowana: true, segment: 'blog-pl',
    warunek: 'opublikowany 22.11.2026: oficjalne zasady OpenAI dot. reklam vs organiczne GEO',
    tytul: 'Reklamy w ChatGPT (ChatGPT Ads): co wiemy i dla kogo są',
    opis: 'Reklamy w ChatGPT: co OpenAI ogłosiło o formatach, oznaczeniu i kierowaniu, czym różnią się od pozycjonowania w AI i kiedy je testować.',
  },
  // --- Nowe porównania „VS” na własnych danych empirycznych (19.11.2026) -------------------
  '/porownania/ahrefs-dr-vs-moz-da-vs-common-crawl': {
    partia: 8, tydzien: 'W16', opublikowana: true, segment: 'porownania',
    tytul: 'Ahrefs DR vs Moz DA vs Common Crawl: porównanie metryk',
    opis: 'Ahrefs DR, Moz DA i wynik 0-100 z grafu Common Crawl: dane, wzór, korelacja na 441 domenach i koszty. Tabela z datą aktualizacji.',
  },
  '/porownania/llms-txt-vs-robots-txt-vs-sitemap-xml': {
    partia: 8, tydzien: 'W16', opublikowana: true, segment: 'porownania',
    tytul: 'llms.txt vs robots.txt vs sitemap.xml: różnice i role',
    opis: 'Czym różnią się llms.txt, robots.txt i sitemap.xml: co blokuje boty AI, co pomaga w indeksacji Google i co pokazał nasz test 17 botów.',
  },
  '/porownania/seo-w-firmie-czy-agencja-seo': {
    partia: 8, tydzien: 'W16', opublikowana: true, segment: 'porownania',
    tytul: 'Specjalista SEO na etacie czy agencja SEO? Koszty 2026',
    opis: 'In-house SEO czy agencja SEO: pełny koszt etatu z ZUS i narzędziami a abonament 1 900-2 500 zł netto, zastępstwo, kompetencje i konta.',
  },
  // --- Faza 2 airSlate: porównania technologiczne pod Booster Pack + strona danych własnych (21.11.2026) ---
  '/porownania/nextjs-vs-wordpress-seo': {
    partia: 9, tydzien: 'W17', opublikowana: true, segment: 'porownania',
    tytul: 'Next.js vs WordPress pod SEO i AI: porównanie 2026',
    opis: 'Next.js czy WordPress pod SEO w 2026? Porównanie w 9 kryteriach: Core Web Vitals, bezpieczeństwo wtyczek, JSON-LD, boty AI i koszt w 24 mies.',
  },
  '/porownania/webflow-vs-wordpress-seo': {
    partia: 9, tydzien: 'W17', opublikowana: true, segment: 'porownania',
    tytul: 'Webflow vs WordPress pod SEO: koszty, limity i szybkość',
    opis: 'Webflow czy WordPress pod pozycjonowanie? Porównanie URL, kolekcji CMS, wielojęzyczności hreflang, szybkości CDN i pełnego kosztu w 24 mies.',
  },
  '/porownania/strona-kodowana-czy-kreator-seo': {
    partia: 9, tydzien: 'W17', opublikowana: true, segment: 'porownania',
    tytul: 'Strona kodowana czy kreator WWW? Porównanie pod SEO',
    opis: 'Własna strona kodowana (Next.js) czy kreator SaaS (Wix, Squarespace) pod SEO? Własność kodu, INP na telefonie, boty AI i koszty w 24 mies.',
  },
  '/raport-bledow-seo-w-polsce': {
    partia: 9, tydzien: 'W17', opublikowana: true, segment: 'strony-pl',
    warunek: 'N >= 100 unikalnych domen w tabeli audit_domain_stats (/api/narzedzia/statystyki-audytow) - spełniony (N = 149)',
    tytul: 'Najczęstsze błędy techniczne SEO i blokady botów AI - raport',
    opis: 'Żywy raport błędów SEO i blokad botów AI (OAI-SearchBot, PerplexityBot, GPTBot) z anonimowych audytów stron. Metodologia, tabela 49 reguł i eksport CSV.',
  },
  // --- Sprint 1 nowych darmowych narzędzi GEO & CWV ($0 API, 22.11.2026) ---
  '/narzedzia/tester-robotow-ai-robots-txt': {
    partia: 10, tydzien: 'W18', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: 'Tester robotów AI i generator robots.txt: sprawdź blokady',
    opis: 'Sprawdź za darmo dostęp 15 botów AI (OAI-SearchBot, PerplexityBot, GPTBot), konflikt z WAF 403, parzystość SSR bez JS i wygeneruj plik robots.txt.',
  },
  '/narzedzia/test-core-web-vitals-porownanie': {
    partia: 10, tydzien: 'W18', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: 'Test Core Web Vitals: porównaj szybkość strony (CrUX)',
    opis: 'Darmowy test Core Web Vitals (LCP, INP, CLS) z danych Chrome UX Report: porównaj swoją stronę z konkurentem i architekturą Next.js w 3 sekundy.',
  },
  // --- Sprint 2: 5 kolejnych darmowych narzędzi SEO/GEO + airSlate CMS/VS (22.11.2026) ---
  '/narzedzia/sprawdz-cytowalnosc-strony-ai': {
    partia: 11, tydzien: 'W18', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: 'Cytowalność strony w AI (GEO): darmowy audytor bloków',
    opis: 'Sprawdź za darmo cytowalność podstrony w AI Overviews i ChatGPT: 6 kryteriów RAG, bloki Answer-First, symulacja cytatu i porównanie z konkurentem.',
  },
  '/narzedzia/sprawdz-przekierowania-hreflang': {
    partia: 11, tydzien: 'W18', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: 'Sprawdź przekierowania 301, canonical i tagi hreflang',
    opis: 'Darmowy inspektor 301/308, tagu canonical i macierzy zwrotności hreflang: 4 warianty domeny, łańcuchy skoków i gotowe reguły Nginx, Next.js i Apache.',
  },
  '/narzedzia/generator-indexnow-test-bing-chatgpt': {
    partia: 11, tydzien: 'W18', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: 'Generator IndexNow, audyt lastmod i test Bing / ChatGPT',
    opis: 'Wygeneruj darmowy klucz IndexNow (.txt + curl + GitHub Actions), sprawdź dostęp Bingbot i OAI-SearchBot oraz wykryj sztuczne daty lastmod w sitemapie.',
  },
  '/narzedzia/walidator-grafu-encji-json-ld': {
    partia: 11, tydzien: 'W18', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: 'Walidator grafu encji JSON-LD: kreator @graph i sameAs',
    opis: 'Zweryfikuj graf encji marki JSON-LD na żywym diagramie SVG: sprawdź kotwice @id, NIP/KRS/VAT-UE oraz sameAs i skopiuj połączony szablon schema @graph.',
  },
  '/narzedzia/audyt-lokalnego-seo-wizytowki': {
    partia: 11, tydzien: 'W18', opublikowana: true, segment: 'narzedzia-szablony',
    tytul: 'Audyt lokalnego SEO: skaner NAP i generator QR opinii',
    opis: 'Porównaj dane NAP (telefon, adres, NIP) między HTML a LocalBusiness JSON-LD, policz brakujące opinie 5★ w Mapach i pobierz bezterminowy kod QR w SVG.',
  },
  '/porownania/shopify-vs-woocommerce-seo': {
    partia: 11, tydzien: 'W18', opublikowana: true, segment: 'porownania',
    tytul: 'Shopify vs WooCommerce pod SEO: URL, szybkość i koszty',
    opis: 'Shopify czy WooCommerce pod SEO? Porównanie adresów URL, Core Web Vitals, danych Product, hreflang, botów AI i kosztów wtyczek w 24 mies.',
  },
  '/porownania/ahrefs-vs-semrush-narzedzia-seo': {
    partia: 11, tydzien: 'W18', opublikowana: true, segment: 'porownania',
    tytul: 'Ahrefs vs Semrush vs darmowe narzędzia SEO: ceny 2026',
    opis: 'Ahrefs czy Semrush w 2026? Jawne progi cenowe, limity kredytów, dane linków i fraz oraz kiedy małej firmie B2B wystarczą darmowe narzędzia SEO.',
  },
  '/pozycjonowanie-wordpress': {
    partia: 11, tydzien: 'W18', opublikowana: true, segment: 'strony-pl',
    tytul: 'Pozycjonowanie WordPress: szybkość, technika i AI SEO',
    opis: 'Pozycjonowanie stron na WordPressie: odchudzanie wtyczek pod LCP/INP, indeksacja tagów, czyste JSON-LD, dostęp botów AI i pakiety od 1 900 zł.',
  },
  '/pozycjonowanie-webflow': {
    partia: 11, tydzien: 'W18', opublikowana: true, segment: 'strony-pl',
    tytul: 'Pozycjonowanie Webflow: audyt CMS, hreflang i AI SEO',
    opis: 'Pozycjonowanie stron na Webflow: obejście płaskich URL kolekcji CMS, konfiguracja hreflang, dane JSON-LD, dostęp botów AI i pakiety od 1 900 zł.',
  },
  // --- Pakiet P3 (Fala 2 + Fala 3 airSlate, 24.11.2026): 4 porównania BOFU VS + 4 strony branżowe z GSC ---
  '/porownania/sistrix-vs-ahrefs-vs-seobility': {
    partia: 12, tydzien: 'W19', opublikowana: true, segment: 'porownania',
    tytul: 'Sistrix vs Ahrefs vs Seobility: narzędzia SEO 2026',
    opis: 'Sistrix, Ahrefs czy Seobility? Porównanie baz słów DACH i PL, indeksu linków, limitów audytu, monitoringu AI Overviews i kosztów w 24 mies.',
  },
  '/porownania/senuto-vs-semstorm-vs-ahrefs': {
    partia: 12, tydzien: 'W19', opublikowana: true, segment: 'porownania',
    tytul: 'Senuto vs Semstorm vs Ahrefs: narzędzia SEO w Polsce',
    opis: 'Senuto, Semstorm czy Ahrefs na polski rynek? Baza polskiej fleksji, sezonowość, AI Overviews, linki zwrotne i koszty licencji w 24 miesiące.',
  },
  '/porownania/nextjs-vs-astro-vs-webflow-seo': {
    partia: 12, tydzien: 'W19', opublikowana: true, segment: 'porownania',
    tytul: 'Next.js vs Astro vs Webflow pod SEO i szybkość 2026',
    opis: 'Next.js, Astro czy Webflow pod SEO i Core Web Vitals? Architektura SSR vs Islands, mobilny INP, hreflang, boty AI, własność kodu i koszty.',
  },
  '/porownania/chatgpt-search-vs-perplexity-vs-ai-overviews': {
    partia: 12, tydzien: 'W19', opublikowana: true, segment: 'porownania',
    tytul: 'ChatGPT Search vs Perplexity vs AI Overviews: źródła 2026',
    opis: 'Jak ChatGPT Search, Perplexity i Google AI Overviews dobierają źródła w 2026? Indeksy Bing i Google, boty AI, cytowania i pomiar ruchu w GA4.',
  },
  '/seo-dla-firm-budowlanych': {
    partia: 12, tydzien: 'W19', opublikowana: true, segment: 'strony-pl',
    tytul: 'SEO dla firm budowlanych i instalacyjnych: Google i AI',
    opis: 'Pozycjonowanie stron i AI dla firm budowlanych, OZE i wykonawców. Wynik STEF-BUD w GSC: 9 071 wyświetleń i wzrost z 5 do 44 kliknięć/tydz.',
  },
  '/seo-dla-firm-produkcyjnych-b2b': {
    partia: 12, tydzien: 'W19', opublikowana: true, segment: 'strony-pl',
    tytul: 'SEO dla firm produkcyjnych i przemysłu B2B (PL i DACH)',
    opis: 'Pozycjonowanie B2B dla producentów, obróbki CNC i eksporterów. Wynik STANIAX w GSC: 8 814 wyświetleń i 230 kliknięć z fraz technicznych.',
  },
  '/seo-dla-restauracji-i-gastronomii': {
    partia: 12, tydzien: 'W19', opublikowana: true, segment: 'strony-pl',
    tytul: 'SEO dla restauracji i gastronomii: Mapy Google i AI',
    opis: 'Lokalne SEO i Mapy Google dla restauracji bez prowizji agregatorów. Wynik MADAME THAI w GSC: 58 618 wyświetleń i 1 470 kliknięć w 92 dni.',
  },
  '/seo-dla-firm-szkoleniowych-i-iso': {
    partia: 12, tydzien: 'W19', opublikowana: true, segment: 'strony-pl',
    tytul: 'SEO dla firm szkoleniowych, doradczych i wdrożeń ISO',
    opis: 'Pozycjonowanie w Google i AI dla firm szkoleniowych i certyfikacji ISO. Wynik TQL w GSC: wzrost z 2 do 29 kliknięć/tydz. (4 721 wyświetleń).',
  },
  // 24.12.2026 (rozszerzenia airSlate, partia 3): strona tylko PL, trasa app/[locale]/pozycjonowanie-stron-w-niemczech.
  '/pozycjonowanie-stron-w-niemczech': {
    partia: 13, tydzien: 'W24', opublikowana: true, segment: 'strony-pl',
    tytul: 'Pozycjonowanie stron w Niemczech dla polskich firm',
    opis: 'Pozycjonowanie stron w Niemczech: dane o rynku, domena .de czy katalog /de, hreflang, Impressum, zgoda na cookies, etapy prac i ceny netto.',
  },
};

const HOST = /^https?:\/\/(?:www\.)?ai-seo-company\.pl(?=\/|$)/;

/**
 * Ścieżka bez kotwicy, parametrów i końcowego '/'. Pełny adres serwisu skraca do ścieżki;
 * adres innego hosta zwraca null (link zewnętrzny - bramka go nie dotyczy).
 */
function normalizuj(href) {
  if (typeof href !== 'string') return null;
  let s = href.trim();
  if (/^[a-z][a-z0-9+.-]*:/i.test(s)) {
    if (!HOST.test(s)) return null;
    s = s.replace(HOST, '') || '/';
  }
  s = s.split('#')[0].split('?')[0];
  if (s.length > 1 && s.endsWith('/')) s = s.replace(/\/+$/, '') || '/';
  return s || '/';
}

/**
 * Czy strona jest publiczna (200, sitemapa, linki).
 * - ścieżka spoza rejestru (istniejące strony, linki zewnętrzne) -> true,
 * - wpis z zbudowana: false -> false zawsze (także w podglądzie),
 * - inaczej opublikowana === true albo PODGLAD_PARTII.
 * Przyjmuje href z kotwicą i parametrami: czyOpublikowana('/porownania/seo-vs-geo#zrodla').
 */
export function czyOpublikowana(href) {
  const sciezka = normalizuj(href);
  if (sciezka === null) return true;
  const wpis = PUBLIKACJA[sciezka];
  if (!wpis) return true;
  if (wpis.zbudowana === false) return false;
  return wpis.opublikowana === true || PODGLAD_PARTII;
}

/**
 * href (bez zmian, z kotwicą) albo null. Reguła 6.0: komponent renderuje null jako zwykły
 * tekst bez <a> (w kartach bez strzałki), np.
 *   const h = hrefJesliOpublikowana('/pozycjonowanie-w-ai/chatgpt#zrodla');
 *   return h ? <Link href={h}>{tekst}</Link> : <span>{tekst}</span>;
 */
export function hrefJesliOpublikowana(href) {
  if (typeof href !== 'string' || !href) return null;
  return czyOpublikowana(href) ? href : null;
}

/** Posortowane ścieżki z rejestru, które przechodzą czyOpublikowana i zaczynają się od prefiksu. */
export function opublikowaneSciezki(prefiks = '') {
  return Object.keys(PUBLIKACJA)
    .filter((p) => p.startsWith(prefiks) && czyOpublikowana(p))
    .sort();
}

/**
 * Slugi opublikowanych stron bezpośrednio pod prefiksem (generateStaticParams, ItemList huba):
 * slugiOpublikowane('/porownania/') -> ['pozycjonowanie-za-efekt-czy-abonament', 'seo-vs-geo'].
 * Prefiks bez końcowego '/' dostaje go automatycznie; sam hub nie jest slugiem.
 */
export function slugiOpublikowane(prefiks) {
  const p = prefiks.endsWith('/') ? prefiks : `${prefiks}/`;
  return opublikowaneSciezki(p)
    .map((s) => s.slice(p.length))
    .filter((slug) => slug && !slug.includes('/'));
}

/** Wpis rejestru z polem sciezka i domyślnym zbudowana: true albo null (strona spoza rejestru). */
export function wpisPublikacji(href) {
  const sciezka = normalizuj(href);
  const wpis = sciezka === null ? undefined : PUBLIKACJA[sciezka];
  return wpis ? { sciezka, zbudowana: true, ...wpis } : null;
}
