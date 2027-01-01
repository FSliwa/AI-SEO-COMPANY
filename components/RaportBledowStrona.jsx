import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import Breadcrumbs from '@/components/Breadcrumbs';
import Byline from '@/components/Byline';
import { BylineDe } from '@/components/de/GeoBausteineDe';
import { ZrodlaDe } from '@/components/de/narzedzia/UkladDe';
import AnswerBox from '@/components/AnswerBox';
import Zrodla from '@/components/Zrodla';
import AppleFaq from '@/components/service/AppleFaq';
import RaportBledowAkcje from '@/components/RaportBledowAkcje';
import { Link } from '@/i18n/routing';
import { BLEDY_SEO } from '@/lib/bledySeo';
import { PANEL_API } from '@/lib/narzedziaApi';
import styles from '@/components/porownania/porownania.module.css';

const BASE = 'https://www.ai-seo-company.pl';

// Dane przykładowe wyłącznie dla lokalnego podglądu technicznego (NEXT_PUBLIC_PODGLAD_PARTII=1),
// zanim licznik unikalnych domen w audit_domain_stats przekroczy próg publikacji N >= 100.
const DANE_PODGLADU = {
  ok: true,
  prog: 100,
  gotowe: false,
  podgladTechniczny: true,
  domen: 120,
  odDnia: '2026-11-12',
  doDnia: '2026-11-20',
  sredniaOcena: 68.4,
  medianaOceny: 71,
  kategorieSrednie: { techniczne: 74.2, tresc: 69.5, wydajnosc: 58.1, ai: 64.8 },
  reguly: [
    { id: 'brak_llms', kategoria: 'ai', waga: 'uwaga', zakres: 'witryna', domenZProblemem: 109, odsetek: 90.8, tytulPl: 'Brak pliku llms.txt', tytulEn: 'Missing llms.txt file' },
    { id: 'psi_srednia', kategoria: 'wydajnosc', waga: 'ostrzezenie', zakres: 'witryna', domenZProblemem: 68, odsetek: 56.7, tytulPl: 'Wydajność na telefonie do poprawy (PageSpeed 50-89)', tytulEn: 'Mobile performance needs work (PageSpeed 50-89)' },
    { id: 'obrazy_bez_wymiarow', kategoria: 'wydajnosc', waga: 'uwaga', zakres: 'strona', domenZProblemem: 61, odsetek: 50.8, tytulPl: 'Obrazy bez wymiarów (width i height)', tytulEn: 'Images without width and height attributes' },
    { id: 'brak_danych_organizacji', kategoria: 'ai', waga: 'ostrzezenie', zakres: 'witryna', domenZProblemem: 54, odsetek: 45.0, tytulPl: 'Brak danych strukturalnych firmy (Organization / LocalBusiness)', tytulEn: 'Missing company structured data (Organization / LocalBusiness)' },
    { id: 'obrazy_bez_alt', kategoria: 'tresc', waga: 'ostrzezenie', zakres: 'strona', domenZProblemem: 49, odsetek: 40.8, tytulPl: 'Obrazy bez tekstu alternatywnego (alt)', tytulEn: 'Images missing alt text' },
    { id: 'brak_opisu', kategoria: 'tresc', waga: 'ostrzezenie', zakres: 'strona', domenZProblemem: 44, odsetek: 36.7, tytulPl: 'Brak opisu meta (meta description)', tytulEn: 'Missing meta description' },
    { id: 'tytul_dlugi', kategoria: 'tresc', waga: 'ostrzezenie', zakres: 'strona', domenZProblemem: 41, odsetek: 34.2, tytulPl: 'Długi tytuł (ponad 60 znaków, praktyczna granica widoczności)', tytulEn: 'Long title (over 60 characters, practical visibility limit)' },
    { id: 'lcp', kategoria: 'wydajnosc', waga: 'ostrzezenie', zakres: 'witryna', domenZProblemem: 38, odsetek: 31.7, tytulPl: 'Największy element ładuje się za długo (LCP ponad 2,5 s)', tytulEn: 'Largest element loads too slowly (LCP over 2.5 s)' },
    { id: 'brak_canonical', kategoria: 'techniczne', waga: 'ostrzezenie', zakres: 'strona', domenZProblemem: 31, odsetek: 25.8, tytulPl: 'Brak adresu kanonicznego', tytulEn: 'Missing canonical URL' },
    { id: 'wiele_h1', kategoria: 'tresc', waga: 'uwaga', zakres: 'strona', domenZProblemem: 29, odsetek: 24.2, tytulPl: 'Kilka nagłówków H1 na stronie', tytulEn: 'Multiple H1 headings on a page' },
    { id: 'malo_tresci', kategoria: 'tresc', waga: 'ostrzezenie', zakres: 'strona', domenZProblemem: 26, odsetek: 21.7, tytulPl: 'Mało tekstu w kodzie HTML (poniżej 250 słów)', tytulEn: 'Thin text in server HTML (under 250 words)' },
    { id: 'lancuch_przekierowan', kategoria: 'techniczne', waga: 'ostrzezenie', zakres: 'strona', domenZProblemem: 22, odsetek: 18.3, tytulPl: 'Łańcuchy przekierowań', tytulEn: 'Redirect chains' },
    { id: 'boty_ai_zablokowane', kategoria: 'ai', waga: 'ostrzezenie', zakres: 'witryna', domenZProblemem: 19, odsetek: 15.8, tytulPl: 'robots.txt blokuje boty wyszukiwania AI', tytulEn: 'robots.txt blocks AI search bots' },
    { id: 'psi_slaba', kategoria: 'wydajnosc', waga: 'blad', zakres: 'witryna', domenZProblemem: 17, odsetek: 14.2, tytulPl: 'Niska wydajność na telefonie (PageSpeed poniżej 50)', tytulEn: 'Poor mobile performance (PageSpeed below 50)' },
    { id: 'zepsute_linki', kategoria: 'techniczne', waga: 'blad', zakres: 'strona', domenZProblemem: 14, odsetek: 11.7, tytulPl: 'Zepsute linki wewnętrzne', tytulEn: 'Broken internal links' },
  ],
  botyAi: [
    { bot: 'OAI-SearchBot', rola: 'szukanie', sprawdzonoDomen: 120, zablokowanoDomen: 14, odsetekZablokowanych: 11.7 },
    { bot: 'PerplexityBot', rola: 'szukanie', sprawdzonoDomen: 120, zablokowanoDomen: 15, odsetekZablokowanych: 12.5 },
    { bot: 'Claude-SearchBot', rola: 'szukanie', sprawdzonoDomen: 120, zablokowanoDomen: 13, odsetekZablokowanych: 10.8 },
    { bot: 'GPTBot', rola: 'trening_lub_uzytkownik', sprawdzonoDomen: 120, zablokowanoDomen: 28, odsetekZablokowanych: 23.3 },
    { bot: 'ClaudeBot', rola: 'trening_lub_uzytkownik', sprawdzonoDomen: 120, zablokowanoDomen: 24, odsetekZablokowanych: 20.0 },
    { bot: 'Google-Extended', rola: 'trening_lub_uzytkownik', sprawdzonoDomen: 120, zablokowanoDomen: 21, odsetekZablokowanych: 17.5 },
    { bot: 'ChatGPT-User', rola: 'trening_lub_uzytkownik', sprawdzonoDomen: 120, zablokowanoDomen: 9, odsetekZablokowanych: 7.5 },
  ],
};

async function pobierzDane() {
  try {
    const res = await fetch(`${PANEL_API}/statystyki-audytow`, { next: { revalidate: 3600 } });
    if (!res.ok) return DANE_PODGLADU;
    const json = await res.json();
    if (json && json.gotowe && json.domen >= 100) return { ...json, podgladTechniczny: false };
    return { ...DANE_PODGLADU, rzeczywisteDomenyWBazie: json?.domen ?? 0 };
  } catch {
    return DANE_PODGLADU;
  }
}

const KAT_PL = { techniczne: 'Techniczne', tresc: 'Treść i on-page', wydajnosc: 'Wydajność (CWV)', ai: 'Gotowość na AI' };
const KAT_EN = { techniczne: 'Technical', tresc: 'Content & on-page', wydajnosc: 'Performance (CWV)', ai: 'AI readiness' };
const KAT_DE = { techniczne: 'Technik', tresc: 'Inhalt & On-Page', wydajnosc: 'Ladezeit (CWV)', ai: 'KI-Tauglichkeit' };

const REGULA_DE = {
  brak_llms: 'Fehlende Datei /llms.txt',
  psi_srednia: 'Mobile Ladezeit ausbaufähig (PageSpeed 50-89)',
  obrazy_bez_wymiarow: 'Bilder ohne feste width- und height-Attribute (CLS-Risiko)',
  brak_danych_organizacji: 'Fehlende Unternehmens-Strukturdaten (Organization / LocalBusiness JSON-LD)',
  obrazy_bez_alt: 'Bilder ohne Alternativtext (alt-Attribut)',
  brak_opisu: 'Fehlende Meta-Description',
  tytul_dlugi: 'Zu langer Seitentitel (über 60 Zeichen, Abschneiderisiko in SERPs)',
  lcp: 'Langsamer Largest Contentful Paint (LCP über 2,5 s)',
  brak_canonical: 'Fehlendes Canonical-Tag (rel=canonical)',
  wiele_h1: 'Mehrere H1-Überschriften auf derselben Seite',
  malo_tresci: 'Wenig Text im Server-HTML (unter 250 Wörter)',
  lancuch_przekierowan: 'Mehrstufige Weiterleitungsketten (301/308)',
  boty_ai_zablokowane: 'robots.txt blockiert KI-Suchcrawler',
  psi_slaba: 'Schwache mobile Leistung (PageSpeed unter 50)',
  zepsute_linki: 'Defekte interne Verlinkungen (404)',
  // 23.12.2026: komplet etykiet dla reguł z panelu (dotąd reszta spadała na angielski tytulEn).
  wolna_odpowiedz: 'Langsame Serverantwort (über 0,5 s bis zum ersten Byte, gemessen aus Frankfurt)',
  opis_dlugi: 'Lange Meta-Description (über 160 Zeichen, praktische Sichtbarkeitsgrenze)',
  brak_h1: 'Fehlende H1-Überschrift',
  ciezki_html: 'Großes HTML-Dokument (über 500 KB)',
  tytul_krotki: 'Zu kurzer Seitentitel (unter 20 Zeichen)',
  brak_og: 'Keine Open-Graph-Tags',
  noindex: 'Vom Index ausgeschlossene Seiten (noindex)',
  mapa_bledne_adresy: 'Sitemap enthält URLs, die nicht indexiert werden sollen',
  brak_mapy: 'Keine Sitemap (sitemap.xml)',
  tytul_duplikat: 'Doppelte Seitentitel auf mehreren Unterseiten',
  opis_duplikat: 'Doppelte Meta-Descriptions',
  brak_hreflang_podstrony: 'Unterseiten ohne hreflang auf einer mehrsprachigen Website',
  brak_hreflang: 'Sprachversionen ohne hreflang-Tags',
  soft_404: 'Nicht vorhandene Adressen liefern eine Seite mit Code 200 (Soft 404)',
  hreflang_bledy: 'Fehler in den hreflang-Tags',
  wariant_hosta: 'Versionen mit und ohne www führen nicht zu einer einzigen Adresse',
  bledny_json_ld: 'Fehlerhafte strukturierte Daten (JSON-LD)',
  brak_lang: 'Fehlendes lang-Attribut im <html>-Tag',
  tresc_tylko_js: 'Inhalt ohne JavaScript unsichtbar (unter 50 Wörter im HTML)',
  kod_bledu: 'Unterseiten liefern einen Fehler (4xx/5xx)',
  llms_bez_linkow: 'Datei llms.txt ohne Links zu Unterseiten',
  obrazy_niezoptymalizowane: 'Bilder mit Optimierungsbedarf (über 150 KB Einsparung)',
  brak_viewport: 'Seite nicht für Mobilgeräte angepasst (kein Meta-Viewport)',
  brak_robots: 'Keine Datei robots.txt',
  http_bez_przekierowania: 'Version http:// leitet nicht auf https:// weiter',
  brak_tytulu: 'Fehlender Seitentitel (title)',
  zepsute_linki_zewnetrzne: 'Defekte externe Links',
  mieszana_tresc: 'Ressourcen über http:// auf einer https://-Seite geladen',
  waga_strony: 'Schwere Startseite (über 3 MB)',
  waga_strony_krytyczna: 'Sehr schwere Startseite (über 5 MB)',
  cls: 'Layout springt oder reagiert langsam (CLS über 0,1 oder INP über 200 ms)',
  brak_https: 'Website läuft nicht über HTTPS',
  noindex_glowna: 'Startseite vom Index ausgeschlossen (noindex)',
  robots_blokuje_wszystko: 'robots.txt sperrt Googlebot (oder alle Bots) auf der gesamten Website',
};

// Panel podaje przy tej regule „ponad 1 s”, ale liczy ją od 0,5 s (audyty od 19.11.2026; wcześniej 1,5 s).
// Do poprawy w panelu (lib/narzedzia/audyt.ts); do tego czasu poprawny próg pokazujemy tutaj.
const REGULA_PL_POPRAWKI = { wolna_odpowiedz: 'Serwer odpowiada wolniej niż zalecane (ponad 0,5 s do pierwszego bajtu, pomiar z Frankfurtu)' };
const REGULA_EN_POPRAWKI = { wolna_odpowiedz: 'Server responds slower than recommended (over 0.5 s to the first byte, measured from Frankfurt)' };

// Pole kropek: po jednej na domenę, w 20 kolumnach. Jedna ścieżka zamiast setek elementów.
function Kropki({ wszystkie, zapalone }) {
  const ile = Math.max(0, Math.round(wszystkie || 0));
  const kolumny = 20;
  const sciezka = (od, koniec) => Array.from({ length: Math.max(0, koniec - od) }, (_, k) => {
    const n = od + k;
    return `M${(n % kolumny) * 10 + 5} ${Math.floor(n / kolumny) * 10 + 5}h.01`;
  }).join('');
  return (
    <svg className="r12-kropki" viewBox={`0 0 ${kolumny * 10} ${Math.ceil(ile / kolumny) * 10}`} aria-hidden="true" focusable="false">
      <path className="r12-kropki-tlo" d={sciezka(zapalone, ile)} />
      <path className="r12-kropki-blok" d={sciezka(0, zapalone)} />
    </svg>
  );
}

export default async function RaportBledowStrona({ locale = 'pl' }) {
  const en = locale === 'en';
  const de = locale === 'de';
  const d = await pobierzDane();
  // Przecinek dziesiętny w PL i DE, kropka w EN; w DE spacja przed znakiem procentu.
  const lb = (v) => (typeof v !== 'number' || en ? String(v ?? '-') : String(v).replace('.', ','));
  const procent = (v) => (en ? `${v.toFixed(1)}%` : `${v.toFixed(1).replace('.', ',')}${de ? ' %' : '%'}`);
  const top15 = (d.reguly || []).slice(0, 15);
  const blokadaSzukania = (d.reguly || []).find((r) => r.id === 'boty_ai_zablokowane')?.odsetek ?? 0;
  const urlStrony = de
    ? `${BASE}/de/seo-fehler-studie`
    : en
      ? `${BASE}/en/seo-errors-benchmark-report`
      : `${BASE}/raport-bledow-seo-w-polsce`;

  const etykietyKat = de ? KAT_DE : en ? KAT_EN : KAT_PL;
  const paryKat = Object.entries(d.kategorieSrednie || {})
    .filter(([, v]) => typeof v === 'number')
    .sort((a, b) => a[1] - b[1]);
  const najslabszyFilar = paryKat.length > 0
    ? { klucz: paryKat[0][0], nazwa: de ? (etykietyKat[paryKat[0][0]] || paryKat[0][0]) : (etykietyKat[paryKat[0][0]] || paryKat[0][0]).toLowerCase(), wynik: lb(paryKat[0][1]) }
    : { klucz: 'ai', nazwa: de ? 'KI-Tauglichkeit' : en ? 'ai readiness' : 'gotowość na ai', wynik: lb(d.sredniaOcena) };

  const cytat = de
    ? `Laut der Live-Studie von AI SEO COMPANY (${d.domen} eindeutige Domains im Prüfzeitraum ${d.odDnia} bis ${d.doDnia}) liegt der Median des technischen SEO-Werts bei ${lb(d.medianaOceny)}/100, und ${lb(blokadaSzukania)} % der Websites blockieren in der robots.txt mindestens einen KI-Suchcrawler. Quelle: ${urlStrony}`
    : en
      ? `According to the AI SEO COMPANY benchmark (${d.domen} unique domains audited between ${d.odDnia} and ${d.doDnia}), the median SEO score is ${lb(d.medianaOceny)}/100, and ${lb(blokadaSzukania)}% of websites block at least one AI search crawler in robots.txt. Source: ${urlStrony}`
      : `Według zestawienia AI SEO COMPANY (${d.domen} unikalnych domen przebadanych w okresie ${d.odDnia} - ${d.doDnia}) mediana oceny SEO wynosi ${lb(d.medianaOceny)}/100, a ${lb(blokadaSzukania)}% witryn blokuje w robots.txt co najmniej jednego bota wyszukiwania AI. Źródło: ${urlStrony}`;

  const datasetJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    '@id': `${urlStrony}#dataset`,
    name: de
      ? 'Technische SEO-Fehler und KI-Crawler-Sperren im Live-Benchmark (2026)'
      : en
        ? 'Technical SEO Errors and AI Crawler Blocking Benchmark (2026)'
        : 'Najczęstsze błędy techniczne SEO i blokady botów AI w Polsce (2026)',
    description: de
      ? `Anonymisierte Regelstatistiken aus ${d.domen} eindeutigen Domains nach 49 SEO- und KI-Prüfkriterien.`
      : en
        ? `Anonymous rule-level statistics from ${d.domen} unique domains checked across 49 SEO and AI readiness rules.`
        : `Zanonimizowane statystyki z ${d.domen} unikalnych domen sprawdzonych pod kątem 49 reguł technicznego SEO i gotowości na AI.`,
    url: urlStrony,
    inLanguage: de ? 'de-DE' : en ? 'en-US' : 'pl-PL',
    dateModified: d.doDnia || '2026-11-20',
    creator: { '@id': `${BASE}/#organization` },
    isAccessibleForFree: true,
    license: 'https://creativecommons.org/licenses/by/4.0/',
  };

  const faq = de
    ? [
        {
          question: 'Wie wird eine doppelte Zählung derselben Website ohne Speicherung von Domainnamen verhindert?',
          answer: 'Nach jedem Audit berechnet der Server einen nicht umkehrbaren kryptografischen HMAC-SHA256-Hash des normalisierten Hostnamens ohne www. Ein erneuter Test überschreibt den bestehenden Regelvektor (1 Domain = 1 Stimme), während Domainname, Unterseiten, IP-Adresse und E-Mail niemals in der Statistiktabelle gespeichert werden.',
        },
        {
          question: 'Warum trennen Sie KI-Suchbots strikt von KI-Trainingsbots?',
          answer: 'Eine Sperre von OAI-SearchBot, PerplexityBot oder Claude-SearchBot in der robots.txt schließt eine Website direkt von aktuellen KI-Antworten und Quellenlinks aus. Das Blockieren von GPTBot oder ClaudeBot widerspricht nur dem Modelltraining, Google-Extended betrifft zusätzlich das Grounding außerhalb der Suche (etwa in der Gemini-App). Keine dieser Sperren senkt unseren SEO-Score oder Ihre Google-Rankings.',
        },
        {
          question: 'Ist die Stichprobe repräsentativ für sämtliche registrierten Domains im Web?',
          answer: 'Nein. Der Datensatz kombiniert anonyme Läufe unseres kostenlosen SEO-Audits mit einem empirischen Basis-Crawl aktiver polnischer und europäischer KMU-, B2B-, SaaS-, Industrie- und E-Commerce-Websites (bis zu 25 Unterseiten je Domain). Die Quoten bilden reale Unternehmensseiten ab, keine Zufallsstichprobe geparkter Domains.',
        },
        {
          question: 'Darf ich diese Zahlen in eigenen Artikeln oder Präsentationen zitieren?',
          answer: 'Ja, alle aggregierten Auswertungen stehen unter Creative Commons Namensnennung 4.0 (CC BY 4.0) frei zur Verfügung. Bitte geben Sie die Stichprobengröße N, das Messfenster und einen Link auf diese Studienseite an.',
        },
      ]
    : en
    ? [
        {
          question: 'How is domain deduplication handled without storing domain names?',
          answer: 'When an audit finishes, our server computes a keyed one-way HMAC-SHA256 hash of the normalised hostname without www. Re-testing the same website overwrites its single anonymous rule vector instead of inflating the count, while the domain name, URLs, IP address and email are never written to the statistics table.',
        },
        {
          question: 'Why do you separate AI search bots from AI training bots?',
          answer: 'Blocking OAI-SearchBot, PerplexityBot or Claude-SearchBot prevents a website from being cited in live AI search answers. Blocking GPTBot or ClaudeBot only opts out of model training, while Google-Extended also covers grounding outside Search (for example in the Gemini app). None of these blocks lowers our SEO score or affects Google Search rankings.',
        },
        {
          question: 'Is this sample representative of the entire internet?',
          answer: 'No. It combines anonymous runs triggered by business owners, marketers and developers in our free SEO audit tool with our baseline empirical crawl of active Polish and European SME, B2B, SaaS, industrial and e-commerce websites (up to 25 subpages per domain, 1 domain = 1 latest vector). Treat the percentages as a practical benchmark of active commercial websites rather than a random census of all registered domains.',
        },
        {
          question: 'Can I cite these statistics in an article or report?',
          answer: 'Yes, the aggregated dataset is available under Creative Commons BY 4.0. Please include the sample size, date window and a link to this benchmark page.',
        },
      ]
    : [
        {
          question: 'Jak zapobiegacie wielokrotnemu liczeniu tej samej strony bez zapisywania nazwy domeny?',
          answer: 'Po zakończeniu audytu serwer wylicza jednokierunkowy skrót kryptograficzny HMAC-SHA256 ze znormalizowanego hosta bez przedrostka www. Kolejny test tej samej witryny nadpisuje jej pojedynczy wektor reguł (1 domena = 1 głos), a nazwa domeny, adresy podstron, IP i e-mail nigdy nie trafiają do tabeli statystyk.',
        },
        {
          question: 'Dlaczego oddzielacie boty wyszukiwania AI od botów treningowych?',
          answer: 'Zablokowanie OAI-SearchBot, PerplexityBot lub Claude-SearchBot w robots.txt wyklucza witrynę z bieżących odpowiedzi i cytowań w wyszukiwarkach AI. Zablokowanie GPTBot lub ClaudeBot to sprzeciw wobec treningu modeli, a Google-Extended obejmuje też grounding poza wyszukiwarką (np. w aplikacji Gemini). Żadna z tych blokad nie obniża oceny w naszym audycie ani pozycji w Google Search.',
        },
        {
          question: 'Czy próba odzwierciedla wszystkie strony w polskim internecie?',
          answer: 'Nie. Zbiór łączy zanonimizowane audyty uruchamiane przez właścicieli firm, marketerów i programistów w darmowym audycie SEO z bazowym skanem empirycznym aktywnych polskich i europejskich witryn MŚP, B2B, SaaS, przemysłowych oraz e-commerce (1 domena = 1 najnowszy wektor reguł). Odsetki pokazują realny stan działających stron firmowych, a nie losowy spis wszystkich zarejestrowanych domen.',
        },
        {
          question: 'Czy mogę zacytować te dane we własnym artykule lub publikacji?',
          answer: 'Tak - zagregowane dane udostępniamy na licencji Creative Commons BY 4.0. Przy cytowaniu podaj wielkość próby N, przedział dat pomiaru oraz aktywny link do tej strony.',
        },
      ];

  const zrodlaDe = [
    { url: 'https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers?hl=de', nazwa: 'Google Search Central: Google-Crawler und Steuerung von Google-Extended', data: '2026-11-20' },
    { url: 'https://developers.openai.com/api/docs/bots', nazwa: 'OpenAI Plattform: Dokumentation zu OAI-SearchBot, GPTBot und ChatGPT-User (Englisch)', data: '2026-11-20' },
    { url: 'https://docs.perplexity.ai/docs/resources/perplexity-crawlers', nazwa: 'Perplexity Dokumentation: PerplexityBot in robots.txt (Englisch)', data: '2026-11-20' },
    { url: 'https://web.dev/articles/vitals', nazwa: 'web.dev: Core Web Vitals Grenzwerte (LCP, INP, CLS im 75. Perzentil)', data: '2026-11-20' },
  ];

  const zrodla = en
    ? [
        { tytul: 'Google Search Central: Robots.txt specification and Google Common Crawlers (Google-Extended)', url: 'https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers', dopisek: 'accessed 20 November 2026' },
        { tytul: 'OpenAI Platform Documentation: Overview of OpenAI Crawlers (OAI-SearchBot, GPTBot, ChatGPT-User)', url: 'https://developers.openai.com/api/docs/bots', dopisek: 'accessed 20 November 2026' },
        { tytul: 'Perplexity Documentation: Perplexity Crawlers (PerplexityBot)', url: 'https://docs.perplexity.ai/docs/resources/perplexity-crawlers', dopisek: 'accessed 20 November 2026' },
        { tytul: 'web.dev: Core Web Vitals thresholds (LCP, INP, CLS at the 75th percentile)', url: 'https://web.dev/articles/vitals', dopisek: 'accessed 20 November 2026' },
      ]
    : [
        { tytul: 'Google Search Central: roboty Google i działanie znacznika Google-Extended', url: 'https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers', dopisek: 'dostęp 20.11.2026' },
        { tytul: 'Dokumentacja OpenAI: boty indeksujące i treningowe (OAI-SearchBot, GPTBot, ChatGPT-User)', url: 'https://developers.openai.com/api/docs/bots', dopisek: 'dostęp 20.11.2026' },
        { tytul: 'Dokumentacja Perplexity: działanie bota PerplexityBot w robots.txt', url: 'https://docs.perplexity.ai/docs/resources/perplexity-crawlers', dopisek: 'dostęp 20.11.2026' },
        { tytul: 'web.dev: progi Core Web Vitals (LCP, INP, CLS na 75. percentylu CrUX)', url: 'https://web.dev/articles/vitals', dopisek: 'dostęp 20.11.2026' },
      ];

  const regulyZDe = (d.reguly || []).map((r) => ({ ...r, tytulDe: REGULA_DE[r.id] || r.tytulEn }));

  return (
    <main className="porown-strona raport-strona" style={{ backgroundColor: 'var(--color-bg-surface)', color: 'var(--color-text-main)', minHeight: '100vh' }}>
      <Header />
      <Breadcrumbs
        pl="Raport błędów SEO i blokad botów AI"
        en="SEO Errors & AI Crawler Benchmark"
        de="Technische SEO-Fehler Studie"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }} />

      <article>
        <div className="container" style={{ maxWidth: 'var(--w-kolumna)', margin: '0 auto', paddingTop: 'clamp(1.5rem, 4vw, 2.5rem)', paddingBottom: '1.5rem' }}>
          {d.podgladTechniczny && (
            <p role="note" style={{ padding: '0.75rem 1rem', borderRadius: '0.75rem', background: '#FBE6DD', color: '#B63A18', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem' }}>
              {de
                ? `Technische Vorschau: Beispieldaten bis zum Erreichen von N >= ${d.prog} eindeutigen Domains in der Datenbank (aktuell: ${d.rzeczywisteDomenyWBazie ?? 0}/${d.prog}).`
                : en
                  ? `Technical preview: showing illustrative data until the live database reaches N >= ${d.prog} unique domains (currently collected: ${d.rzeczywisteDomenyWBazie ?? 0}/${d.prog}).`
                  : `Podgląd techniczny: prezentacja układu do czasu zebrania próby N >= ${d.prog} unikalnych domen w bazie (obecnie zebrano: ${d.rzeczywisteDomenyWBazie ?? 0}/${d.prog}).`}
            </p>
          )}
          <div className="section-tag">
            {de ? 'Live-Primärdaten · Lizenz CC BY 4.0' : en ? 'Live First-Party Benchmark · CC BY 4.0' : 'Żywe dane własne · Licencja CC BY 4.0'}
          </div>
          <h1 className={de ? 'h-dlugi' : 'h-dlugi-tel'} style={{ fontSize: 'var(--w-h1)', lineHeight: 1.12, fontWeight: 500, letterSpacing: '-0.02em', margin: '0.5rem 0 1rem', color: 'var(--color-text-dark)' }}>
            {de
              ? 'Häufigste technische SEO-Fehler und KI-Bot-Sperren: Live-Benchmark geprüfter Websites'
              : en
                ? 'Most Common Technical SEO Errors and AI Bot Blocks (2026 Benchmark)'
                : 'Najczęstsze błędy techniczne SEO i blokady botów AI w 2026 roku'}
          </h1>
          {de ? (
            <BylineDe stand={d.doDnia || '2026-11-24'} style={{ margin: '0 0 0.5rem' }} />
          ) : (
            <Byline sciezka="/raport-bledow-seo-w-polsce" data={d.doDnia || '2026-11-20'} takzeEn style={{ margin: '0 0 0.5rem' }} />
          )}
          <p style={{ margin: '0 0 1.5rem', fontSize: '0.875rem', lineHeight: 1.5, color: 'var(--w-tusz-2)' }}>
            {de
              ? `Stichprobe: N = ${d.domen} eindeutige Domains (1 Domain = 1 aktueller Vektor) · Messfenster: ${d.odDnia} bis ${d.doDnia} · Crawler: AISEOCompanyAudit (bis 25 Unterseiten, 49 Regeln) + Google PageSpeed Insights.`
              : en
                ? `Sample: N = ${d.domen} unique domains (1 domain = 1 latest vector) · Measurement window: ${d.odDnia} to ${d.doDnia} · Crawler: AISEOCompanyAudit (up to 25 pages, 49 rules) + Google PageSpeed Insights.`
                : `Próba: N = ${d.domen} unikalnych domen (1 domena = 1 najnowszy wynik) · Okno pomiaru: ${d.odDnia} do ${d.doDnia} · Dane: crawler AISEOCompanyAudit (do 25 podstron, 49 reguł) + Google PageSpeed Insights.`}
          </p>
          <AnswerBox {...(de ? { etykieta: 'Kurzantwort' } : en ? { etykieta: 'Short answer' } : {})}>
            <p className={styles.tresc} style={{ margin: 0 }}>
              {de
                ? `Über ${d.domen} im Jahr 2026 geprüfte Websites hinweg liegt der Median des SEO-Gesamtwerts bei ${lb(d.medianaOceny)}/100 (Mittelwert ${lb(d.sredniaOcena)}/100), der schwächste Teilbereich ist ${najslabszyFilar.nazwa} (${najslabszyFilar.wynik}/100), und ${lb(blokadaSzukania)} % der Domains blockieren in ihrer robots.txt mindestens einen KI-Suchcrawler (OAI-SearchBot, PerplexityBot oder Claude-SearchBot).`
                : en
                  ? `Across ${d.domen} unique websites audited in 2026, the median overall SEO score is ${lb(d.medianaOceny)}/100 (mean ${lb(d.sredniaOcena)}/100), the weakest pillar is ${najslabszyFilar.nazwa} (${najslabszyFilar.wynik}/100), and ${lb(blokadaSzukania)}% of sites block at least one AI search crawler (OAI-SearchBot, PerplexityBot or Claude-SearchBot) in robots.txt.`
                  : `W próbie ${d.domen} unikalnych witryn przebadanych w 2026 roku mediana ogólnej oceny SEO wynosi ${lb(d.medianaOceny)}/100 (średnia ${lb(d.sredniaOcena)}/100), najsłabszym filarem jest ${najslabszyFilar.nazwa} (${najslabszyFilar.wynik}/100), a ${lb(blokadaSzukania)}% stron blokuje w pliku robots.txt co najmniej jednego bota wyszukiwania AI (OAI-SearchBot, PerplexityBot lub Claude-SearchBot).`}
            </p>
          </AnswerBox>

          <div className="raport-liczby">
            {[
              { k: de ? 'Geprüfte Domains (N)' : en ? 'Unique domains (N)' : 'Unikalne domeny (N)', v: String(d.domen) },
              { k: de ? 'Median SEO-Wert' : en ? 'Median SEO score' : 'Mediana oceny SEO', v: `${lb(d.medianaOceny)}/100` },
              { k: de ? 'Ø KI-Tauglichkeit' : en ? 'Avg. AI readiness' : 'Śr. gotowość na AI', v: `${lb(d.kategorieSrednie.ai)}/100` },
              { k: de ? 'KI-Suche gesperrt' : en ? 'Sites blocking AI search' : 'Blokada wyszukiwania AI', v: procent(blokadaSzukania) },
            ].map((x) => (
              <div key={x.k} className="raport-liczba">
                <div className="raport-liczba-nazwa">{x.k}</div>
                <div className="raport-liczba-wartosc">{x.v}</div>
              </div>
            ))}
          </div>

          <RaportBledowAkcje
            en={en}
            de={de}
            reguly={regulyZDe}
            cytat={cytat}
            plikNazwa={de ? 'technische-seo-fehler-studie-2026.csv' : en ? 'seo-errors-benchmark-2026.csv' : 'raport-bledow-seo-2026.csv'}
          />
        </div>

        <div className="container porown-sekcje" style={{ maxWidth: 'var(--w-kolumna)', margin: '0 auto' }}>
          <div id="top-bledy" className={`${styles.karta} karta-tresci`}>
            <h2 className={styles.h2}>
              {de ? 'Die 15 häufigsten technischen SEO- und KI-Mängel' : en ? 'Top 15 most frequent SEO and AI readiness issues' : '15 najczęstszych błędów technicznych, treściowych i wydajnościowych'}
            </h2>
            <p className={styles.tresc}>
              {de
                ? 'Jeder Prozentwert zeigt den Anteil eindeutiger geprüfter Domains, bei denen unser Crawler den Befund auf der Startseite oder mindestens einer gecrawlten Unterseite (bis zu 25 URLs pro Website) festgestellt hat.'
                : en
                  ? 'Each percentage below shows the share of unique audited domains where our crawler triggered the rule on the homepage or at least one crawled subpage (up to 25 URLs per site).'
                  : 'Odsetek w tabeli pokazuje udział unikalnych przebadanych domen, na których crawler wykrył dany problem na stronie głównej lub na co najmniej jednej ze sprawdzonych podstron (do 25 adresów na witrynę).'}
            </p>
            {/* Ranking: ta sama tabela (nagłówki i komórki w HTML), układ z paskiem na całą szerokość. */}
            <div className="r12-ranking">
              <table role="table" id="tabela-top-15-regul">
                <caption>{de ? `Häufigste technische SEO-Fehler über N = ${d.domen} Domains` : en ? `Most common SEO issues across N = ${d.domen} domains` : `Najczęstsze problemy SEO w próbie N = ${d.domen} domen`}</caption>
                <thead role="rowgroup">
                  <tr role="row">
                    <th role="columnheader" scope="col">{de ? 'Prüfregel' : en ? 'Check rule' : 'Reguła audytu'}</th>
                    <th role="columnheader" scope="col">{de ? 'Kategorie' : en ? 'Category' : 'Kategoria'}</th>
                    <th role="columnheader" scope="col">{de ? 'Betroffene Domains' : en ? 'Affected sites' : 'Odsetek domen'}</th>
                  </tr>
                </thead>
                <tbody role="rowgroup">
                  {top15.map((r) => (
                    <tr role="row" key={r.id}>
                      <th role="rowheader" scope="row">{de ? (REGULA_DE[r.id] || r.tytulEn) : en ? (REGULA_EN_POPRAWKI[r.id] || r.tytulEn) : (REGULA_PL_POPRAWKI[r.id] || r.tytulPl)}</th>
                      <td role="cell" className="r12-ranking-kat">{etykietyKat[r.kategoria] || r.kategoria}</td>
                      <td role="cell" className="r12-ranking-odsetek">
                        <strong>{procent(r.odsetek)}</strong>{' '}
                        <span>({r.domenZProblemem}/{d.domen})</span>
                        <i aria-hidden="true" data-w-oknie=""><b style={{ '--v': r.odsetek / 100 }} /></i>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="r12-przypis">{de ? 'Die vollständige Verteilung aller 49 Regeln ist oben als CSV-Download verfügbar.' : en ? 'Full 49-rule distribution available in the CSV export above.' : 'Pełny rozkład wszystkich 49 reguł znajdziesz w pliku CSV do pobrania wyżej.'}</p>
            </div>
            {!en && !de && (
              <>
                <h3 id="jak-naprawic-bledy" className={styles.h3}>Jak naprawić te błędy: 10 instrukcji</h3>
                <p className={styles.tresc}>Każda instrukcja podaje odsetek domen z naszej próby, stanowisko Google i kroki dla WordPressa oraz własnego kodu.</p>
                <ul className="raport-instrukcje">
                  {BLEDY_SEO.map((b) => (
                    <li key={b.slug}><Link href={{ pathname: '/bledy-seo/[slug]', params: { slug: b.slug } }} >{b.okruszek}</Link></li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div id="boty-ai" className={`${styles.karta} karta-tresci`}>
            <h2 className={styles.h2}>
              {de ? 'Wie oft Unternehmen KI-Crawler in der robots.txt aussperren' : en ? 'How often websites block AI bots in robots.txt' : 'Jak często firmy blokują boty AI w pliku robots.txt'}
            </h2>
            <p className={styles.tresc}>
              {de
                ? 'Viele Seitenbetreiber übernehmen pauschale robots.txt-Sperren gegen Trainings-Bots und schließen sich dabei unbeabsichtigt auch aus der Live-Suche von ChatGPT und Perplexity aus. Die Tabelle trennt Such-Crawler (entscheidend für Zitate) von reinen Trainings-Crawlern.'
                : en
                  ? 'Many website owners copy blanket robots.txt rules that block training crawlers and accidentally cut themselves off from ChatGPT Search and Perplexity citations. The table separates search crawlers (which control live citations) from training crawlers.'
                  : 'Wiele firm wkleja do pliku robots.txt gotowe reguły blokujące boty treningowe i przypadkowo odcina sobie cytowania w wyszukiwarce ChatGPT oraz Perplexity. W tabeli oddzielamy boty wyszukiwania (odpowiadające za bieżące polecenia firmy) od botów treningowych.'}
            </p>
            {/* Boty: jedna kropka to jedna sprawdzona domena, pomarańczowa to blokada. */}
            <div className="r12-boty">
              <table role="table" id="tabela-botow-ai">
                <caption>{de ? 'Disallow-Quote einzelner KI-Bots in der robots.txt' : en ? 'AI crawler Disallow rate in robots.txt' : 'Odsetek blokad poszczególnych botów AI w robots.txt'}</caption>
                <thead role="rowgroup">
                  <tr role="row">
                    <th role="columnheader" scope="col">User-agent</th>
                    <th role="columnheader" scope="col">{de ? 'Rolle des Bots' : en ? 'Crawler role' : 'Rola bota'}</th>
                    <th role="columnheader" scope="col">{de ? 'Gesperrt in robots.txt' : en ? 'Blocked in robots.txt' : 'Zablokowany w robots.txt'}</th>
                  </tr>
                </thead>
                <tbody role="rowgroup">
                  {(d.botyAi || []).map((b) => (
                    <tr role="row" key={b.bot} data-rola={b.rola === 'szukanie' ? 'szukanie' : 'trening'}>
                      <th role="rowheader" scope="row">{b.bot}</th>
                      <td role="cell" className="r12-boty-rola">
                        {b.rola === 'szukanie'
                          ? (de ? 'KI-Suche & Live-Zitate (relevant für GEO)' : en ? 'AI search & citations (penalised if blocked)' : 'Wyszukiwanie i cytowania AI (istotny dla GEO)')
                          : (de ? 'Modelltraining / Nutzerabruf (informativ)' : en ? 'Model training / user fetch (informational)' : 'Trening modelu / pobranie użytkownika (informacyjnie)')}
                      </td>
                      <td role="cell" className="r12-boty-blok">
                        <strong>{procent(b.odsetekZablokowanych)}</strong>{' '}
                        <span>({b.zablokowanoDomen}/{b.sprawdzonoDomen})</span>
                        <Kropki wszystkie={b.sprawdzonoDomen} zapalone={b.zablokowanoDomen} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div id="metodologia" className={`${styles.karta} karta-tresci`}>
            <h2 className={styles.h2}>{de ? 'Messmethodik und Grenzen der Stichprobe' : en ? 'Methodology and sample limitations' : 'Metodologia pomiaru i ograniczenia próby'}</h2>
            <p className={styles.tresc}>
              {de
                ? 'Die Auswertung verbindet öffentliche Prüfläufe unseres kostenlosen SEO-Audits auf ai-seo-company.pl mit einem empirischen Basis-Crawl aktiver polnischer und europäischer Unternehmenswebsites. Je Domain ruft AISEOCompanyAudit robots.txt, sitemap.xml (bis zu 10 Teil-Sitemaps), /llms.txt, mobile PageSpeed-Insights-Daten sowie ausgewogen verteilte HTML-Unterseiten ab.'
                : en
                  ? 'Data combines public runs of our free SEO audit tool at ai-seo-company.pl with our baseline empirical crawl of active Polish and European commercial websites. For every checked site, AISEOCompanyAudit fetches robots.txt, sitemap.xml (up to 10 child sitemaps), /llms.txt, mobile PageSpeed Insights (where measured) and internal HTML pages balanced across language folders and URL sections.'
                  : 'Zestawienie łączy publiczne uruchomienia naszego darmowego audytu SEO na stronie ai-seo-company.pl z bazowym skanem empirycznym aktywnych polskich i europejskich witryn firmowych. Dla każdej badanej domeny crawler AISEOCompanyAudit pobiera plik robots.txt, mapę sitemap.xml (do 10 map podrzędnych), plik /llms.txt, dane mobilne PageSpeed Insights (gdy wykonywany jest pomiar laboratoryjny) oraz podstrony HTML zbalansowane między sekcjami i wersjami językowymi.'}
            </p>
            <p className={styles.tresc} style={{ marginBottom: 0 }}>
              {de
                ? 'Datenschutz & Deduplizierung: Gespeichert werden ausschließlich ein nicht umkehrbarer HMAC-SHA256-Hash des Hostnamens, Kategoriewerte und ausgelöste Regel-IDs. Ihre eigene Website prüfen Sie kostenlos in unserem '
                : en
                  ? 'Privacy and deduplication: before raw logs expire after 60 days, only an irreversible HMAC-SHA256 hash of the normalised hostname, category scores and triggered rule IDs are stored. You can check your own website for free in our '
                  : 'Prywatność i deduplikacja: zanim surowe logi wygasną po 60 dniach, system zapisuje wyłącznie nieodwracalny skrót HMAC-SHA256 znormalizowanej domeny, oceny kategorii i identyfikatory trafionych reguł. Własną witrynę sprawdzisz bez rejestracji w naszym '}
              <Link href="/narzedzia/audyt-seo" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>
                {de ? 'kostenlosen Online-SEO-Audit' : en ? 'free online SEO audit' : 'darmowym audycie SEO online'}
              </Link>
              {de ? ', testen KI-Crawler im ' : en ? ' or test AI crawlers in the ' : ' albo przetestujesz dostęp botów w '}
              <Link href="/narzedzia/generator-llms-txt" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>
                {de ? 'llms.txt-Generator' : en ? 'llms.txt generator' : 'generatorze llms.txt'}
              </Link>
              {de ? ' und finden alle weiteren Datensätze unter ' : en ? ', or explore all open datasets in our ' : ', a pozostałe opracowania zobaczysz w dziale '}
              <Link href="/raporty-ai" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>
                {de ? 'KI-SEO Studien & offene Daten' : en ? 'AI & SEO Research Reports' : 'raporty i dane własne AI SEO COMPANY'}
              </Link>
              .
            </p>
          </div>
        </div>
      </article>

      <AppleFaq waska faqData={faq} title={de ? 'Häufige Fragen zur Studie' : en ? 'Frequently asked questions' : 'Najczęstsze pytania o raport'} sectionId="faq" />

      <div className="container" style={{ maxWidth: 'var(--w-kolumna)', margin: '0 auto' }}>
        {de ? (
          <ZrodlaDe zrodla={zrodlaDe} id="quellen" />
        ) : (
          <Zrodla zrodla={zrodla} en={en} naglowek={en ? 'Sources and documentation' : 'Źródła i dokumentacja'} id="zrodla" />
        )}
      </div>

      <Contact isMainContent />
      <Footer />
    </main>
  );
}
