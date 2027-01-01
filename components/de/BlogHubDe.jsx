// Deutscher Blog-Hub (/de/blog) fuer alle veroeffentlichten DACH-Praxisratgeber (Gruppe de-blog).
// Serverkomponente analog zu components/de/VergleicheHubDe.jsx mit CollectionPage + ItemList JSON-LD,
// AnswerBox ("Kurzantwort"), thematischer Gruppierung, Verweisen auf /de/tools und /de/vergleiche sowie AppleFaq.

import NextLink from 'next/link';
import { klasaH1, klasaH2 } from '@/lib/klasaH1';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import Breadcrumbs from '@/components/Breadcrumbs';
import AnswerBox from '@/components/AnswerBox';
import AppleFaq from '@/components/service/AppleFaq';
import { BylineDe, faqFuerAppleFaq } from '@/components/de/GeoBausteineDe';
import { STRONY_DE, hrefDe, urlDe, wpisDe } from '@/lib/stronyDe';
import Figura from '@/components/Figura';
import { figuraWpisu } from '@/lib/figuraWpisu';
import kosm from '@/components/KosmetykaSekcji.module.css';
import styles from '@/components/porownania/porownania.module.css';

const BASE = 'https://www.ai-seo-company.pl';
const KLUCZ = '/blog';
// Barwa pola z rysunkiem: jedna na grupę tematyczną.
const MOTYWY = ['noc', 'pomarancz', 'brzoskwinia'];

const THEMEN_GRUPPEN = [
  {
    id: 'technisches-seo-cwv',
    titel: 'Technisches SEO & CWV',
    beschreibung: 'Crawling, Indexierung, Statuscodes, Canonical-Signale und die offiziellen Grenzwerte der Core Web Vitals (LCP, INP, CLS) im 75. Perzentil.',
  },
  {
    id: 'ki-suche-tools',
    titel: 'KI-Suche & Tools',
    beschreibung: 'Sinnvoller Einsatz von KI-Werkzeugen im SEO-Alltag, Grenzen automatisierter Texterstellung und Schutz vor Googles Spam-Richtlinien.',
  },
  {
    id: 'strategie-content-linkaufbau',
    titel: 'Strategie, Content & Linkaufbau',
    beschreibung: 'Systematische Konkurrenz- und Content-Gap-Analysen, nachhaltiger B2B-Linkaufbau sowie echte Zeitachsen und Daten aus der Google Search Console.',
  },
  {
    id: 'lokales-seo-ux-analytics',
    titel: 'Lokales SEO, UX & Analytics',
    beschreibung: 'Nutzbarkeit und Conversion von B2B-Websites, sauberes GA4-Event-Tracking mit Consent Mode v2 und dauerhafter Aufbau echter Google-Bewertungen.',
  },
];

const ARTIKEL_META_DE = {
  '/blog/technical-seo-audit-checklist': {
    gruppe: 'technisches-seo-cwv',
    lesezeit: '11 Min. Lesezeit',
    stand: '2026-11-22',
    standLabel: '22.11.2026',
  },
  '/blog/core-web-vitals-a-pozycje-google': {
    gruppe: 'technisches-seo-cwv',
    lesezeit: '8 Min. Lesezeit',
    stand: '2026-11-19',
    standLabel: '19.11.2026',
  },
  '/blog/tag-kanoniczny-seo-jak-wdrozyc-w-2026': {
    gruppe: 'technisches-seo-cwv',
    lesezeit: '7 Min. Lesezeit',
    stand: '2026-11-19',
    standLabel: '19.11.2026',
  },
  '/blog/ki-fuer-seo': {
    gruppe: 'ki-suche-tools',
    lesezeit: '9 Min. Lesezeit',
    stand: '2026-11-22',
    standLabel: '22.11.2026',
  },
  '/blog/jak-zoptymalizowac-strone-pod-google-ai-overviews': {
    gruppe: 'ki-suche-tools',
    lesezeit: '11 Min. Lesezeit',
    stand: '2026-11-24',
    standLabel: '24.11.2026',
  },
  '/blog/google-ai-mode-jak-sie-pojawic': {
    gruppe: 'ki-suche-tools',
    lesezeit: '9 Min. Lesezeit',
    stand: '2026-11-24',
    standLabel: '24.11.2026',
  },
  '/blog/reklamy-w-chatgpt': {
    gruppe: 'ki-suche-tools',
    lesezeit: '9 Min. Lesezeit',
    stand: '2026-11-24',
    standLabel: '24.11.2026',
  },
  '/blog/bing-webmaster-tools-indexnow-chatgpt': {
    gruppe: 'technisches-seo-cwv',
    lesezeit: '10 Min. Lesezeit',
    stand: '2026-11-24',
    standLabel: '24.11.2026',
  },
  '/blog/analiza-konkurencji-seo-przewodnik': {
    gruppe: 'strategie-content-linkaufbau',
    lesezeit: '10 Min. Lesezeit',
    stand: '2026-11-22',
    standLabel: '22.11.2026',
  },
  '/blog/content-gap-analysis': {
    gruppe: 'strategie-content-linkaufbau',
    lesezeit: '11 Min. Lesezeit',
    stand: '2026-11-22',
    standLabel: '22.11.2026',
  },
  '/blog/link-building-b2b-dla-marketerow-strategie-i-checklista': {
    gruppe: 'strategie-content-linkaufbau',
    lesezeit: '10 Min. Lesezeit',
    stand: '2026-11-22',
    standLabel: '22.11.2026',
  },
  '/blog/wyniki-wdrozen-seo-2026': {
    gruppe: 'strategie-content-linkaufbau',
    lesezeit: '8 Min. Lesezeit',
    stand: '2026-11-22',
    standLabel: '22.11.2026',
  },
  '/blog/how-long-does-seo-take': {
    gruppe: 'strategie-content-linkaufbau',
    lesezeit: '9 Min. Lesezeit',
    stand: '2026-11-22',
    standLabel: '22.11.2026',
  },
  '/blog/audyt-ux-strony': {
    gruppe: 'lokales-seo-ux-analytics',
    lesezeit: '10 Min. Lesezeit',
    stand: '2026-11-22',
    standLabel: '22.11.2026',
  },
  '/blog/jak-pozyskiwac-opinie-google-poradnik': {
    gruppe: 'lokales-seo-ux-analytics',
    lesezeit: '8 Min. Lesezeit',
    stand: '2026-11-22',
    standLabel: '22.11.2026',
  },
  '/blog/konfiguracja-zdarzen-gtm-ga4-poradnik': {
    gruppe: 'lokales-seo-ux-analytics',
    lesezeit: '9 Min. Lesezeit',
    stand: '2026-11-22',
    standLabel: '22.11.2026',
  },
};

const FAQ_BLOG_DE = [
  {
    id: 'fuer-wen-ist-der-seo-blog',
    question: 'Für wen sind die Leitfäden im deutschen SEO Blog geschrieben?',
    answer: 'Alle Artikel richten sich an Geschäftsführer, Marketing-Leitungen und Inhouse-SEO-Teams im B2B-Mittelstand sowie im DACH-Raum. Statt oberflächlicher Allgemeinplätze finden Sie konkrete Prüfkriterien, Schwellenwerte, Schritt-für-Schritt-Workflows und dokumentierte Messdaten für Ihre tägliche Umsetzung.',
  },
  {
    id: 'woher-stammen-daten-und-quellen',
    question: 'Auf welchen Quellen und Messdaten basieren die Artikel?',
    answer: 'Jeder Beitrag verknüpft offizielle Primärdokumentation von Google Search Central, web.dev, Schema.org und W3C mit unseren eigenen Messreihen - etwa aus der Google Search Console, dem Common-Crawl-Linkgraphen, PageSpeed-Medianläufen oder strukturierten Marktstudien mit offenem Abrufdatum.',
  },
  {
    id: 'wie-haengen-blog-tools-und-vergleiche-zusammen',
    question: 'Wie ergänzen sich Blog-Artikel, kostenlose Tools und SEO-Vergleiche?',
    answer: 'Die Blog-Ratgeber erklären Methodik, Grenzwerte und Umsetzung im Detail. Passend dazu bieten unsere kostenlosen Online-Tools und PDF-Vorlagen unter /de/tools direkte Live-Checks und Arbeitsblätter, während die Vergleichsseiten unter /de/vergleiche kaufmännische Entscheidungen zu Agenturwahl, SEA, GEO und CMS abdecken.',
  },
  {
    id: 'wie-oft-werden-leitfaeden-aktualisiert',
    question: 'Wie oft werden bestehende Ratgeber auf Aktualität geprüft?',
    answer: 'Wir überprüfen sämtliche technischen Schwellenwerte, Google-Richtlinien und Tool-Verweise fortlaufend sowie nach relevanten Änderungen in der Google Search Central Dokumentation. Jeder Beitrag weist oben im Kopfbereich transparent das jeweilige Aktualisierungsdatum aus.',
  },
];

export default function BlogHubDe() {
  const wpis = wpisDe(KLUCZ) || {
    tytul: 'SEO Blog: Ratgeber zu B2B SEO, Technik & KI-Suche',
    h1: 'SEO Blog: Praxis-Ratgeber für SEO, Technik und KI-Suche',
    opis: 'SEO Blog von AI SEO COMPANY: fundierte Ratgeber zu technischem SEO, Core Web Vitals, Linkaufbau, GA4, Google Unternehmensprofil und KI-Sichtbarkeit.',
  };
  const hubUrl = urlDe(KLUCZ) || `${BASE}/de/blog`;

  const alleArtikel = Object.entries(STRONY_DE)
    .filter(([k, w]) => w.grupa === 'de-blog' && k !== '/blog' && Boolean(hrefDe(k)));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${hubUrl}#webpage`,
    url: hubUrl,
    name: wpis.tytul,
    description: wpis.opis,
    inLanguage: 'de-DE',
    isPartOf: { '@id': `${BASE}/#website` },
    publisher: { '@id': `${BASE}/#organization` },
    datePublished: '2026-11-19',
    dateModified: '2026-11-22',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: alleArtikel.length,
      itemListElement: alleArtikel.map(([k, w], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: urlDe(k) || `${BASE}${hrefDe(k)}`,
        name: w.h1,
      })),
    },
  };

  const gruppenMitArtikeln = THEMEN_GRUPPEN.map((g) => ({
    ...g,
    artikel: alleArtikel.filter(([k]) => (ARTIKEL_META_DE[k]?.gruppe || 'strategie-content-linkaufbau') === g.id),
  })).filter((g) => g.artikel.length > 0);

  return (
    <main className="porown-strona hub-strona" style={{ backgroundColor: 'var(--w-papier)', color: 'var(--w-tusz)', minHeight: '100vh' }}>
      <Header />
      <Breadcrumbs pl="Blog" en="Blog" de="Blog" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="container hub-glowa hub-hero">
        <div>
          <div className="section-tag">SEO Blog ({alleArtikel.length} Praxis-Ratgeber)</div>
          <h1 className={klasaH1(wpis.h1)} lang="de">{wpis.h1}</h1>
          <BylineDe stand="2026-11-22" style={{ margin: '1rem 0 0' }} />
        </div>
        <div className="hub-hero-bok">
          <p lang="de" className="hub-lead">
          Alle Leitfäden sind aus der täglichen Projektarbeit unseres Teams entstanden: mit überprüfbaren Zahlen aus der Google Search Console, klaren Abnahmekriterien für Entwicklung und Redaktion sowie sauber getrennten Empfehlungen für klassische Google-Rankings und Zitate in KI-Antworten.
          </p>
        </div>
        <div className="hub-kurz">
          <AnswerBox etykieta="Kurzantwort">
          <p lang="de" style={{ margin: 0 }}>
            Im deutschen SEO Blog von AI SEO COMPANY finden B2B-Unternehmen {alleArtikel.length} praxiserprobte Leitfäden zu technischem SEO, Core Web Vitals, Konkurrenz- und Content-Gap-Analysen, White-Hat-Linkaufbau, UX, GA4 und KI-Suche. Jeder Beitrag liefert klare Schwellenwerte, dokumentierte Primärquellen und direkte Verknüpfungen zu kostenlosen Prüfwerkzeugen.
          </p>
          </AnswerBox>
        </div>
        <nav className={`${kosm.pasekSkrotow} hub-skroty`} aria-label="Themenbereiche im SEO Blog">
          {gruppenMitArtikeln.map((g) => (
            <a key={g.id} href={`#${g.id}`} className={kosm.pigulkaSkrotu}>
              <span>{g.titel}</span>
              <span className={kosm.pigulkaKod}>{g.artikel.length}</span>
            </a>
          ))}
          <a href="#faq" className={kosm.pigulkaSkrotu}>Häufige Fragen</a>
        </nav>
      </div>

      <div className="container hub-porownan">
        {gruppenMitArtikeln.map((gruppe) => (
          <div key={gruppe.id} id={gruppe.id} className="hub-grupa" role="region" aria-labelledby={`${gruppe.id}-h2`} style={{ scrollMarginTop: '6.875rem' }}>
            <div className="hub-grupa-glowa">
              <h2 id={`${gruppe.id}-h2`} lang="de" className={['hub-grupa-nazwa', klasaH2(gruppe.titel)].filter(Boolean).join(' ')}>{gruppe.titel}</h2>
              <p lang="de" className="hub-grupa-opis">{gruppe.beschreibung}</p>
            </div>
            <ul className="wpisy r12-spis r12-spis--de">
              {gruppe.artikel.map(([k, w]) => {
                const meta = ARTIKEL_META_DE[k] || {
                  lesezeit: '9 Min. Lesezeit',
                  stand: '2026-11-22',
                  standLabel: '22.11.2026',
                };
                return (
                  <li key={k} className="wpis r12-wpis">
                    <span className="wpis-miniatura" data-motyw={MOTYWY[THEMEN_GRUPPEN.findIndex((g) => g.id === gruppe.id) % MOTYWY.length]}><Figura nazwa={figuraWpisu(k)} /></span>
                    <div className="wpis-srodek">
                      <h3 className="wpis-tytul" lang="de"><NextLink href={hrefDe(k)}>{w.h1}</NextLink></h3>
                      <p className="r12-wpis-opis" lang="de">{w.opis}</p>
                      <p className="r12-wpis-meta">{gruppe.titel} · {`${meta.lesezeit} · Stand: `}<time data-lastmod="pomin" dateTime={meta.stand}>{meta.standLabel}</time></p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div id="werkzeuge-und-vergleiche" className="hub-pas hub-pas--noc" role="region" aria-labelledby="werkzeuge-und-vergleiche-h2">
        <div className="container">
          <h2 id="werkzeuge-und-vergleiche-h2" lang="de" className="hub-h2 h-dlugi">
            Direkt weiterarbeiten: Kostenlose SEO-Tools &amp; Entscheidungsvergleiche
          </h2>
          <p lang="de" className={styles.tresc}>
            Alle Methoden aus unseren Ratgebern lassen sich ohne Registrierung an Ihrer eigenen Domain gegenprüfen oder für Budget- und Systementscheidungen vertiefen:
          </p>
          <ul lang="de" className={styles.tresc}>
            <li>
              <NextLink href="/de/tools">Kostenlose SEO-Tools &amp; PDF-Vorlagen</NextLink>: 13 interaktive Online-Prüfer (SEO-Audit nach 49 Regeln, KI-Sichtbarkeit in ChatGPT, KI-Crawler-Test, Core-Web-Vitals-Vergleich, ROI-Rechner in Euro) sowie druckfertige Checklisten und Arbeitsblätter.
            </li>
            <li>
              <NextLink href="/de/vergleiche">Unabhängige SEO- &amp; CMS-Vergleiche</NextLink>: Fundierte Gegenüberstellungen zu SEO vs. GEO, SEO oder Google Ads (SEA), Agentur vs. Freelancer sowie Next.js, Webflow und WordPress über 24 Monate.
            </li>
            <li>
              <NextLink href="/de/seo-audit">Technisches &amp; inhaltliches SEO Audit</NextLink> sowie <NextLink href="/de/ki-suchoptimierung">Generative Engine Optimization (GEO)</NextLink>: Wenn unser Team Analyse, Priorisierung und laufende Umsetzung für Ihr Unternehmen übernehmen soll.
            </li>
          </ul>
        </div>
      </div>

      <AppleFaq
        faqData={faqFuerAppleFaq(FAQ_BLOG_DE)}
        title="Häufige Fragen zu unserem SEO Blog"
        sectionId="faq"
      />

      <Contact isMainContent />
      <Footer />
    </main>
  );
}
