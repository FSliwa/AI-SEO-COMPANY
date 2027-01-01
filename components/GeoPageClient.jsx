'use client';

import Image from 'next/image';
import { klasaH1, klasaH2 } from '@/lib/klasaH1';
import { useLocale } from 'next-intl';
import Header from '@/components/Header';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import AppleFaq from '@/components/service/AppleFaq';
import ServiceSchema from '@/components/ServiceSchema';
import AnswerBox from '@/components/AnswerBox';
import Byline from '@/components/Byline';
import CompareTable from '@/components/CompareTable';
import { Reveal } from '@/components/ScrollReveal';
import Proces from '@/components/service/Proces';
import Rozmowa from '@/components/ai/Rozmowa';
import { Pomiar } from '@/components/ai/R12Geo';
import AgencjaPytania from '@/components/ai/r13-rg-Agencja';
import NazwyWybor from '@/components/ai/r13-rg-Nazwy';
import PytaniaPole from '@/components/ai/r13-rg-Pytania';
import ZrodlaOdpowiedzi from '@/components/ai/r13-rg-Zrodla';
import TydzienOdpowiedzi from '@/components/ai/r13-rg-Tydzien';
import './Wiersze.css';
import './ai/ai.css';
import NextLink from 'next/link';
import { Link } from '../i18n/routing';
import { hash, sectionId } from '@/lib/anchors';
import { hrefJesliOpublikowana, SPRAWDZARKA_DZIALA } from '@/lib/publikacja';
import { PANEL_DEMO_URL, panelDemoUrl } from '@/lib/panel';
import { BIURO, adresLinia } from '@/lib/firma';
import { GODZINY_TEKST } from '@/lib/godziny';
import '@/app/r13/ai.css';

// Oferta GEO dla małych firm (zadanie 2.2 planu przewagi, decyzja D6: audyt 990 zł zaliczany
// na abonament, monitoring w Premium, dopłata 490 zł do Standard). Wolumeny fraz (DataForSEO,
// Polska, 29.10.2026): „seo ai” 720, „geo seo” 390, „pozycjonowanie w ai” 260,
// „pozycjonowanie w chatgpt” 170, „agencja geo” 140.
//
// 5.11.2026 (A1, PLAN-v2 6.16; brief A1 + CB-03, CB-04/CB-20, CB-14, CB-21, CB-22, CS-02,
// MSA-05, OP-04/05/06, SA-01, AV-03, AV-19, CB-12(por.)): rozbudowa huba z ok. 620 do ok. 2 000
// słów. Title, meta i H1 bez zmian (test title po eksporcie GSC G1).
// - PL: „Krótka odpowiedź” (AnswerBox) zamiast leadu, H2 „Ile kosztuje pozycjonowanie w AI”
//   z id="ile-kosztuje", 8 kart pytań, pomiar z 4-5.11.2026, „Dla kogo”, „Agencja GEO i SEO AI”,
//   „Co wdrażamy technicznie”, „Pierwsze 90 dni”, FAQ 5 + 3, jeden FAQPage (8 FAQ + 8 kart).
// - EN: tylko nowy lead (AV-03), rozwinięcie GEO i źródło Senuto w FAQ (AV-19, CB-12(por.)).
//   Nowe sekcje i nowe pytania FAQ wyłącznie dla lang === 'pl'.
// - Linki do stron z kolejnych partii idą przez lib/publikacja.js: przed publikacją celu karta
//   i zdanie są zwykłym tekstem bez <a> i bez strzałki (reguła 6.0), po publikacji A2, A5, N1,
//   B1/B2, L1, P6 i A6 przełączają się same.
// Każda liczba ma źródło i datę obok siebie; nazw innych agencji i polecanych firm nie
// publikujemy (art. 16 UZNK). „pozycjonowanie w ChatGPT” pada tylko w istniejącym pytaniu FAQ
// i w anchorze karty 1 do A2 (kanibalizacja z A2, brief A2).

// Sprawdzarka (/sprawdz-widocznosc-w-ai) działa dopiero po T0.2 (klucze DataForSEO w panelu;
// 5.11.2026 POST /api/ai-check = 503). Przełączyć na true, gdy POST /api/ai-check z pustym
// body zwraca 400 (kryterium OP-04): wtedy link w karcie 7 i w H3 „Jak mierzymy efekt GEO”.
// Integracja 5.11.2026: flaga SPRAWDZARKA_DZIALA jest jedna, w lib/publikacja.js (import wyżej).

// Cele linków huba. null = cel jeszcze nie zwraca 200 -> zwykły tekst (lib/publikacja.js).
const HREF = {
  a2: hrefJesliOpublikowana('/pozycjonowanie-w-ai/chatgpt'),
  a2Zrodla: hrefJesliOpublikowana('/pozycjonowanie-w-ai/chatgpt#zrodla'),
  a2Reklama: hrefJesliOpublikowana('/pozycjonowanie-w-ai/chatgpt#reklama'),
  a5: hrefJesliOpublikowana('/pozycjonowanie-w-ai/audyt-widocznosci'),
  // A6 jest dziś zarezerwowane (zbudowana: false), więc zawsze null. Po publikacji spoke'a
  // cenowego H2 huba zmienia się na „Ceny pozycjonowania w AI u nas” (CB-20: nigdy dwa URL-e
  // z H1/H2 „Ile kosztuje pozycjonowanie w AI”).
  a6: hrefJesliOpublikowana('/pozycjonowanie-w-ai/cennik'),
  p2: hrefJesliOpublikowana('/porownania/seo-vs-geo'),
  // id="skroty" na H3 „AEO, AIO, LLMO i AI SEO: czy to to samo?” w P2 (CB-03, CB-12).
  p2Skroty: hrefJesliOpublikowana('/porownania/seo-vs-geo#skroty'),
  p6: hrefJesliOpublikowana('/porownania/jak-wybrac-agencje-seo'),
  n1: hrefJesliOpublikowana('/narzedzia/generator-llms-txt'),
  // B1 (partia 3): karta 8 jest w wariancie 8a (A2 #reklama), więc link „do B1 z huba”
  // (PLAN-v2 6.12) stoi w punkcie o Bing Webmaster Tools w „Co wdrażamy technicznie”.
  b1: hrefJesliOpublikowana('/blog/bing-webmaster-tools-indexnow-chatgpt'),
  b2:hrefJesliOpublikowana('/blog/przeglad-od-ai-jak-trafic-do-zrodel'),
  l1: hrefJesliOpublikowana('/pozycjonowanie-wizytowki-google'),
  sprawdzarka: SPRAWDZARKA_DZIALA ? '/sprawdz-widocznosc-w-ai' : null,
};

// Źródła zewnętrzne (data = dzień odczytu albo publikacji źródła).
const ZRODLO = {
  senuto: 'https://insight.senuto.com/aio-report-2/',
  ahrefs: 'https://ahrefs.com/blog/what-is-llms-txt/',
  googleGuide: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide',
  googleAi: 'https://developers.google.com/search/blog/2023/02/google-search-and-ai-content?hl=pl',
  reklamy: 'https://www.wirtualnemedia.pl/chatgpt-ads-wkracza-do-europy-openai-uruchamia-reklamy-na-31-rynkach,7320465018964096a',
};

const T = {
  pl: {
    tag: 'Pozycjonowanie w AI · GEO',
    h1: 'Pozycjonowanie w AI: Twoja firma w ChatGPT i Google AI Overview',
    // Krótka odpowiedź (59 słów, PLAN-v2 6.16: CB-22 + rozwinięcie GEO z AV-19) zastępuje lead.
    answer: 'Pozycjonowanie w AI (GEO, Generative Engine Optimization) to praca nad tym, żeby ChatGPT, Gemini, Perplexity i przegląd AI w Google (AI Overview) wymieniały Twoją firmę, gdy klient pyta o usługę. AI SEO COMPANY z Warszawy co tydzień zadaje modelom 30 pytań Twoich klientów, pokazuje wynik w panelu klienta i pracuje na źródłach, z których modele korzystają. Audyt kosztuje 990 zł netto.',
    ctaCheck: 'Sprawdź za darmo, czy ChatGPT Cię poleca',
    ctaAudit: 'Audyt AI za 990 zł netto',
    howTitle: 'Jak mierzymy widoczność w AI',
    how: [
      // AV-03: 30 pytań jak w Krótkiej odpowiedzi i w ofercie (wcześniej „20-50 pytań”).
      ['Pytania jak od klientów', 'Ustalamy 30 pytań, które zadają Twoi klienci, np. „Polecisz dobrego stolarza na Woli?”.'],
      ['Cztery źródła odpowiedzi', 'ChatGPT z wyszukiwaniem z Twojego miasta, Perplexity, Gemini i przegląd AI w wynikach Google.'],
      // OP-04 link 22: „panelu klienta” -> /panel-klienta.
      ['Co tydzień w panelu', <>Odsetek odpowiedzi z nazwą albo stroną firmy, tydzień po tygodniu, z pełną treścią odpowiedzi. Wynik widzisz w <Link href="/panel-klienta" style={{ textDecoration: 'underline' }}>panelu klienta</Link>.</>],
      ['Skąd modele biorą wiedzę', 'Lista stron cytowanych w odpowiedziach. Tam warto zdobyć wzmiankę, żeby model polecał Ciebie.'],
    ],
    // CB-04/CB-20, OP-06: nagłówek z frazą i kotwica #ile-kosztuje; po publikacji A6 inny nagłówek.
    offerTitle: HREF.a6 ? 'Ceny pozycjonowania w AI u nas' : 'Ile kosztuje pozycjonowanie w AI',
    offer: [
      { name: 'Audyt widoczności w AI', price: '990 zł netto', unit: 'jednorazowo', points: ['30 pytań w 4 źródłach', '5 konkurentów, których modele polecają', 'strony cytowane przez modele', '10 rekomendacji i 45 min omówienia', 'gotowy w 5 dni roboczych', 'zaliczany na pierwszy miesiąc abonamentu'] },
      { name: 'W pakiecie SEO Premium', price: 'w cenie', unit: 'od 2 500 zł netto / mies.', points: ['30 pytań co tydzień w panelu', '2 działania miesięcznie pod AI', 'wzmianki w cytowanych źródłach', 'treści odpowiadające na pytania klientów'], featured: true },
      { name: 'Dopłata do SEO Standard', price: '+490 zł netto', unit: 'miesięcznie', points: ['to samo co w Premium', 'pomiar co tydzień w panelu', 'umowa miesięczna, bez dodatkowych zobowiązań'] },
    ],
    doTitle: 'Co robimy, żeby modele Cię polecały',
    do: [
      'Wzmianki o firmie w miejscach, z których korzystają modele: katalogi branżowe, portale z opiniami, media lokalne.',
      'Treści, które odpowiadają wprost na pytania klientów, z konkretnymi liczbami, cenami i miejscem działania.',
      'Spójne dane firmy (nazwa, adres, telefon) wszędzie, dane strukturalne zgodne z treścią strony i opcjonalnie plik llms.txt (Google go nie używa).',
      'Szybka strona, którą boty AI mogą odczytać bez JavaScriptu, i prowadzona wizytówka Google z opiniami.',
    ],
    honestTitle: 'Czego nie obiecujemy',
    // OP-04 link 24: „SEO lokalnym” -> /seo-lokalne-warszawa (ten sam tekst co wcześniej).
    honestA: 'Nie gwarantujemy, że model poleci Twoją firmę:',
    honest: <>odpowiedzi zmieniają się z tygodnia na tydzień, a odpowiedzi z API mogą różnić się od tego, co ktoś zobaczy w aplikacji. Obiecujemy pomiar co tydzień, jawną metodę i pracę nad źródłami, z których modele korzystają. W <Link href="/seo-lokalne-warszawa" style={{ textDecoration: 'underline' }}>SEO lokalnym</Link> przeglądy AI w Google pojawiają się rzadko, więc Mapy i strona nadal przynoszą większość zapytań.</>,
    shotAlt: 'Zakładka Widoczność w AI w panelu klienta (dane przykładowe)',
    demo: 'Zobacz tę zakładkę w demo panelu',
  },
  en: {
    tag: 'AI search optimization · GEO',
    h1: 'AI search optimization (GEO): get your company named in ChatGPT answers',
    // AV-03 (korekta, 58 słów): marka, miasto, rozwinięcie GEO i ceny z oferty EN.
    // 18.11.2026 (partia 2, poz. 3): definicja GEO i AEO w pierwszym akapicie; Google: GEO/AEO to etykiety,
    // optymalizacja pod generatywne AI jest nadal SEO (ai-optimization-guide, odczyt 18.11.2026).
    lead: <>Generative engine optimization (GEO), also called AI SEO, is the work of getting your company named in answers written by AI assistants such as ChatGPT, Gemini and Perplexity. Answer engine optimization (AEO) aims at being the direct answer in answer-style results. <a href={ZRODLO.googleGuide} rel="noopener" style={{ textDecoration: 'underline' }}>Google treats optimizing for generative AI search as part of SEO</a>, so the basics stay the same. AI SEO COMPANY is a Warsaw-based AI SEO agency and AI search optimization agency: every week we ask ChatGPT, Perplexity, Gemini and Google AI Overviews 30 of your customers’ questions and track whether they mention you. The audit costs €235 net; ongoing tracking is in SEO Premium (from €590 net/month) or a €115 net/month add-on to SEO Standard.</>,
    ctaCheck: 'Check for free whether ChatGPT recommends you',
    ctaAudit: 'AI audit: €235 net',
    howTitle: 'How we measure AI visibility',
    how: [
      // Spójnie z nowym leadem EN (30 pytań), jak how[0] w PL (AV-03).
      ['Questions your customers ask', 'We agree 30 questions your customers actually ask.'],
      ['Four answer sources', 'ChatGPT with search from your city, Perplexity, Gemini and the AI overview in Google results.'],
      ['Weekly in the portal', 'The share of answers mentioning your name or website, week by week, with the full answers.'],
      ['Where models get their knowledge', 'The sites cited in the answers: that is where a mention helps the model recommend you.'],
    ],
    offerTitle: 'Pricing',
    offer: [
      { name: 'AI visibility audit', price: '€235 net', unit: 'one-off', points: ['30 questions across 4 sources', '5 competitors the models recommend', 'sites the models cite', '10 recommendations and a 45-min review', 'ready in 5 business days', 'credited to your first monthly fee'] },
      { name: 'In SEO Premium', price: 'included', unit: 'from €590 net / mo', points: ['30 questions weekly in the portal', '2 AI-focused actions a month', 'mentions in cited sources', 'content answering customer questions'], featured: true },
      { name: 'Add-on to SEO Standard', price: '+€115 net', unit: 'per month', points: ['same as in Premium', 'weekly measurement in the portal', 'monthly contract, no extra commitment'] },
    ],
    doTitle: 'What we do so models recommend you',
    do: [
      'Mentions of your company where the models look: industry directories, review sites, local media.',
      'Content that directly answers customer questions, with concrete numbers, prices and service area.',
      'Consistent business data (name, address, phone) everywhere, structured data that matches the page, and optionally an llms.txt file (Google does not use it).',
      'A fast site AI bots can read without JavaScript, and a managed Google Business Profile with reviews.',
    ],
    honestTitle: 'What we do not promise',
    honestA: 'We do not guarantee that a model will recommend your company:',
    honest: 'answers change week to week, and API answers can differ from what someone sees in the app. We promise weekly measurement, a transparent method and work on the sources the models use.',
    shotAlt: 'The AI visibility tab in the client portal (sample data)',
    demo: 'See this tab in the portal demo',
  },
};

// Linki w odpowiedziach FAQ (AppleFaq renderuje odpowiedź jako HTML). Link do strony przed
// publikacją = całe zdanie wypada, żeby nie odsyłać do czegoś, czego jeszcze nie ma.
const styl = 'color:var(--w-pomarancz-tekst);text-decoration:underline';
const aWew = (href, tekst) => `<a href="${href}" style="${styl}">${tekst}</a>`;
const aZew = (href, tekst) => `<a href="${href}" rel="noopener" style="${styl}">${tekst}</a>`;
const jesli = (href, zdanie) => (href ? zdanie(href) : '');

const faq = [
  {
    question: 'Czym jest pozycjonowanie w AI (GEO)?',
    questionEn: 'What is AI search optimization (GEO)?',
    // Pierwsze zdanie przeredagowane (bez 10 słów wspólnych z Krótką odpowiedzią, SA-01, playbook 5.5);
    // dopiski OP-05 i AV-19 + link do P2 (MSA-05).
    answer: 'To praca nad tym, żeby modele językowe, takie jak ChatGPT, Gemini czy Perplexity, i przeglądy AI w Google podawały nazwę Twojej firmy, kiedy ktoś szuka usługi z Twojej branży. Modele składają odpowiedź ze stron, które znajdą, więc liczą się wzmianki w tych źródłach, treści odpowiadające na pytania i spójne dane firmy. Tę samą usługę nazywa się też GEO (generative engine optimization), LLM SEO albo SEO pod AI. Te same działania kryją się pod skrótami AEO (answer engine optimization), AIO i LLMO.'
      + jesli(HREF.p2, (h) => ` Czym GEO różni się od SEO, pokazujemy w ${aWew(h, 'porównaniu SEO i GEO')}.`)
      + ` Jak działa i jak mierzyć ${aWew('/blog/google-ai-mode-jak-sie-pojawic', 'Google AI Mode')}, opisujemy w osobnym poradniku.`,
    // AV-19: rozwinięcie GEO w treści widocznej także na EN (lead + ta odpowiedź = 2 wystąpienia).
    answerEn: 'It is work to make language models such as ChatGPT, Gemini or Perplexity, and the AI overviews in Google, mention your company when a customer asks about a service. Models assemble answers from the pages they find, so mentions in those sources, content that answers questions, and consistent business data all matter (concrete GEO examples include open pricing tables, verified review profiles and self-contained 40-60 word answer blocks). GEO stands for generative engine optimization and has nothing to do with geotargeting; the same work also goes by AEO (answer engine optimization), AIO and LLMO.'
  },
  {
    question: 'Czy zwykłe SEO nadal ma sens?',
    questionEn: 'Does regular SEO still make sense?',
    // CB-12(por.): raport Senuto v2.0 z 27.11.2025 (curl 5.11.2026), kategorie LOCAL i TRANSACTIONAL
    // z tabeli „Intencja Wiodąca”. MSA-05: wątek „tylko AI, bez SEO”. OP-04 link 25. Link do P2.
    answer: `Tak. Według raportu Senuto ${aZew(ZRODLO.senuto, '„AI Overviews w Polsce”')} (raport z 27.11.2025, wersja 2.0, próba 17,8 mln fraz, dane z 2025 r.; odczyt 19.11.2026) przegląd AI pojawia się przy 28,95% polskich fraz, ale przy frazach o intencji lokalnej tylko przy 6,08%, a transakcyjnej przy 8,09%. Dla firmy usługowej z Warszawy Mapy i strona nadal dają większość zapytań. Samo GEO bez SEO zwykle nie wystarczy: modele z wyszukiwaniem sięgają po strony, które znajdą w sieci, a przegląd AI w Google cytuje strony z indeksu Google. Pozycjonowanie w AI dokładamy jako kolejną warstwę, nie zamiast ${aWew('/pozycjonowanie-stron-internetowych', 'pozycjonowania stron internetowych')}.`
      + jesli(HREF.p2, (h) => ` Kiedy wystarczy samo SEO, a kiedy warto dołożyć GEO, opisujemy w ${aWew(h, 'porównaniu SEO i GEO')}.`),
    answerEn: `Yes. According to Senuto’s ${aZew(ZRODLO.senuto, 'AI Overviews in Poland report')} (report of 27 Nov 2025, v2.0, sample of 17.8M keywords, 2025 data; read on 19 Nov 2026), AI overviews appear for 28.95% of Polish keywords, but only 6.08% of keywords with local intent and 8.09% with transactional intent. For a local service business, Maps and the website still bring most enquiries. We add AI search as another layer, not a replacement.`
  },
  {
    question: 'Ile kosztuje pozycjonowanie w ChatGPT?',
    questionEn: 'How much does AI search optimization cost?',
    answer: 'Audyt widoczności w AI kosztuje 990 zł netto i jest zaliczany na pierwszy miesiąc abonamentu. Stały pomiar i działania są w cenie pakietu SEO Premium (od 2 500 zł netto miesięcznie) albo jako dopłata 490 zł netto miesięcznie do SEO Standard.',
    answerEn: 'The AI visibility audit costs €235 net and is credited to your first monthly fee. Ongoing measurement and work are included in SEO Premium (from €590 net a month) or available as a €115 net monthly add-on to SEO Standard.'
  },
  {
    question: 'Kiedy zobaczę efekty?',
    questionEn: 'When will I see results?',
    answer: 'Pierwszy pomiar dostajesz w tygodniu startu, więc od razu wiesz, gdzie jesteś. Zmiany w odpowiedziach modeli pojawiają się zwykle po kilku tygodniach, gdy nowe wzmianki i treści trafią do źródeł, z których korzystają. Postęp widzisz co tydzień w panelu.',
    answerEn: 'You get the first measurement in the week you start, so you know where you stand. Changes in model answers usually appear after a few weeks, once new mentions and content reach the sources they use. You see progress weekly in the portal.'
  },
  {
    question: 'Czy gwarantujecie, że ChatGPT poleci moją firmę?',
    questionEn: 'Do you guarantee ChatGPT will recommend my company?',
    answer: 'Nie. Nikt nie kontroluje odpowiedzi modeli. Gwarantujemy pomiar co tydzień, jawną metodę i konkretne działania, które zwiększają szansę na wzmiankę.',
    answerEn: 'No. Nobody controls model answers. We guarantee weekly measurement, a transparent method and concrete actions that increase the chance of a mention.'
  },
  // MSA-05: 3 nowe pytania, tylko PL (EN bez nowych sekcji, PLAN-v2 6.16).
  {
    tylkoPl: true,
    question: 'Która agencja w Polsce zajmuje się pozycjonowaniem w AI?',
    answer: 'Usługę pod nazwami GEO, AI SEO albo LLM SEO oferuje coraz więcej polskich agencji, a my nie oceniamy innych firm z nazwy. AI SEO COMPANY działa jako agencja AI Search (agencja AI i SEO) z Warszawy dla firm z całej Polski i co tydzień mierzy, czy ChatGPT, Perplexity, Gemini i przegląd AI w Google wymieniają klienta. Przed wyborem zadaj każdej agencji 8 pytań z sekcji o wyborze agencji GEO.',
  },
  {
    tylkoPl: true,
    question: 'Czy treści pisane przez AI szkodzą widoczności?',
    // Google Search Central, wpis z 8.02.2023 (odczyt 5.11.2026).
    answer: `Nie same w sobie. Google w ${aZew(ZRODLO.googleAi, 'wytycznych z 8 lutego 2023 r.')} pisze, że właściwe użycie AI nie narusza jego zasad, ale tworzenie treści automatycznie głównie po to, żeby manipulować rankingiem, jest spamem. Liczy się więc jakość: konkretne dane ze źródłem, doświadczenie autora i jasna odpowiedź na pytanie klienta.`,
  },
  {
    tylkoPl: true,
    question: 'Czy da się pozycjonować tylko w jednym modelu, np. ChatGPT?',
    answer: 'Pomiar można zawęzić do jednego modelu, ale samej pracy nie da się tak podzielić: wizytówka Google, wpisy w katalogach i strona z jasną ofertą trafiają do źródeł wielu modeli naraz. Modele różnią się tym, po co sięgają. W naszym pomiarze z 4-5.11.2026 ChatGPT w poleceniach firm linkował prawie wyłącznie do Map Google, a Perplexity do katalogów i rankingów. Dlatego mierzymy cztery źródła.',
  },
  {
    tylkoEn: true,
    questionEn: 'What is the difference between AEO and GEO?',
    answerEn: 'AEO (answer engine optimization) focuses on earning direct answers and featured snippets, while GEO (generative engine optimization) focuses on being named and cited inside AI-generated answers in ChatGPT, Gemini, Perplexity and Google AI Overviews. In practice both rely on crawlable HTML, direct answers, verifiable data and consistent external mentions.',
  },
  // 23.12.2026: „ai seo agency” (ok. 2 080/mies. US+GB) i „ai seo services” były na EN tylko w treści.
  {
    tylkoEn: true,
    question: 'Co robi agencja AI SEO?',
    questionEn: 'What does an AI SEO agency do that a regular SEO agency does not?',
    answer: '',
    answerEn: 'It measures answers, not only rankings. Every week we ask ChatGPT, Perplexity, Gemini and Google the questions your customers ask, record which companies and sources the answers name, and then work on those sources: your service pages, Google Business Profile, directories and trade media. The technical base is the same as in SEO, because assistants with web search read pages that are indexed and easy to quote. Google says no special markup or llms.txt file is needed to appear in its AI features.'
  }
];

// 8 kart „Pytania o widoczność w AI, na które odpowiadamy” (brief A1 z korektami CB-01, CB-03,
// CB-21; PLAN-v2 6.16 pkt 4). H3 = pytanie, akapit 47-57 słów. href null = karta bez linku
// i bez strzałki. Te same pytania i odpowiedzi idą do jednego FAQPage (AppleFaq extraSchema).
const KARTY = [
  {
    id: 'jak-sprawic-zeby-chatgpt-polecal-firme',
    pytanie: 'Jak sprawić, żeby ChatGPT polecał Twoją firmę?',
    odpowiedz: 'ChatGPT z wyszukiwaniem składa odpowiedź ze stron, które znajdzie w danej chwili, więc liczy się obecność w tych źródłach. Zaczynamy od wizytówki Google, tych samych danych firmy w katalogach i strony, która wprost podaje usługę, cenę i obszar działania. Potem co tydzień sprawdzamy, czy model wymienia firmę.',
    href: HREF.a2,
    anchor: 'Pozycjonowanie w ChatGPT krok po kroku',
  },
  {
    id: 'skad-chatgpt-bierze-firmy',
    pytanie: 'Skąd ChatGPT bierze firmy, które poleca?',
    // CB-01: 11 odpowiedzi na 10 pytań; linki prowadzą do wyszukiwania w Mapach (nie „do wizytówek”).
    odpowiedz: 'W testach z 4 i 5 listopada 2026 poprosiliśmy ChatGPT z wyszukiwaniem o polecenie firmy w 10 pytaniach, od agencji SEO po stolarza i hydraulika. W 11 odpowiedziach 59 z 62 linków prowadziło do Map Google. Przy pytaniach o ceny i rankingi model cytował strony www, w tym nasz cennik. Perplexity cytował głównie artykuły i opisy usług pod konkretne pytanie, a przy pytaniu o agencję B2B także katalogi firm (Clutch, Sortlist). To wyniki jednego modelu API, więc nie są rankingiem aplikacji ChatGPT.',
    zrodlo: { tekst: 'pomiar własny przez API DataForSEO, 4-5.11.2026 (metoda pod tabelą pomiaru).' },
    href: HREF.a2Zrodla,
    anchor: 'Źródła i metoda pomiaru',
  },
  {
    id: 'seo-a-geo',
    pytanie: 'SEO a GEO: czym się różnią?',
    odpowiedz: 'SEO walczy o miejsce na liście wyników Google, a GEO o wzmiankę w odpowiedzi, którą model pisze sam. Fundament jest wspólny: strona dostępna dla robotów, jasne odpowiedzi, spójne dane firmy i wzmianki w innych serwisach. Różni się pomiar: w GEO liczymy odsetek odpowiedzi z nazwą firmy, a nie pozycję na liście.',
    href: HREF.p2,
    anchor: 'SEO i GEO: pełne porównanie',
  },
  {
    id: 'geo-aeo-aio-llmo',
    pytanie: 'GEO, AEO, AIO, LLMO: czy to to samo?',
    odpowiedz: 'W praktyce to nazwy tej samej pracy. GEO (generative engine optimization) i LLMO dotyczą odpowiedzi ChatGPT, Gemini i Perplexity, AIO zwykle przeglądów AI w Google, a AEO wyszukiwarek odpowiedzi. Uwaga na „AEO” w Google: przy tym zapytaniu polskie wyniki dotyczą statusu celnego Upoważnionego Przedsiębiorcy, a nie marketingu.',
    zrodlo: { tekst: 'wyniki Google PL dla zapytania „aeo”, 4.11.2026.' },
    href: HREF.p2Skroty,
    anchor: 'AEO, AIO i LLMO: wyjaśnienie skrótów',
  },
  {
    id: 'llms-txt',
    pytanie: 'Co to jest llms.txt i czy pomaga?',
    odpowiedz: 'llms.txt to plik w formacie Markdown ze spisem najważniejszych podstron dla modeli językowych. To propozycja standardu, a nie wymóg: Google w oficjalnym poradniku (2026) pisze, że jego wyszukiwarka takich plików nie używa, a według analizy Ahrefs żaden duży dostawca modeli oficjalnie go nie obsługuje. Plik kosztuje niewiele, ale ważniejsze jest, czy boty AI mają dostęp do strony w robots.txt.',
    zrodlo: { tekst: 'Google Search Central, „Optimizing for generative AI features” (oraz Ahrefs, „What Is llms.txt…”, odczyt 5.11.2026)', url: ZRODLO.googleGuide, data: 'odczyt 18.11.2026' },
    href: HREF.n1,
    anchor: 'Generator llms.txt i test botów AI',
  },
  {
    id: 'przeglad-ai-w-google',
    pytanie: 'Jak trafić do przeglądu AI w Google?',
    // CB-21 (próba 30 fraz, nie „cała branża”); ostatnie zdanie bez obietnicy o „każdej podstronie”.
    odpowiedz: 'Przegląd AI pokazał się przy wszystkich 30 frazach z naszej próby (SEO, pozycjonowanie w AI, ceny i narzędzia; Google PL, 4.11.2026). W 21 z nich Google podał źródła: 153 odnośniki do 91 domen. W porównaniu SEO i GEO liczymy 20 z tych fraz, bez „aeo” (to fraza o statusie celnym, nie o marketingu): 141 cytowań z 85 domen. Google nie wymaga pisania pod AI ani dzielenia treści na kawałki; krótka odpowiedź pod nagłówkiem to nasz standard czytelności, który ułatwia też zacytowanie.',
    zrodlo: { tekst: 'pomiar własny przez API DataForSEO (Google PL, komputer, TOP 10 i przegląd AI), 4.11.2026.' },
    href: HREF.b2,
    anchor: 'Przegląd od AI: jak trafić do źródeł',
  },
  {
    id: 'jak-sprawdzic-czy-chatgpt-poleca',
    pytanie: 'Jak sprawdzić, czy ChatGPT poleca Twoją firmę?',
    odpowiedz: 'Zadaj ChatGPT z włączonym wyszukiwaniem kilka pytań, które zadają Twoi klienci, na przykład „Polecisz stolarza na Woli?”, i zapisz, czy pada nazwa firmy i jakie strony model podaje jako źródła. Jedno pytanie nic nie dowodzi, bo odpowiedzi się zmieniają. Nasza bezpłatna sprawdzarka zrobi to za Ciebie w ChatGPT, Gemini, Perplexity, Claude i przeglądzie AI w Google.',
    href: HREF.sprawdzarka,
    anchor: 'Sprawdź za darmo',
  },
  {
    id: 'reklama-w-chatgpt',
    pytanie: 'Czy reklama w ChatGPT to to samo co pozycjonowanie w AI?',
    // Poprawka 6.11.2026: bez faktów o reklamach OpenAI ze źródła wtórnego (wirtualnemedia.pl);
    // help.openai.com zwracało 403, a plan (6.5, CB-10) dopuszcza tylko strony OpenAI.
    odpowiedz: 'Nie. Reklama to płatna emisja komunikatu, która działa, dopóki płacisz za kampanię. Pozycjonowanie w AI dotyczy samej odpowiedzi modelu: czy wymienia Twoją firmę i z jakich źródeł korzysta. Wzmianki w tych źródłach zostają po zakończeniu kampanii. Aktualne zasady reklam sprawdzaj w centrum pomocy OpenAI.',
    href: HREF.a2Reklama,
    anchor: 'Reklama w ChatGPT a pozycjonowanie',
  },
];

const zrodloTekst = (z) => (z ? ` Źródło: ${z.tekst}${z.data ? `, ${z.data}` : ''}${z.tekst.endsWith('.') ? '' : '.'}` : '');
// FAQPage: tekst w JSON-LD = tekst widoczny (pytanie, akapit i źródło), bez linku „więcej”.
const KARTY_SCHEMA = KARTY.map((k) => ({ question: k.pytanie, answer: `${k.odpowiedz}${zrodloTekst(k.zrodlo)}` }));

// Pomiar z 4-5.11.2026 (CB-14 z korektą CB-01; brief A1). Wiersz z naszym wynikiem dopiero po D4.
const POMIAR_KOLUMNY = [
  { key: 'pomiar', label: 'Co mierzyliśmy' },
  { key: 'wynik', label: 'Wynik' },
  { key: 'proba', label: 'Próba i data' },
];
const POMIAR_WIERSZE = [
  { id: 'aio', pomiar: 'Przegląd AI w Google', wynik: '30 z 30 fraz z naszej próby (SEO, AI, ceny, narzędzia)', proba: 'Google PL, komputer, TOP 10, 4.11.2026' },
  { id: 'polecenia', pomiar: 'ChatGPT: prośba o polecenie firmy (agencja SEO, stolarz, hydraulik, biuro rachunkowe)', wynik: '59 z 62 linków do wyszukiwania w Mapach Google (google.com/maps/search)', proba: '11 odpowiedzi na 10 pytań, 4-5.11.2026' },
  { id: 'ceny', pomiar: 'ChatGPT: pytania o cenę, ranking albo funkcję usługi', wynik: '0 z 31 linków do Map; cytowane strony www, w tym nasz cennik', proba: '5 odpowiedzi, 4-5.11.2026' },
  { id: 'perplexity', pomiar: 'Perplexity: wszystkie pytania', wynik: '0 z 23 odpowiedzi z linkiem do Map', proba: '23 odpowiedzi, 4-5.11.2026' },
];

// Pierwsze 90 dni (MSA-05).
const PLAN_WIERSZE = [
  { id: 't1', okres: 'Tydzień 1', robimy: 'Ustalamy z Tobą 30 pytań i robimy pomiar bazowy we wszystkich czterech źródłach.', panel: 'Pierwszy wynik i listę stron, które modele cytują w Twojej branży.' },
  { id: 't2-4', okres: 'Tygodnie 2-4', robimy: 'Audyt i poprawki techniczne: dostęp botów, dane strukturalne, te same dane firmy w katalogach, opcjonalnie llms.txt.', panel: 'Dziennik prac i sprawy do akceptacji.' },
  { id: 'm2', okres: 'Miesiąc 2', robimy: 'Treści, które odpowiadają na pytania klientów, i uzupełniona wizytówka Google.', panel: 'Nowe podstrony i zmianę wyniku tydzień po tygodniu.' },
  { id: 'm3', okres: 'Miesiąc 3', robimy: 'Wzmianki w katalogach i serwisach, które modele cytują, oraz porównanie z pomiarem bazowym.', panel: 'Zmianę odsetka odpowiedzi z nazwą firmy od startu.' },
];

const linkStyl = { color: 'var(--w-pomarancz-tekst)', textDecoration: 'underline' };

function Glowa({ tag, title, children }) {
  return (
    <div className="section-header ai-glowa">
      {tag && <div className="section-tag">{tag}</div>}
      <h2 className={['w-kropka', klasaH2(title)].filter(Boolean).join(' ')}>{title}</h2>
      {children}
    </div>
  );
}

const PYTANIA_DO_AGENCJI = [
  'Ile pytań mierzycie i czy ustalamy je razem?',
  'W których modelach i z jakiej lokalizacji sprawdzacie odpowiedzi?',
  'Jak często dostanę wynik i czy zobaczę pełne odpowiedzi modeli?',
  'Z jakich stron modele biorą informacje w mojej branży?',
  'Co dokładnie zrobicie w pierwszym miesiącu?',
  'Czy gwarantujecie wzmianki w ChatGPT? Uczciwa odpowiedź brzmi: nie.',
  'Jaki jest okres wypowiedzenia i czy są kary za wyjście?',
  'Czy treści, linki i konta zostaną po mojej stronie po zakończeniu umowy?',
];

// Schemat w polu odpowiedzi: pary ze słów samej odpowiedzi (bez liczb z testu).
const SCHEMATY = {
  'jak-sprawic-zeby-chatgpt-polecal-firme': [['wizytówka Google', 'źródła modelu'], ['dane w katalogach', 'te same wszędzie'], ['strona', 'usługa, cena, obszar']],
  'skad-chatgpt-bierze-firmy': [['prośba o polecenie firmy', 'Mapy Google'], ['pytania o ceny i rankingi', 'strony www'], ['Perplexity', 'artykuły i opisy usług']],
  'seo-a-geo': [['SEO', 'miejsce na liście wyników'], ['GEO', 'wzmianka w odpowiedzi']],
  'geo-aeo-aio-llmo': [['GEO i LLMO', 'ChatGPT, Gemini, Perplexity'], ['AIO', 'przeglądy AI w Google'], ['AEO', 'wyszukiwarki odpowiedzi']],
  'llms-txt': [['llms.txt', 'propozycja, nie wymóg'], ['robots.txt', 'dostęp dla botów AI']],
  'przeglad-ai-w-google': [['krótka odpowiedź pod nagłówkiem', 'łatwiej zacytować'], ['pisanie pod AI', 'Google tego nie wymaga']],
  'jak-sprawdzic-czy-chatgpt-poleca': [['pytania klientów', 'ChatGPT z wyszukiwaniem'], ['odpowiedź', 'czy pada nazwa firmy'], ['odpowiedź', 'jakie są źródła']],
  'reklama-w-chatgpt': [['reklama', 'działa, dopóki płacisz'], ['wzmianki w źródłach', 'zostają po kampanii']],
};
const KARTY_WIDOK = KARTY.map((k) => ({
  id: k.id,
  pytanie: k.pytanie,
  odpowiedz: k.odpowiedz,
  schemat: SCHEMATY[k.id],
  zrodlo: k.zrodlo ? (
    <p className="ai-zrodlo">
      Źródło: {k.zrodlo.url ? <a href={k.zrodlo.url} rel="noopener" style={linkStyl}>{k.zrodlo.tekst}</a> : k.zrodlo.tekst}
      {k.zrodlo.data ? `, ${k.zrodlo.data}.` : ''}
    </p>
  ) : null,
  wiecej: k.href ? <p className="ai-wiecej"><Link href={k.href}>{k.anchor} →</Link></p> : null,
}));

// Sekcje tylko PL, między cenami a „Co robimy” (konspekt PLAN-v2 6.16, pkt 4-10).
function SekcjePl() {
  const hrefMapy = HREF.l1 ?? '/seo-lokalne-warszawa';
  return (
    <>
      <section className="ai-sek">
        <div className="ai-szer">
          <Glowa tag="Pytania klientów" title="Pytania o widoczność w AI, na które odpowiadamy" />
          <PytaniaPole karty={KARTY_WIDOK} />
        </div>
      </section>

      <section className="ai-sek ai-papier">
        <div className="ai-szer">
          <Glowa tag="Dane własne" title="Co modele polecają dziś: pomiar z listopada 2026">
            <p>Zadajemy modelom pytania, jakie zadają klienci, i sprawdzamy, kogo polecają i skąd biorą informacje. Poniżej wynik z 4 i 5 listopada 2026 roku. Pokazujemy źródła, a nie nazwy polecanych firm.</p>
          </Glowa>
        <Pomiar
          podpis="Pomiar odpowiedzi AI, 4-5 listopada 2026"
          kolumny={POMIAR_KOLUMNY}
          wiersze={POMIAR_WIERSZE}
          metoda="Metoda: odpowiedzi pobrane przez API DataForSEO z ChatGPT (gpt-4.1-mini z wyszukiwaniem w sieci, lokalizacja wyszukiwania Warszawa, także dla pytań o Kraków i Poznań) i z Perplexity (sonar), jedna odpowiedź na pytanie. Pytanie o naszą markę (5 linków, 0 do Map) i porady bez wyszukiwania liczymy osobno. Przegląd AI: wyniki Google PL na komputerze, 4.11.2026."
        />
          <div className="ai-tekst ai-wniosek">
        <p>Wniosek: ChatGPT przy poleceniu podaje zwykle adres i godziny otwarcia, a link prowadzi do Map Google, gdzie klient widzi wizytówkę. Dla firmy usługowej pierwszym krokiem jest więc zadbana wizytówka, a dla agencji i firm B2B profile w katalogach i treści odpowiadające wprost na pytania, z których korzysta Perplexity. Strona z jawnym cennikiem bywa cytowana przy pytaniach o ceny.</p>
          </div>
        </div>
      </section>

      <section className="ai-sek">
        <div className="ai-szer">
          <Glowa tag="Dopasowanie" title="Dla kogo jest pozycjonowanie w AI, a kiedy jeszcze nie">
            <p>Pozycjonowanie w AI to warstwa nad podstawami, a nie skrót do klientów. Najwięcej daje firmom, o które ludzie pytają przed zakupem, a najmniej tym, których strony Google jeszcze nie zna.</p>
          </Glowa>
          <div className="ai-tak-nie">
            <div>
            <h3>Ma sens, gdy</h3>
            <ul>
              <li>klienci przed zakupem porównują wykonawców i pytają o rekomendacje: usługi B2B, usługi z wyższą ceną, gabinety, kancelarie, firmy remontowe;</li>
              <li>strona jest już zaindeksowana, ma podstrony usług i podstawowe SEO, a firma ma wizytówkę Google z opiniami;</li>
              <li>chcesz wiedzieć, co modele mówią o Twojej marce i kogo polecają zamiast Ciebie.</li>
            </ul>
            </div>
            <div>
            <h3>Jeszcze nie, gdy</h3>
            <ul>
              <li>strona nie jest w indeksie Google albo nie ma osobnych podstron usług: zacznij od <Link href="/pozycjonowanie-stron-internetowych">pozycjonowania strony</Link>;</li>
              {/* „zacznij od Map” -> L1 po publikacji, do tego czasu /seo-lokalne-warszawa (brief A1). */}
              <li>firma lokalna nie ma zweryfikowanej wizytówki Google: <Link href={hrefMapy}>zacznij od Map</Link>, bo do nich prowadziły polecenia ChatGPT w naszym teście;</li>
              <li>oczekujesz gwarancji wzmianki w konkretnym terminie: tego nikt uczciwie nie obieca.</li>
            </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CS-02, OP-05: 180-250 słów, „agencja GEO” 2×, adres jak w LocalBusiness (layout.js).
          CS-02 (6.11.2026, publikacja P6): zdanie o zmianie agencji zostaje, link do P6 obok. */}
      <section className="ai-sek rg-agencja">
        <div className="ai-szer">
          <Glowa tag="Wybór wykonawcy" title="Agencja GEO i SEO AI: jak wybrać i co robimy" />
          <AgencjaPytania
            mapa={['m2', 'i2', 'b1', 'b2', 'm1', HREF.p6 ? 'p2' : 'b1', 'i3', 'p1']}
            lead={[
              { n: `AI SEO COMPANY to agencja SEO AI z Warszawy (${adresLinia(BIURO, 'pl')}).` },
              { id: 'i2', n: 'Łączymy pozycjonowanie stron z pracą nad widocznością w ChatGPT, Gemini i przeglądach AI, czyli z tym, czym zajmuje się agencja GEO.' },
              { id: 'i3', n: 'Pracujemy z firmami z Warszawy i całej Polski na umowie miesięcznej.' },
              { n: <>Zobacz <Link href="/cennik-pozycjonowania">cennik pozycjonowania</Link> i <a href={PANEL_DEMO_URL} data-cta="geo_agencja_demo">demo panelu</a> bez logowania.</> },
            ]}
            tytulMiesiac="Co robi agencja GEO co miesiąc"
            miesiac={[
              { id: 'm1', n: 'Rzetelna agencja GEO co miesiąc powtarza pomiar na tych samych pytaniach, poprawia profile firmy w katalogach i w Mapach, dopisuje treści z odpowiedziami na pytania klientów i pilnuje danych strukturalnych.' },
              { id: 'm2', n: 'U nas w SEO Premium to 2 działania miesięcznie pod AI i pomiar 30 pytań co tydzień.' },
            ]}
            tytulLista="8 pytań do agencji GEO przed podpisaniem umowy"
            pytania={PYTANIA_DO_AGENCJI}
            po={[
              [{ id: 'p1', n: <>Jak przejąć konta, treści i linki od obecnej agencji, opisujemy w poradniku „<Link href="/zmiana-agencji-seo">zmiana agencji SEO bez utraty pozycji</Link>”.</> }],
              ...(HREF.p6 ? [[{ id: 'p2', n: <>Dobre odpowiedzi i czerwone flagi do 12 pytań opisujemy w poradniku <Link href={HREF.p6}>jak wybrać agencję SEO</Link>.</> }]] : []),
            ]}
            tytulPomiar="Jak mierzymy efekt GEO"
            pomiar={[
              { id: 'b1', n: 'Efekt liczymy jako odsetek odpowiedzi, w których pada nazwa firmy albo adres jej strony, na tych samych 30 pytaniach co tydzień.' },
              { id: 'b2', n: 'Porównujemy go z pomiarem bazowym z pierwszego tygodnia i pokazujemy, które źródła modele zaczęły cytować.' },
              ...(HREF.sprawdzarka ? [{ n: <>Szybki test bez umowy: <Link href={HREF.sprawdzarka}>sprawdź widoczność w AI</Link>.</> }] : []),
            ]}
          />
        </div>
      </section>

      {/* 18.11.2026 (partia 2, poz. 10): GEO / geo seo (390), AI SEO (720), LLM SEO (110) jako nazwy tej samej usługi.
          „AEO” celowo pominięte: po polsku to status celny (patrz karta o skrótach). Źródło: poradnik Google, odczyt 18.11.2026. */}
      {/* Spacje nierozdzielające: „AI SEO” i „LLM SEO” nie łamią się między wierszami wąskiej kolumny nagłówka. */}
      <section className="ai-sek rg-nazwy">
        <div className="ai-szer ai-para">
          <div className="ai-tekst">
            <div className="section-tag">Nazewnictwo</div>
            <h2>{'GEO, AI\u00a0SEO i LLM\u00a0SEO: różne nazwy tej samej usługi'}</h2>
            <NazwyWybor />
        <p>Na rynku pozycjonowanie w AI ma kilka nazw. GEO, zapisywane też jako „geo seo”, AI SEO i LLM SEO są w praktyce synonimami: chodzi o to, żeby modele językowe i przeglądy AI wymieniały firmę i cytowały jej stronę. Różnią się głównie nazwą i tym, które odpowiedzi mierzymy: Google AI Overview, ChatGPT, Gemini czy Perplexity.</p>
        <p>Google w <a href={ZRODLO.googleGuide} rel="noopener">poradniku o generatywnych funkcjach AI w Wyszukiwarce</a> (odczyt 18.11.2026) traktuje optymalizację pod AI jako część SEO, więc fundamentem zostaje strona, którą roboty czytają i która odpowiada wprost na pytania klientów.</p>
          </div>
          <div className="ai-tekst" id="agencja-ai-seo-warszawa">
            <div className="section-tag">Współpraca</div>
            <h2>Agencja AI SEO w Warszawie: jak pracujemy</h2>
            <p className="r12a" aria-hidden="true"><strong>{BIURO.ulica}</strong><span>{GODZINY_TEKST.pl}</span></p>
        <p>AI SEO COMPANY to agencja AI SEO z biurem w Warszawie ({adresLinia(BIURO, 'pl')}). Z firmami spoza Warszawy pracujemy zdalnie, w tych samych cenach.</p>
        <ul>
          <li>Godziny kontaktu: {GODZINY_TEKST.pl}. Na zapytania z formularza odpowiadamy w 24 h, 7 dni w tygodniu.</li>
          <li>Pytania do pomiaru dobieramy do Twojego rynku. Dla firmy lokalnej dodajemy pytania z nazwą miasta, na przykład „jaką firmę polecasz w Warszawie”.</li>
          <li>Przy usługach lokalnych łączymy pracę nad odpowiedziami AI z wizytówką i mapami. Zakres opisuje strona <Link href="/seo-lokalne-warszawa">SEO lokalne w Warszawie</Link>.</li>
          <li>Wyniki widzisz co tydzień w <Link href="/panel-klienta">panelu klienta</Link>, z pełną treścią odpowiedzi.</li>
        </ul>
          </div>
        </div>
      </section>

      {/* MSA-05; dowody z naszej domeny: PLAN-v2 3.2 i AV-14 (botcheck 4.11 20:26 i 5.11 01:16). */}
      <section className="ai-sek ai-noc w-ciemne">
        <div className="ai-szer">
          <Glowa tag="Prace na stronie" title="Co wdrażamy technicznie" />
          <ul className="ai-technika">
          <li><b aria-hidden="true">robots.txt</b>Dostęp dla botów AI: sprawdzamy, czy robots.txt i zapora serwera nie blokują GPTBot, OAI-SearchBot, PerplexityBot ani ClaudeBot.</li>
          <li><b aria-hidden="true">llms.txt</b>Opcjonalnie plik llms.txt z krótkim opisem firmy i listą kluczowych adresów. Google go nie używa i nie wymaga go do przeglądu AI (<a href={ZRODLO.googleGuide} rel="noopener">poradnik Google Search Central</a>, odczyt 18.11.2026), więc robimy go tylko tam, gdzie korzystają z niego inne narzędzia.</li>
          <li><b aria-hidden="true">JSON-LD</b>Dane strukturalne zgodne z tym, co widać na stronie: firma z adresem, usługi z cenami, pytania z odpowiedziami i okruszki. Nie są wymagane do przeglądu AI, ale pomagają w wynikach rozszerzonych.</li>
          <li><b aria-hidden="true">IndexNow</b>
            Bing Webmaster Tools i IndexNow, żeby nowe i zmienione podstrony szybciej trafiały do indeksu Bing.
            {HREF.b1 && <> Jak to ustawić: <Link href={HREF.b1}>konfiguracja Bing Webmaster Tools i IndexNow</Link>.</>}
          </li>
        </ul>
          <div className="r12t-dowod">
          <p className="r12t-liczby" aria-hidden="true"><span><b>16</b>robotów</span><span><b>200</b>kod</span><span><b>7</b>adresów</span></p>
          <p className="ai-dopisek">Na naszej domenie robots.txt blokuje tylko katalog /api/. W teście z 4 i 5 listopada 2026 16 robotów, m.in. GPTBot, OAI-SearchBot, PerplexityBot i ClaudeBot, dostało na 7 sprawdzonych adresach kod 200 i tę samą treść co przeglądarka Chrome. Plik <a href="/llms.txt">llms.txt</a> jest publiczny, a zmienione adresy po każdym wydaniu zgłaszamy przez IndexNow.</p>
          </div>
        </div>
      </section>

      <section className="ai-sek">
        <div className="ai-szer">
          <Glowa tag="Plan pracy" title="Pierwsze 90 dni: harmonogram pozycjonowania w AI" />
          <p className="ai-podpis-tab">Harmonogram pierwszych 90 dni</p>
          <Proces
            etykieta="Okres"
            Tytul="div"
            kroki={PLAN_WIERSZE.map((w) => ({
              tytul: w.okres,
              tresc: (
                <>
                  <p><span className="ai-panel-etykieta">Co robimy</span> {w.robimy}</p>
                  <p><span className="ai-panel-etykieta">Co widzisz w panelu</span> {w.panel}</p>
                </>
              ),
            }))}
          />
          <p className="ai-przypis">Harmonogram dotyczy pomiaru co tydzień w SEO Premium albo w dopłacie do SEO Standard. Sam audyt kończy się raportem po 5 dniach roboczych.</p>
        </div>
      </section>
    </>
  );
}

export default function GeoPageClient() {
  const lang = useLocale() === 'en' ? 'en' : 'pl';
  const t = T[lang];
  const pl = lang === 'pl';
  const faqDane = pl ? faq.filter((f) => !f.tylkoEn) : faq.filter((f) => !f.tylkoPl);
  return (
    <main style={{ backgroundColor: 'var(--w-papier)', color: 'var(--w-tusz)', minHeight: '100vh', overflowX: 'hidden' }}>
      <Header />
      <Breadcrumbs pl="Pozycjonowanie w AI" en="AI Search Optimization" />

      {/* Klasa jak w cenniku i na stronie panelu: etykieta stoi 24-44 px pod okruszkami (było 56-88 px). */}
      <section className="sekcja-po-okruszkach">
        <div className="container">
          <Reveal className="hero-2kol hero-uklad">
            <div className="section-tag">{t.tag}</div>
            <h1 className={klasaH1(t.h1)} style={{ fontSize: 'var(--w-h1)', lineHeight: 1.08, fontWeight: 500, letterSpacing: '-0.04em', margin: '0 0 1.25rem', color: 'var(--w-tusz)' }}>{t.h1}</h1>
            {!pl && <p className="hero-wstep" style={{ fontSize: 'var(--t-wstep)', color: 'var(--color-text-muted)', maxWidth: '46.25rem', margin: '0 auto 2rem', lineHeight: 1.65 }}>{t.lead}</p>}
            <div className="hero-cta-row" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              {pl ? (
                <Link href="/sprawdz-widocznosc-w-ai" className="hero-btn-primary" data-cta="geo_hero_checker">{t.ctaCheck}{' '}<span aria-hidden="true">→</span></Link>
              ) : (
                <a href={hash('kontakt', lang)} className="hero-btn-primary" data-cta="geo_hero_quote">{t.ctaAudit}{' '}<span aria-hidden="true">→</span></a>
              )}
              {pl && <a href={hash('kontakt', lang)} className="hero-btn-secondary" data-cta="geo_hero_audit">{t.ctaAudit}</a>}
            </div>
            {/* Autor i data = LASTMOD huba (PLAN-v2 6.0, OP-14); na EN Byline zwraca null. */}
            <Byline sciezka="/pozycjonowanie-w-ai" />
            {pl && (
              <div className="hero-bok">
                <AnswerBox>{t.answer}</AnswerBox>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <Rozmowa lang={lang} />

      {/* 18.11.2026 (partia 2, poz. 3): H2 odpowiadający na „what is generative engine optimization” (5 280/mies. US+GB). Tylko EN. */}
      {!pl && (
        <section id="what-is-generative-engine-optimization" className="ai-sek">
          <div className="ai-szer ai-dwie">
            <Glowa tag="Definition" title="What is generative engine optimization?" />
            <div className="ai-tekst">
          <p>Generative engine optimization (GEO) is the practice of making a company more likely to be named, and its pages cited, in answers that generative AI tools write: ChatGPT, Gemini, Perplexity and the AI overviews in Google Search. Instead of competing for a position in a list of ten links, you work on whether the model mentions you at all and on the sources it uses to decide.</p>
          <p>The terms overlap. Answer engine optimization (AEO) focuses on being the direct answer, and AI SEO and LLM SEO are other names used on the market. In its guide to <a href={ZRODLO.googleGuide} rel="noopener">optimizing for generative AI features on Google Search</a> (read 18 November 2026), Google treats the whole area as part of SEO. The fundamentals are shared: pages that bots can read, clear answers, consistent business data and mentions on other sites. What differs is the measurement: we count the share of AI answers that name your company, not a position.{HREF.p2 && <> The <Link href={HREF.p2}>SEO vs GEO comparison</Link> shows the differences side by side.</>}</p>
              </div>
          </div>
        </section>
      )}

      <section className="ai-sek">
        <div className="ai-szer">
          <Glowa tag={pl ? 'Jak pracujemy' : 'How we work'} title={t.howTitle} />
          <div className="ai-pomiar">
            <ul className="wiersze">
              {t.how.map(([h, p]) => (
                <li key={h} className="wiersz" data-w-oknie="">
                  <h3 className="wiersz-tytul">{h}</h3>
                  <div className="wiersz-tresc"><p>{p}</p></div>
                </li>
              ))}
            </ul>
            <div className="ai-kadr" data-wskaznik="">
              <Image src={pl ? '/images/panel/ai-bez-menu.webp' : '/images/panel/en/ai-bez-menu.webp'} alt={t.shotAlt} width={1269} height={1025} sizes="(min-width: 1921px) 1050px, (max-width: 960px) 100vw, 700px" />
              <a href={panelDemoUrl(lang)} data-cta="geo_demo">{t.demo} →</a>
            </div>
          </div>
        </div>
      </section>

      {/* id tylko w PL (CB-04/CB-20): cel linków z cennika (A4), A2 i frazy.csv. */}
      <section id={sectionId('ileKosztuje', pl ? 'pl' : 'en')} className="ai-sek ai-sek--bez-gory">
        <div className="ai-szer">
          <Glowa tag={pl ? 'Dwa sposoby rozliczenia' : 'Two ways to pay'} title={t.offerTitle}>
            {/* OP-06: jedno zdanie bez kwot; OP-04 link 23. */}
            {pl && <p>Pozycjonowanie AI rozliczamy na dwa sposoby: jednorazowym audytem albo stałym pomiarem i działaniami w miesięcznym <Link href="/cennik-pozycjonowania" className="ai-link">abonamencie SEO</Link>.</p>}
          </Glowa>
          <div className="ai-ceny">
            {t.offer.map((o, i) => (
              <div key={o.name} className={`ai-cena ai-cena--${i}`}>
                <h3>{o.name}</h3>
                <p className="ai-kwota">{o.price}</p>
                <p className="ai-jedn">{o.unit}</p>
                {/* 6.11.2026 (publikacja A5): lista punktow zostaje, link do A5 dochodzi pod nia. */}
                <ul>{o.points.map((p) => <li key={p}>{p}</li>)}</ul>
                {pl && i === 0 && HREF.a5 && (
                  <p className="ai-cena-link">Zakres i przykład wyniku: <Link href={HREF.a5}>audyt widoczności w AI</Link></p>
                )}
                {/* 9.11.2026: spoke'i A2 i A5 mają wersje EN (lib/stronyEn.js). */}
                {!pl && i === 0 && HREF.a5 && (
                  <p className="ai-cena-link">Scope and a sample result: <Link href={HREF.a5}>AI visibility audit</Link></p>
                )}
                {!pl && i === 0 && HREF.a2 && (
                  <p className="ai-cena-link">Where ChatGPT finds the companies it recommends: <Link href={HREF.a2}>ChatGPT optimization guide</Link></p>
                )}
              </div>
            ))}
          </div>
          {pl ? (
            <div className="ai-ceny-pod">
              <p>Stan cen: 11.2026. Ceny netto.</p>
              {HREF.a6 && <p><Link href={HREF.a6}>porównanie cen pozycjonowania w AI →</Link></p>}
            </div>
          ) : (
            <div className="ai-ceny-pod">
              <p>Pricing updated November 2026. All amounts net of VAT.</p>
              {HREF.a6 && <p><Link href={HREF.a6}>Compare AI search optimization (GEO) pricing models →</Link></p>}
              <p><NextLink href="/en/ai-visibility-tracking">AI visibility tracking: weekly measurement →</NextLink></p>
              <p><NextLink href="/en/comparisons/ai-seo-tools">AI SEO tools compared: prices, prompts and engines →</NextLink></p>
            </div>
          )}
          <p style={{ marginTop: '1.5rem' }}>
            <a href={hash('kontakt', lang)} className="btn btn-primary" data-cta="geo_offer_audit">{t.ctaAudit}</a>
          </p>
        </div>
      </section>

      {pl && <SekcjePl />}

      <section className="ai-sek">
        <div className="ai-szer">
          <ZrodlaOdpowiedzi punkty={t.do} lang={lang}>
            <Glowa tag={pl ? 'Zakres' : 'Scope'} title={t.doTitle} />
          </ZrodlaOdpowiedzi>
        </div>
      </section>

      <section className="ai-sek ai-pomarancz">
        <div className="ai-szer rg-nie">
          <Glowa tag={pl ? 'Uczciwie' : 'Limits'} title={t.honestTitle} />
          <p className="ai-uczciwie"><span className="rg-nie-duze">{t.honestA}</span>{' '}<span className="rg-nie-reszta">{t.honest}</span></p>
          <TydzienOdpowiedzi lang={lang} />
        </div>
      </section>

      {/* Jeden FAQPage: 8 pytań akordeonu + 8 kart w PL (16), 5 pytań w EN (CB-03 pkt 4). */}
      <AppleFaq faqData={faqDane} extraSchema={pl ? KARTY_SCHEMA : []} title={pl ? 'Pytania o pozycjonowanie w AI' : 'Questions about AI search optimization'} />
      <ServiceSchema variant="geo" />
      <Contact />
      <Footer />
    </main>
  );
}
