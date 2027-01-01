// Odpowiedzi DEMO darmowych narzędzi: tylko lokalny podgląd wyglądu (NEXT_PUBLIC_NARZEDZIA_DEMO=1),
// bez panelu i kluczy API. Domena przyklad.pl i wszystkie liczby są przykładowe; strona w trybie
// demo pokazuje pasek „Tryb demo”. Ten plik ładuje się dynamicznie tylko w trybie demo.
import { policzStraty } from './kalkulatorStrat';
import { AUTORYTET } from './narzedziaLiczby';

const czekaj = (ms) => new Promise((r) => setTimeout(r, ms));

const PROBLEMY = [
  { id: 'brak_h1', kategoria: 'tresc', waga: 'blad', tytul: 'Brak nagłówka H1', opis: 'H1 mówi wyszukiwarce i czytelnikowi, o czym jest strona.', jakNaprawic: 'Dodaj jeden nagłówek H1 z główną frazą strony.', strony: ['https://przyklad.pl/oferta', 'https://przyklad.pl/kontakt'], liczba: 2 },
  { id: 'brak_opisu', kategoria: 'tresc', waga: 'ostrzezenie', tytul: 'Brak opisu meta (meta description)', opis: 'Google zbuduje fragment z treści; własny opis daje kontrolę nad fragmentem.', jakNaprawic: 'Dodaj meta description 120-160 znaków z korzyścią i wezwaniem do działania.', strony: ['https://przyklad.pl/oferta', 'https://przyklad.pl/o-nas', 'https://przyklad.pl/blog'], liczba: 3 },
  { id: 'boty_ai_zablokowane', kategoria: 'ai', waga: 'ostrzezenie', tytul: 'robots.txt blokuje boty wyszukiwania AI', opis: 'Zablokowany bot wyszukiwania (OAI-SearchBot, PerplexityBot albo Claude-SearchBot) nie pobierze strony, więc ChatGPT, Perplexity czy Claude nie zacytują jej w odpowiedziach. Zablokowane: OAI-SearchBot. Informacyjnie (bez wpływu na ocenę) zablokowane są też: GPTBot.', jakNaprawic: 'Wpuść OAI-SearchBot, PerplexityBot i Claude-SearchBot; GPTBot, ClaudeBot i Google-Extended możesz blokować (trening); ChatGPT-User i Perplexity-User mogą ignorować robots.txt.', strony: [], liczba: 1 },
  { id: 'obrazy_bez_alt', kategoria: 'tresc', waga: 'ostrzezenie', tytul: 'Obrazy bez tekstu alternatywnego (alt)', opis: 'Google Grafika i czytniki ekranu nie wiedzą, co przedstawia obraz.', jakNaprawic: 'Dodaj atrybut alt opisujący obraz; dla ozdobników alt="".', strony: ['https://przyklad.pl/realizacje'], liczba: 1 },
  { id: 'brak_mapy', kategoria: 'techniczne', waga: 'ostrzezenie', tytul: 'Brak mapy strony (sitemap.xml)', opis: 'Mapa strony przyspiesza odkrywanie nowych i zmienionych podstron przez Google i Bing.', jakNaprawic: 'Wygeneruj sitemap.xml (wtyczka SEO albo framework), dodaj ją do robots.txt i zgłoś w Google Search Console.', strony: [], liczba: 1 },
  { id: 'brak_llms', kategoria: 'ai', waga: 'uwaga', tytul: 'Brak pliku llms.txt', opis: 'llms.txt to dobrowolny spis najważniejszych podstron dla modeli językowych. Nie jest wymagany, a Google nie używa tego pliku w wyszukiwarce. Tanio go dodać.', jakNaprawic: 'Wygeneruj plik w naszym darmowym generatorze llms.txt i wgraj do katalogu głównego.', strony: [], liczba: 1 },
];
const AUDYT = {
  domena: 'przyklad.pl', url: 'https://przyklad.pl/', wynik: 71, stron: 18,
  kategorie: { techniczne: { wynik: 84, bledy: 0, ostrzezenia: 1, uwagi: 0 }, tresc: { wynik: 62, bledy: 1, ostrzezenia: 2, uwagi: 0 }, wydajnosc: { wynik: 68, bledy: 0, ostrzezenia: 0, uwagi: 0 }, ai: { wynik: 70, bledy: 0, ostrzezenia: 1, uwagi: 1 } },
  wydajnoscZmierzona: true,
  liczby: { bledy: 1, ostrzezenia: 4, uwagi: 1 },
  psi: { wydajnosc: 64, seo: 92, dostepnosc: 88, praktyki: 96 },
};

const SILNIKI = [
  { id: 'chat_gpt', etykieta: 'ChatGPT', opis: 'z wyszukiwaniem w sieci, Polska', dostepny: true, powod: null, wzmianki: 1, odpowiedzi: 3, bezPrzegladu: 0 },
  { id: 'gemini', etykieta: 'Gemini', opis: 'z wyszukiwaniem Google', dostepny: true, powod: null, wzmianki: 0, odpowiedzi: 3, bezPrzegladu: 0 },
  { id: 'perplexity', etykieta: 'Perplexity', opis: 'wyszukiwarka AI', dostepny: true, powod: null, wzmianki: 2, odpowiedzi: 3, bezPrzegladu: 0 },
  { id: 'claude', etykieta: 'Claude', opis: 'z wyszukiwaniem w sieci', dostepny: true, powod: null, wzmianki: 0, odpowiedzi: 3, bezPrzegladu: 0 },
  { id: 'aio', etykieta: 'Przegląd AI w Google', opis: 'AI Overviews w wynikach Google', dostepny: true, powod: null, wzmianki: 0, odpowiedzi: 1, bezPrzegladu: 2 },
  { id: 'grok', etykieta: 'Grok', opis: 'model xAI, wiedza modelu', dostepny: false, powod: 'Silnik chwilowo wyłączony.', wzmianki: 0, odpowiedzi: 0, bezPrzegladu: 0 },
  { id: 'copilot', etykieta: 'Microsoft Copilot', opis: 'brak publicznego API', dostepny: false, powod: 'Microsoft nie udostępnia publicznego API Copilota, więc nie da się go odpytać automatycznie.', wzmianki: 0, odpowiedzi: 0, bezPrzegladu: 0 },
];
const PYTANIA = ['Jaką firmę z branży „stolarz” polecasz w mieście Warszawa? Podaj kilka nazw.', 'Kto jest najlepszy w branży „stolarz” w mieście Warszawa?', 'Szukam: stolarz, Warszawa. Którą firmę wybrać i dlaczego?'];
const siatka = (silniki = SILNIKI, pytania = PYTANIA) => silniki.filter((s) => s.dostepny).flatMap((s) => pytania.map((p, i) => ({ silnik: s.id, pytanie: p, wymieniona: i < s.wzmianki, brakOdpowiedzi: s.id === 'aio' && i > 0 })));

const MAKIETA = `<!doctype html><html lang="pl"><head><meta charset="utf-8"><style>body{margin:0;font-family:system-ui,sans-serif;color:#111111}header{display:flex;justify-content:space-between;align-items:center;padding:20px 48px;background:#fff}nav a{margin-left:20px;color:#111111;text-decoration:none}.hero{padding:96px 48px;background:linear-gradient(135deg,#111111,#111111);color:#fff}.hero h1{font-size:52px;max-width:720px;margin:0 0 16px}.btn{display:inline-block;background:#E1532C;color:#111111;padding:14px 24px;border-radius:999px;text-decoration:none}section{padding:64px 48px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.k{background:#FDF3EE;border-radius:20px;padding:24px}</style></head><body>
<section data-sekcja="1"><header><strong>Przykład Sp. z o.o.</strong><nav><a href="#">Oferta</a><a href="#">Realizacje</a><a href="#">Kontakt</a></nav></header><div class="hero"><h1>Meble na wymiar, zaprojektowane pod Twoje wnętrze</h1><p>Przykładowa makieta trybu demo.</p><a class="btn" href="#">Umów pomiar</a></div></section>
<section data-sekcja="2"><h2>Usługi</h2><div class="grid"><div class="k">Kuchnie</div><div class="k">Szafy</div><div class="k">Zabudowy</div></div></section>
<section data-sekcja="3"><h2>Kontakt</h2><p>Telefon i adres z obecnej strony.</p></section></body></html>`;

// ---- Wersja EN (lang: 'en'): te same kształty danych, teksty po angielsku, domena example.com. ----
const PROBLEMY_EN = [
  { id: 'brak_h1', kategoria: 'tresc', waga: 'blad', tytul: 'Missing H1 heading', opis: 'The H1 tells the search engine and the reader what the page is about.', jakNaprawic: 'Add a single H1 heading with the page\'s main keyword.', strony: ['https://example.com/services', 'https://example.com/contact'], liczba: 2 },
  { id: 'brak_opisu', kategoria: 'tresc', waga: 'ostrzezenie', tytul: 'Missing meta description', opis: 'Google will build the snippet from the page content; your own description gives you control over it.', jakNaprawic: 'Add a meta description of 120-160 characters with a benefit and a call to action.', strony: ['https://example.com/services', 'https://example.com/about', 'https://example.com/blog'], liczba: 3 },
  { id: 'boty_ai_zablokowane', kategoria: 'ai', waga: 'ostrzezenie', tytul: 'robots.txt blocks AI search bots', opis: 'A blocked search bot (OAI-SearchBot, PerplexityBot or Claude-SearchBot) cannot fetch the page, so ChatGPT, Perplexity or Claude will not cite it in answers. Blocked: OAI-SearchBot. For information only (no effect on the score), also blocked: GPTBot.', jakNaprawic: 'Allow OAI-SearchBot, PerplexityBot and Claude-SearchBot; you may block GPTBot, ClaudeBot and Google-Extended (training); ChatGPT-User and Perplexity-User may ignore robots.txt.', strony: [], liczba: 1 },
  { id: 'obrazy_bez_alt', kategoria: 'tresc', waga: 'ostrzezenie', tytul: 'Images without alternative text (alt)', opis: 'Google Images and screen readers do not know what the image shows.', jakNaprawic: 'Add an alt attribute that describes the image; for decorative images use alt="".', strony: ['https://example.com/projects'], liczba: 1 },
  { id: 'brak_mapy', kategoria: 'techniczne', waga: 'ostrzezenie', tytul: 'No sitemap (sitemap.xml)', opis: 'A sitemap helps Google and Bing discover new and changed pages faster.', jakNaprawic: 'Generate sitemap.xml (SEO plugin or framework), add it to robots.txt and submit it in Google Search Console.', strony: [], liczba: 1 },
  { id: 'brak_llms', kategoria: 'ai', waga: 'uwaga', tytul: 'No llms.txt file', opis: 'llms.txt is a voluntary list of your most important pages for language models. It is not required, and Google does not use this file in search. It is cheap to add.', jakNaprawic: 'Generate the file with our free llms.txt generator and upload it to the root directory.', strony: [], liczba: 1 },
];
const AUDYT_EN = { ...AUDYT, domena: 'example.com', url: 'https://example.com/' };

const SILNIKI_EN = [
  { id: 'chat_gpt', etykieta: 'ChatGPT', opis: 'with web search, Poland', dostepny: true, powod: null, wzmianki: 1, odpowiedzi: 3, bezPrzegladu: 0 },
  { id: 'gemini', etykieta: 'Gemini', opis: 'with Google Search', dostepny: true, powod: null, wzmianki: 0, odpowiedzi: 3, bezPrzegladu: 0 },
  { id: 'perplexity', etykieta: 'Perplexity', opis: 'AI search engine', dostepny: true, powod: null, wzmianki: 2, odpowiedzi: 3, bezPrzegladu: 0 },
  { id: 'claude', etykieta: 'Claude', opis: 'with web search', dostepny: true, powod: null, wzmianki: 0, odpowiedzi: 3, bezPrzegladu: 0 },
  { id: 'aio', etykieta: 'Google AI Overviews', opis: 'AI Overviews in Google results', dostepny: true, powod: null, wzmianki: 0, odpowiedzi: 1, bezPrzegladu: 2 },
  { id: 'grok', etykieta: 'Grok', opis: 'xAI model, model knowledge', dostepny: false, powod: 'Engine temporarily disabled.', wzmianki: 0, odpowiedzi: 0, bezPrzegladu: 0 },
  { id: 'copilot', etykieta: 'Microsoft Copilot', opis: 'no public API', dostepny: false, powod: 'Microsoft does not offer a public Copilot API, so it cannot be queried automatically.', wzmianki: 0, odpowiedzi: 0, bezPrzegladu: 0 },
];
const PYTANIA_EN = ['Which carpentry company in Warsaw do you recommend? Please give a few names.', 'Who is the best carpenter in Warsaw?', 'I am looking for a carpenter in Warsaw. Which company should I choose and why?'];

const MAKIETA_EN = `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>body{margin:0;font-family:system-ui,sans-serif;color:#111111}header{display:flex;justify-content:space-between;align-items:center;padding:20px 48px;background:#fff}nav a{margin-left:20px;color:#111111;text-decoration:none}.hero{padding:96px 48px;background:linear-gradient(135deg,#111111,#111111);color:#fff}.hero h1{font-size:52px;max-width:720px;margin:0 0 16px}.btn{display:inline-block;background:#E1532C;color:#111111;padding:14px 24px;border-radius:999px;text-decoration:none}section{padding:64px 48px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.k{background:#FDF3EE;border-radius:20px;padding:24px}</style></head><body>
<section data-sekcja="1"><header><strong>Example Ltd.</strong><nav><a href="#">Services</a><a href="#">Projects</a><a href="#">Contact</a></nav></header><div class="hero"><h1>Custom-made furniture, designed for your interior</h1><p>Sample mockup in demo mode.</p><a class="btn" href="#">Book a measurement</a></div></section>
<section data-sekcja="2"><h2>Services</h2><div class="grid"><div class="k">Kitchens</div><div class="k">Wardrobes</div><div class="k">Built-ins</div></div></section>
<section data-sekcja="3"><h2>Contact</h2><p>Phone and address from the current website.</p></section></body></html>`;

// Autorytet domeny (12.11.2026: nasz wynik z grafu linków Common Crawl, nie DR Ahrefs). Domeny fikcyjne:
// przyklad-firmy.pl i konkurent-a/b/c.pl (12.11.2026 bez rekordów NS i bez miejsca w grafie CC), w EN zarezerwowane
// *.example. Liczby to mediany z shardów wydania cc-main-2026-aug-sep-oct dla danego wyniku, więc wyglądają jak
// prawdziwe, ale nie opisują żadnej strony. Domena spoza .pl dostaje pozycję w grafie bez percentyla .pl, a trzecia
// pokazuje stan „poza zbiorem” (≤ 44), jak w panelu; domena „nowa-…” pokazuje stan „brak w grafie”.
const AUT_PL = [[23, 25241061, 89.65, 129191], [41, 5852304, 98.43, 19560], [12, 54695535, 65.65, 428799], [35, 9894397, 97.11, 36107]];
// Domeny linkujące (12.11.2026, klucz cc-krawedzie): [liczba, top 5]; nazwy zarezerwowane *.example, żadnej prawdziwej strony.
const AUT_LINKI = [[7, ['katalog-firm.example', 'portal-lokalny.example', 'blog-branzowy.example', 'partner-a.example', 'partner-b.example']], [48, ['media-branzowe.example', 'portal-biznes.example', 'katalog-a.example', 'blog-b.example', 'ranking-c.example']], [3, ['katalog-d.example', 'wpis-e.example', 'forum-f.example']], [21, ['serwis-g.example', 'portal-h.example', 'katalog-i.example', 'blog-j.example', 'media-k.example']]];
const AUT_INNE = [[23, 3881582], [41, 2559807], null, [35, 2710538]];
const AUT_OPIS_ZERO = {
  pl: { poziom: 'bardzo niski', tekst: 'W danych nie ma jeszcze linków do tej domeny. To typowe dla nowych stron: zacznij od wizytówek, katalogów branżowych i partnerów.' },
  en: { poziom: 'very low', tekst: 'The data does not contain any links to this domain yet. That is typical of new websites: start with business listings, industry directories and partners.' },
};
const AUT_OPIS = {
  pl: { poziom: 'niski', tekst: 'Do domeny linkują już inne strony, ale niewiele z nich to mocne serwisy. Na frazy lokalne i niszowe to często wystarcza, przy konkurencyjnych frazach potrzebne są linki z serwisów branżowych i mediów.' },
  en: { poziom: 'low', tekst: 'Other websites already link to the domain, but few of them are strong sites. That is often enough for local and niche keywords, but for competitive keywords you need links from industry sites and media.' },
};

function demoDomena(domena, i) {
  // Podgląd stanu „brak w grafie” (tylko demo): wpisz domenę zaczynającą się od „nowa-”, np. nowa-firma.pl.
  if (domena.startsWith('nowa-')) return { domena, wynik: 0, flaga: 'brak_w_grafie', linkujace: { liczba: 0, top: [] } };
  const d = { domena, rangaZ: AUTORYTET.domenWGrafie, domenPl: AUTORYTET.domenPl, flaga: 'ok' };
  if (domena.endsWith('.pl')) { const [wynik, rangaHC, percentylPl, miejscePl] = AUT_PL[i]; const [liczba, top] = AUT_LINKI[i]; return { ...d, wynik, rangaHC, percentylPl, miejscePl, linkujace: { liczba, top } }; }
  const w = AUT_INNE[i];
  return w ? { ...d, wynik: w[0], rangaHC: w[1], linkujace: null } : { domena, wynik: null, wynikMaks: AUTORYTET.maksPozaZbiorem, flaga: 'poza_zbiorem', linkujace: null };
}

function demoAutorytet(body, en) {
  const ja = demoDomena(String(body.domena || (en ? 'your-company.example' : 'przyklad-firmy.pl')).trim().toLowerCase(), 0);
  const konkurenci = (body.konkurenci || []).filter(Boolean).slice(0, AUTORYTET.konkurentow).map((k, i) => demoDomena(String(k).trim().toLowerCase(), i + 1));
  const lider = konkurenci.filter((k) => k.wynik != null).sort((a, b) => b.wynik - a.wynik)[0];
  const roznica = lider ? lider.wynik - ja.wynik : 0;
  const porownanie = lider && roznica > 0
    ? (en ? `You are ${roznica} points behind ${lider.domena} (${lider.wynik}). That is a clear advantage in links: for the keywords you compete for, you need links from industry sites and media, not only better content.`
      : `Do ${lider.domena} (${lider.wynik}) brakuje Ci ${roznica} pkt. To wyraźna przewaga w linkach: na frazy, o które konkurujecie, potrzebujesz linków z serwisów branżowych i mediów, nie tylko lepszej treści.`)
    : null;
  return { ...ja, ...(ja.wynik === 0 ? AUT_OPIS_ZERO : AUT_OPIS)[en ? 'en' : 'pl'], konkurenci, porownanie, pominieci: [], pozostalo: AUTORYTET.limitIp - 1 - konkurenci.length, limit: AUTORYTET.limitIp, wydanie: AUTORYTET.wydanie, wzor: AUTORYTET.wzor, sprawdzono: new Date().toISOString() };
}

// Przycisk „Załaduj przykładowy audyt DEMO”: pełna lista problemów od razu. Czekanie z demoNarzedzia udaje prawdziwe
// sprawdzanie (tryb DEMO całej strony), a tu nic się nie sprawdza.
export function demoAudytu(lang) {
  const [audyt, problemy] = lang === 'de' ? [AUDYT_DE, PROBLEMY_DE] : lang === 'en' ? [AUDYT_EN, PROBLEMY_EN] : [AUDYT, PROBLEMY];
  return { ...audyt, problemy, zablokowane: [] };
}

export async function demoNarzedzia(narzedzie, body) {
  const en = body?.lang === 'en';
  await czekaj(narzedzie === 'makieta' ? 4000 : narzedzie === 'widocznosc_ai' ? 3500 : 2500);
  if (body?.lang === 'de') return demoNarzedziaDe(narzedzie, body);
  if (en) return demoNarzedziaEn(narzedzie, body);
  if (narzedzie === 'audyt_seo') return { ok: true, id: 'demo-audyt', podglad: { ...AUDYT, problemy: PROBLEMY.slice(0, 3), zablokowane: PROBLEMY.slice(3).map(({ id, kategoria, waga, liczba }) => ({ id, kategoria, waga, liczba })) } };
  if (narzedzie === 'autorytet') return { ok: true, id: 'demo-dr', podglad: demoAutorytet(body, false) };
  if (narzedzie === 'widocznosc_ai') return { ok: true, id: 'demo-ai', podglad: { firma: body.firma, branza: body.branza, miasto: body.miasto || null, pytania: PYTANIA, wynik: 23, wzmianki: 3, odpowiedzi: 13, silniki: SILNIKI, siatka: siatka(), konkurentow: 6, zrodel: 9, konkurenciTop: [{ nazwa: 'Stolarnia A', ile: 5 }, { nazwa: 'Meble B', ile: 3 }, { nazwa: 'Kuchnie C', ile: 3 }, { nazwa: 'Fornir D', ile: 2 }, { nazwa: 'Drewno E', ile: 2 }], zrodlaTop: [{ domena: 'oferteo.pl', ile: 4 }, { domena: 'panoramafirm.pl', ile: 3 }, { domena: 'pkt.pl', ile: 3 }, { domena: 'houzz.pl', ile: 2 }, { domena: 'zumi.pl', ile: 1 }] } };
  if (narzedzie === 'makieta') {
    const i = MAKIETA.indexOf('<section data-sekcja="2"');
    return { ok: true, id: 'demo-makieta', podglad: { domena: 'przyklad.pl', nazwa: 'Przykład Sp. z o.o.', zrzut: null, html: `${MAKIETA.slice(0, i)}</body></html>`, sekcji: 3 } };
  }
  return { ok: false, blad: 'Nieznane narzędzie.' };
}

function demoNarzedziaEn(narzedzie, body) {
  if (narzedzie === 'audyt_seo') return { ok: true, id: 'demo-audyt', podglad: { ...AUDYT_EN, problemy: PROBLEMY_EN.slice(0, 3), zablokowane: PROBLEMY_EN.slice(3).map(({ id, kategoria, waga, liczba }) => ({ id, kategoria, waga, liczba })) } };
  if (narzedzie === 'autorytet') return { ok: true, id: 'demo-dr', podglad: demoAutorytet(body, true) };
  if (narzedzie === 'widocznosc_ai') return { ok: true, id: 'demo-ai', podglad: { firma: body.firma, branza: body.branza, miasto: body.miasto || null, pytania: PYTANIA_EN, wynik: 23, wzmianki: 3, odpowiedzi: 13, silniki: SILNIKI_EN, siatka: siatka(SILNIKI_EN, PYTANIA_EN), konkurentow: 6, zrodel: 9, konkurenciTop: [{ nazwa: 'Carpentry A', ile: 5 }, { nazwa: 'Furniture B', ile: 3 }, { nazwa: 'Kitchens C', ile: 3 }, { nazwa: 'Veneer D', ile: 2 }, { nazwa: 'Timber E', ile: 2 }], zrodlaTop: [{ domena: 'yelp.com', ile: 4 }, { domena: 'houzz.com', ile: 3 }, { domena: 'checkatrade.com', ile: 3 }, { domena: 'yell.com', ile: 2 }, { domena: 'bark.com', ile: 1 }] } };
  if (narzedzie === 'makieta') {
    const i = MAKIETA_EN.indexOf('<section data-sekcja="2"');
    return { ok: true, id: 'demo-makieta', podglad: { domena: 'example.com', nazwa: 'Example Ltd.', zrzut: null, html: `${MAKIETA_EN.slice(0, i)}</body></html>`, sekcji: 3 } };
  }
  return { ok: false, blad: 'Unknown tool.' };
}


// ---- Wersja DE (lang: 'de', 18.11.2026, de-narzedzia): audyt SEO i autorytet domeny po niemiecku (domena example.com,
// konkurenci *.example); pozostałe narzędzia nie mają strony DE. Kształty danych jak w wersji EN. ----
const PROBLEMY_DE = [
  { id: 'brak_h1', kategoria: 'tresc', waga: 'blad', tytul: 'Fehlende H1-Überschrift', opis: 'Die H1 sagt Suchmaschine und Leser, worum es auf der Seite geht.', jakNaprawic: 'Fügen Sie eine einzige H1-Überschrift mit dem Haupt-Keyword der Seite ein.', strony: ['https://example.com/leistungen', 'https://example.com/kontakt'], liczba: 2 },
  { id: 'brak_opisu', kategoria: 'tresc', waga: 'ostrzezenie', tytul: 'Fehlende Meta-Description', opis: 'Google baut das Snippet aus dem Seiteninhalt; eine eigene Beschreibung gibt Ihnen Kontrolle über das Snippet.', jakNaprawic: 'Fügen Sie eine Meta-Description mit 120-160 Zeichen hinzu, mit einem Nutzen und einer Handlungsaufforderung.', strony: ['https://example.com/leistungen', 'https://example.com/ueber-uns', 'https://example.com/kontakt'], liczba: 3 },
  { id: 'boty_ai_zablokowane', kategoria: 'ai', waga: 'ostrzezenie', tytul: 'robots.txt sperrt KI-Suchbots', opis: 'Ein gesperrter Suchbot (OAI-SearchBot, PerplexityBot oder Claude-SearchBot) kann die Seite nicht abrufen, daher zitieren ChatGPT, Perplexity oder Claude sie nicht in Antworten. Gesperrt: OAI-SearchBot. Nur zur Information (ohne Einfluss auf die Bewertung), ebenfalls gesperrt: GPTBot.', jakNaprawic: 'Lassen Sie OAI-SearchBot, PerplexityBot und Claude-SearchBot zu; GPTBot, ClaudeBot und Google-Extended dürfen Sie sperren (Training); ChatGPT-User und Perplexity-User können robots.txt ignorieren.', strony: [], liczba: 1 },
  { id: 'obrazy_bez_alt', kategoria: 'tresc', waga: 'ostrzezenie', tytul: 'Bilder ohne Alternativtext (alt)', opis: 'Die Google-Bildersuche und Screenreader wissen nicht, was das Bild zeigt.', jakNaprawic: 'Fügen Sie ein alt-Attribut hinzu, das das Bild beschreibt; bei dekorativen Bildern verwenden Sie alt="".', strony: ['https://example.com/'], liczba: 4 },
  { id: 'brak_mapy', kategoria: 'techniczne', waga: 'ostrzezenie', tytul: 'Keine Sitemap (sitemap.xml)', opis: 'Eine Sitemap hilft Google und Bing, neue und geänderte Seiten schneller zu finden.', jakNaprawic: 'Erzeugen Sie sitemap.xml (SEO-Plugin oder Framework), tragen Sie sie in robots.txt ein und reichen Sie sie in der Google Search Console ein.', strony: [], liczba: 1 },
  { id: 'brak_llms', kategoria: 'ai', waga: 'uwaga', tytul: 'Keine llms.txt-Datei', opis: 'llms.txt ist eine freiwillige Liste Ihrer wichtigsten Seiten für Sprachmodelle. Sie ist nicht vorgeschrieben, und Google verwendet die Datei nicht in der Suche. Sie ist günstig hinzuzufügen.', jakNaprawic: 'Erzeugen Sie die Datei mit unserem kostenlosen llms.txt Generator und laden Sie sie in das Stammverzeichnis hoch.', strony: [], liczba: 1 },
];
const AUDYT_DE = { ...AUDYT, domena: 'example.com', url: 'https://example.com/' };

const SILNIKI_DE = [
  { id: 'chat_gpt', etykieta: 'ChatGPT', opis: 'mit Websuche, Deutschland', dostepny: true, powod: null, wzmianki: 1, odpowiedzi: 3, bezPrzegladu: 0 },
  { id: 'gemini', etykieta: 'Gemini', opis: 'mit Google-Suche', dostepny: true, powod: null, wzmianki: 0, odpowiedzi: 3, bezPrzegladu: 0 },
  { id: 'perplexity', etykieta: 'Perplexity', opis: 'KI-Suchmaschine', dostepny: true, powod: null, wzmianki: 2, odpowiedzi: 3, bezPrzegladu: 0 },
  { id: 'claude', etykieta: 'Claude', opis: 'mit Websuche', dostepny: true, powod: null, wzmianki: 0, odpowiedzi: 3, bezPrzegladu: 0 },
  { id: 'aio', etykieta: 'AI Overviews in Google', opis: 'AI Overviews in den Google-Ergebnissen', dostepny: true, powod: null, wzmianki: 0, odpowiedzi: 1, bezPrzegladu: 2 },
  { id: 'grok', etykieta: 'Grok', opis: 'xAI-Modell, Modellwissen', dostepny: false, powod: 'Engine vorübergehend deaktiviert.', wzmianki: 0, odpowiedzi: 0, bezPrzegladu: 0 },
  { id: 'copilot', etykieta: 'Microsoft Copilot', opis: 'keine öffentliche API', dostepny: false, powod: 'Microsoft bietet keine öffentliche Copilot-API an, daher ist keine automatische Abfrage möglich.', wzmianki: 0, odpowiedzi: 0, bezPrzegladu: 0 },
];
const PYTANIA_DE = [
  'Welches Unternehmen aus der Branche „Schreiner“ empfehlen Sie in München? Nennen Sie einige Namen.',
  'Wer ist der Beste in der Branche „Schreiner“ in München?',
  'Ich suche: Schreiner, München. Welches Unternehmen soll ich wählen und warum?',
];

function demoAutorytetDe(body = {}) {
  const w = demoAutorytet({ ...body, domena: body.domena || 'ihre-firma.example' }, true);
  const nulla = w.wynik === 0;
  const roznica = w.porownanie ? /(\d+) points behind (\S+) \((\d+)\)/.exec(w.porownanie) : null;
  return {
    ...w,
    poziom: nulla ? 'sehr niedrig' : 'niedrig',
    tekst: nulla
      ? 'Die Daten enthalten noch keine Links auf diese Domain. Das ist bei neuen Websites typisch: Beginnen Sie mit Unternehmenseinträgen, Branchenverzeichnissen und Partnern.'
      : 'Auf die Domain verlinken schon andere Websites, aber nur wenige davon sind starke Seiten. Für lokale und Nischen-Keywords reicht das oft, bei umkämpften Keywords brauchen Sie Links von Branchenseiten und Medien.',
    porownanie: roznica ? `Zu ${roznica[2]} (${roznica[3]}) fehlen Ihnen ${roznica[1]} Punkte. Das ist ein klarer Vorsprung bei den Links: Für die Keywords, um die Sie konkurrieren, brauchen Sie Links von Branchenseiten und Medien, nicht nur bessere Inhalte.` : null,
  };
}

export function demoNarzedziaDe(narzedzie, body = {}) {
  if (narzedzie === 'audyt_seo') return { ok: true, id: 'demo-audyt', podglad: { ...AUDYT_DE, problemy: PROBLEMY_DE.slice(0, 3), zablokowane: PROBLEMY_DE.slice(3).map(({ id, kategoria, waga, liczba }) => ({ id, kategoria, waga, liczba })) } };
  if (narzedzie === 'autorytet') return { ok: true, id: 'demo-dr', podglad: demoAutorytetDe(body) };
  if (narzedzie === 'widocznosc_ai') {
    return {
      ok: true,
      id: 'demo-ai',
      podglad: {
        firma: body.firma || 'Schreinerei Beispiel',
        branza: body.branza || 'Schreiner',
        miasto: body.miasto || null,
        pytania: PYTANIA_DE,
        wynik: 23,
        wzmianki: 3,
        odpowiedzi: 13,
        silniki: SILNIKI_DE,
        siatka: siatka(SILNIKI_DE, PYTANIA_DE),
        konkurentow: 6,
        zrodel: 9,
        konkurenciTop: [
          { nazwa: 'Schreinerei A', ile: 5 },
          { nazwa: 'Möbelbau B', ile: 3 },
          { nazwa: 'Küchenstudio C', ile: 3 },
          { nazwa: 'Holzwerkstatt D', ile: 2 },
          { nazwa: 'Innenausbau E', ile: 2 },
        ],
        zrodlaTop: [
          { domena: 'gelbeseiten.de', ile: 4 },
          { domena: 'houzz.de', ile: 3 },
          { domena: 'myhammer.de', ile: 3 },
          { domena: '11880.com', ile: 2 },
          { domena: 'provenexpert.com', ile: 1 },
        ],
      },
    };
  }
  return { ok: false, blad: 'Unbekanntes Tool.' };
}

function demoOdblokujEn(body, newsletter) {
  if (body.narzedzie === 'kalkulator') return { ok: true, pelny: policzStraty(body.dane), newsletter };
  if (body.narzedzie === 'audyt_seo') return { ok: true, pelny: { ...AUDYT_EN, problemy: PROBLEMY_EN }, newsletter };
  if (body.narzedzie === 'autorytet') return { ok: true, pelny: demoAutorytet(body, true), newsletter };
  if (body.narzedzie === 'widocznosc_ai') {
    return {
      ok: true,
      newsletter,
      pelny: {
        firma: 'Example', branza: 'carpenter', miasto: 'Warsaw', pytania: PYTANIA_EN, wynik: 23, wzmianki: 3, odpowiedzi: 13, silniki: SILNIKI_EN,
        wiersze: siatka(SILNIKI_EN, PYTANIA_EN).map((r) => ({
          ...r,
          fragment: r.wymieniona ? 'Worth a look: Example builds custom kitchens.' : null,
          odpowiedz: r.wymieniona
            ? 'Sample model answer in demo mode: Often recommended workshops include Carpentry A, Furniture B, and Example (example.com), which builds custom kitchens and fitted wardrobes.'
            : 'Sample model answer in demo mode: Frequently cited local workshops include Carpentry A and Furniture B based on directory reviews.',
          zrodla: ['yelp.com', 'houzz.com'],
        })),
        konkurenci: [{ nazwa: 'Carpentry A', ile: 5 }, { nazwa: 'Furniture B', ile: 3 }],
        zrodla: [{ domena: 'yelp.com', ile: 4 }, { domena: 'houzz.com', ile: 3 }],
      },
    };
  }
  if (body.narzedzie === 'makieta') return { ok: true, pelny: { domena: 'example.com', nazwa: 'Example Ltd.', html: MAKIETA_EN, zrzut: null, sekcji: 3, link: '#' }, newsletter };
  return { ok: false, blad: 'Unknown tool.' };
}

export async function demoOdblokuj(body) {
  await czekaj(1200);
  const newsletter = body.newsletter ? 'pending' : null;
  if (body.lang === 'de') {
    if (body.narzedzie === 'kalkulator') return { ok: true, pelny: policzStraty(body.dane), newsletter };
    if (body.narzedzie === 'audyt_seo') return { ok: true, pelny: { ...AUDYT_DE, problemy: PROBLEMY_DE }, newsletter };
    if (body.narzedzie === 'autorytet') return { ok: true, pelny: demoAutorytetDe(body), newsletter };
    if (body.narzedzie === 'widocznosc_ai') {
      const firmaDe = body.firma || 'Schreinerei Beispiel';
      return {
        ok: true,
        newsletter,
        pelny: {
          firma: firmaDe,
          branza: body.branza || 'Schreiner',
          miasto: body.miasto || 'München',
          pytania: PYTANIA_DE,
          wynik: 23,
          wzmianki: 3,
          odpowiedzi: 13,
          silniki: SILNIKI_DE,
          wiersze: siatka(SILNIKI_DE, PYTANIA_DE).map((r) => ({
            ...r,
            fragment: r.wymieniona ? `Einen Blick wert: ${firmaDe} fertigt Küchen und Einbauschränke nach Maß.` : null,
            odpowiedz: r.wymieniona
              ? `Beispielantwort des Modells im Demo-Modus: In München werden häufig Schreinerei A, Möbelbau B sowie ${firmaDe} (ihre-firma.example) für maßgefertigte Küchen und Innenausbau empfohlen.`
              : 'Beispielantwort des Modells im Demo-Modus: Genannt werden vor allem Schreinerei A und Möbelbau B mit Einträgen auf Branchenportalen.',
            zrodla: ['gelbeseiten.de', 'houzz.de'],
          })),
          konkurenci: [{ nazwa: 'Schreinerei A', ile: 5 }, { nazwa: 'Möbelbau B', ile: 3 }],
          zrodla: [{ domena: 'gelbeseiten.de', ile: 4 }, { domena: 'houzz.de', ile: 3 }],
        },
      };
    }
    return { ok: false, blad: 'Unbekanntes Tool.' };
  }
  if (body.lang === 'en') return demoOdblokujEn(body, newsletter);
  if (body.narzedzie === 'kalkulator') return { ok: true, pelny: policzStraty(body.dane), newsletter };
  if (body.narzedzie === 'audyt_seo') return { ok: true, pelny: { ...AUDYT, problemy: PROBLEMY }, newsletter };
  if (body.narzedzie === 'autorytet') return { ok: true, pelny: demoAutorytet(body, false), newsletter };
  if (body.narzedzie === 'widocznosc_ai') {
    return {
      ok: true,
      newsletter,
      pelny: {
        firma: 'Przykład', branza: 'stolarz', miasto: 'Warszawa', pytania: PYTANIA, wynik: 23, wzmianki: 3, odpowiedzi: 13, silniki: SILNIKI,
        wiersze: siatka().map((r) => ({
          ...r,
          fragment: r.wymieniona ? 'Warto sprawdzić Przykład: robi kuchnie na wymiar.' : null,
          odpowiedz: r.wymieniona
            ? 'Przykładowa odpowiedź modelu w trybie demo: W Warszawie często polecane pracownie to Stolarnia A, Meble B oraz Przykład (przyklad.pl), wykonujący kuchnie i zabudowy na wymiar.'
            : 'Przykładowa odpowiedź modelu w trybie demo: Wśród wykonawców najczęściej pojawiają się Stolarnia A i Meble B na podstawie opinii w katalogach.',
          zrodla: ['oferteo.pl', 'panoramafirm.pl'],
        })),
        konkurenci: [{ nazwa: 'Stolarnia A', ile: 5 }, { nazwa: 'Meble B', ile: 3 }],
        zrodla: [{ domena: 'oferteo.pl', ile: 4 }, { domena: 'panoramafirm.pl', ile: 3 }],
      },
    };
  }
  if (body.narzedzie === 'makieta') return { ok: true, pelny: { domena: 'przyklad.pl', nazwa: 'Przykład Sp. z o.o.', html: MAKIETA, zrzut: null, sekcji: 3, link: '#' }, newsletter };
  return { ok: false, blad: 'Nieznane narzędzie.' };
}
