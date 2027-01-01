'use client';

import { useTranslations, useLocale } from 'next-intl';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import ServiceCarousel from '@/components/service/ServiceCarousel';
import AppleFaq from '@/components/service/AppleFaq';
import SubpagePortfolio from '@/components/service/SubpagePortfolio';
import { Reveal } from '@/components/ScrollReveal';
import R12Obszary from '@/components/R12Obszary';
import './Audyt.css';
import { hash } from '@/lib/anchors';
import Byline from '@/components/Byline';
import CompareTable from '@/components/CompareTable';
import { Link } from '@/i18n/routing';
import { hrefJesliOpublikowana } from '@/lib/publikacja';
import PowiazaneUslugi from '@/components/service/PowiazaneUslugi';
import TloGory from '@/components/TloGory';
import DowodyGsc from '@/components/DowodyGsc';
import CenaWHero from '@/components/CenaWHero';

// 5.11.2026 (AU1; PLAN-v2 6.19, OP-07, OP-15, MSA-02) - strona chroniona: tylko DODAWANIE w wersji PL.
// Audyt widoczności w AI: link do A5 po jej publikacji, wcześniej do huba GEO (reguła 6.0).
const HREF_AUDYT_AI = hrefJesliOpublikowana('/pozycjonowanie-w-ai/audyt-widocznosci') ?? '/pozycjonowanie-w-ai';


const FAQ_KROK_PO_KROKU_PL = {
  id: 'na-czym-polega-audyt-seo',
  tylkoPl: true,
  question: 'Na czym polega audyt SEO krok po kroku?',
  answer: 'Audyt SEO zaczyna się od pełnego crawlu serwisu i zestawienia go z danymi z Google Search Console. Następnie sprawdzamy stronę według reguł technicznych, jakości treści, Core Web Vitals (LCP, INP, CLS), profilu linków oraz gotowości na odpowiedzi AI. Wynikiem jest lista błędów uporządkowana według priorytetu z instrukcją dla programisty oraz konkretny plan wdrożenia zmian. Pełny audyt agencyjny realizujemy do 5 dni roboczych (3-5 dni roboczych, od 1 490 zł netto albo w cenie pakietu pozycjonowania).',
};

export default function AudytClient({ faqData, portfolioCases, carouselItems }) {
  const lang = useLocale();
  const faqPl = Array.isArray(faqData)
    ? (faqData.some((f) => f.id === FAQ_KROK_PO_KROKU_PL.id || f.question === FAQ_KROK_PO_KROKU_PL.question)
      ? faqData.map((f) => ((f.id === FAQ_KROK_PO_KROKU_PL.id || f.question === FAQ_KROK_PO_KROKU_PL.question) ? FAQ_KROK_PO_KROKU_PL : f))
      : [...faqData, FAQ_KROK_PO_KROKU_PL])
    : [FAQ_KROK_PO_KROKU_PL];
  const faqWidoczne = lang === 'pl' ? faqPl : faqData.filter((f) => !f.tylkoPl);

  return (
    <main className="subpage-main" style={{ paddingTop: '6.25rem', backgroundColor: 'var(--w-papier)', color: 'var(--w-tusz)', minHeight: '100vh', overflowX: 'clip' }}>
      
      {/* Hero Banner - Apple Style */}
      <section className="subpage-hero tlo-gory-hero" data-petla="" data-wskaznik="" style={{ position: 'relative' }}>
        <TloGory lang={lang} />
        <div className="container">
          <Reveal>
            <div className="section-tag">
              {lang === 'pl' ? 'Audyt SEO. Prawda zaboli.' : 'SEO audit'}
            </div>
            
            <h1 className="hu-h1 h-dlugi-tel" style={{ fontWeight: 500, color: 'var(--w-tusz)', letterSpacing: '-0.04em' }}>
              {lang === 'pl' ? 'Audyt SEO - Analiza i Optymalizacja SEO' : 'SEO Audit Services: Technical Audit and SEO Keyword Analysis'}
            </h1>

            <p className="hu-pod">
              {lang === 'pl' ? (
                <>Diagnoza Techniczna<br/>Precyzyjna Optymalizacja</>
              ) : (
                <>Technical Diagnosis<br/>Precise Optimization</>
              )}
            </p>

            <p className="hero-lead">
              {lang === 'pl' 
                ? <>Techniczny <span style={{ fontWeight: 'bold' }}>audyt SEO</span> strony lub sklepu w 3-5 dni roboczych: ponad 50 czynników, każdy błąd z priorytetem i instrukcją naprawy dla programisty. <span style={{ color: 'var(--w-tusz)' }}>Bez PDF-a na 90 stron - lista napraw, którą ktoś przeczyta.</span> Wycena w 24 h, 7 dni w tygodniu, bez handlowca.</>
                : <>Discover the real reasons for your lack of visibility. As <strong>search engine optimization consultants</strong> providing expert <strong>search engine optimisation consultancy</strong>, <span style={{ color: 'var(--w-tusz)' }}>we verify over 50 critical technical factors blocking your Google potential</span>.</>}
            </p>
            
            <div className="hero-cta-row">
              <a href={hash('kontakt', lang)} className="hero-btn-primary" data-cta="service_hero_audit">
                {lang === 'pl' ? 'Wyceń projekt' : 'Get Proposal'} 
                <span aria-hidden="true">→</span>
              </a>
              <a href="tel:+48518815055" className="hero-btn-secondary" data-cta="service_hero_audit_tel">
                {lang === 'pl' ? 'Zadzwoń: 518 815 055' : 'Call: +48 518 815 055'}
              </a>
            </div>
            <p className="hero-proof hu-mikro">
              {lang === 'pl' ? 'Bezpłatna wycena w 24 h · bez handlowca' : 'Free quote within 24 h · no sales rep'}
            </p>
            <CenaWHero locale={lang === 'pl' ? 'pl' : 'en'} pozycje={[{ klucz: 'audytSeo', nazwa: lang === 'pl' ? 'Audyt SEO' : 'SEO audit' }]} />
            {/* OP-14: autor i data (LASTMOD); na /en Byline nic nie renderuje. */}
            <Byline sciezka="/audyt-seo" />
          </Reveal>
        </div>
      </section>

      <DowodyGsc />

      {/* Carousel */}
      <ServiceCarousel 
        tag={lang === 'pl' ? "Standardy techniczne" : "Technical standards"}
        title={lang === 'pl' ? "Pełna Kontrola Jakości" : "Complete Quality Control"}
        subtitle={lang === 'pl' ? "Poznaj kluczowe metryki, które analizujemy podczas każdego audytu." : "Explore the key metrics we analyze during every audit."}
        items={carouselItems}
      />

      <section className="au-obszary w-ciemne" data-motyw="noc">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">{lang === 'pl' ? 'Zakres audytu' : 'Audit scope'}</div>
            <h2>{lang === 'pl' ? 'Obszary Analizy Technicznej' : 'Technical Analysis Areas'}</h2>
            <p>
              {lang === 'pl'
                ? <>Kompleksowa weryfikacja techniczna, strukturalna i semantyczna witryny. Na start możesz sprawdzić podstawy w <Link href="/narzedzia/audyt-seo">darmowym audycie SEO online</Link>: ocena 1-100 i lista błędów, bez rejestracji.</>
                : <>Comprehensive technical, structural, and semantic verification of your website. To start, you can check the basics with the <Link href="/narzedzia/audyt-seo">free SEO audit tool</Link>: a score from 1 to 100 and a list of errors, no sign-up.</>}
            </p>
          </div>
          <R12Obszary pozycje={[
            {
              rodzaj: 'kody',
              tytul: lang === 'pl' ? 'Technikalia & CWV' : 'Search Engine Optimization and Optimisation Consultancy',
              tresc: (
                <>
                  <span className="sr-only">{lang === 'pl' ? 'Obszar 1' : 'Area 1'}</span>
                  <p>{lang === 'pl' ? 'Analiza Core Web Vitals (LCP, CLS, INP), poprawności kodów HTTP, przekierowań i eliminacja barier dla robotów indeksujących.' : 'Analysis of Core Web Vitals (LCP, CLS, INP), HTTP code correctness, redirects, and eliminating barriers for indexing bots. Expert search engine optimisation consultancy and optimization applied.'}</p>
                </>
              ),
            },
            {
              rodzaj: 'intencje',
              tytul: lang === 'pl' ? 'Treści & Semantyka' : 'Content & Semantics',
              tresc: (
                <>
                  <span className="sr-only">{lang === 'pl' ? 'Obszar 2' : 'Area 2'}</span>
                  <p>{lang === 'pl' ? <>Weryfikacja intencji wyszukiwania (Search Intent), <strong>optymalizacja SEO</strong> treści, analiza kanibalizacji słów kluczowych i pokrycia klastrów tematycznych.</> : 'Verification of search intent, analysis of keyword cannibalization and coverage of topical clusters.'}</p>
                </>
              ),
            },
            {
              rodzaj: 'spam',
              tytul: lang === 'pl' ? 'Profil Linków & Autorytet' : 'Link Profile & Authority',
              tresc: (
                <>
                  <span className="sr-only">{lang === 'pl' ? 'Obszar 3' : 'Area 3'}</span>
                  <p>{lang === 'pl'
                ? <>Weryfikacja toksyczności linków przychodzących, analiza anchor textów oraz badanie domen odsyłających w modelu AI. Co dalej z profilem linków: <Link href="/link-building">link building</Link> w pakietach SEO.</>
                : <>Verification of incoming link toxicity, anchor text analysis, and AI model evaluation of referring domains. What comes next for your link profile: <Link href="/link-building">link building services</Link> in our SEO packages.</>}</p>
                </>
              ),
            },
          ]} />
          {/* CTA w środku strony: między hero a #kontakt były sekcje bez żadnego przycisku. */}
          <div className="au-cta">
            <a href={hash('kontakt', lang)} className="btn btn-primary" data-cta="service_mid_audyt_1">
              {lang === 'pl' ? 'Wyceń projekt' : 'Get Proposal'}
            </a>
            <p style={{ marginTop: 8, fontSize: 'var(--t-przypis)' }}>{lang === 'pl' ? 'Odpowiedź w\u00a024\u00a0h, 7 dni w tygodniu' : 'Reply within 24\u00a0h, 7 days a week'}</p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <SubpagePortfolio 
        title={lang === 'pl' ? "Co zwykle wykrywamy w audycie SEO" : "What an SEO audit usually uncovers"} 
        subtitle={lang === 'pl' ? "Przykład problemu i celu naprawy: najczęstsze błędy techniczne wykrywane podczas audytów oraz metody ich eliminacji. Wartości na kartach to progi i cele, nie wyniki konkretnych klientów." : "An example of a problem and a fix target: the most common technical errors found in audits and how we eliminate them. The values on the cards are thresholds and goals, not results of specific clients."}
        cases={portfolioCases} 
      />

      {/* AU1 (OP-07 + MSA-02): cena i warianty audytu, tylko PL, po kartach, przed FAQ.
          „audyt seo cena” 210/mies. (GSC 38 wyśw., poz. 68,7), „audyt strony internetowej” 720
          (frazy.csv i DataForSEO, 4.11.2026). Ceny = FAQ tej strony, Pricing.jsx i oferta GeoPageClient.jsx.
          Widełki rynkowe: widoczni.com/pozycjonowanie-cennik, curl 5.11.2026 (MSA-02); bez linku. */}
      {lang === 'pl' && (
        <section className="au-cena">
          <div className="container au-uklad">
            <h2>Audyt SEO: cena i warianty</h2>
            <div>
                <p className="au-tekst">
                  Cena zależy od tego, czy potrzebujesz samej diagnozy, czy diagnozy razem z wdrożeniem. Trzy warianty, w których robimy audyt SEO, zestawiliśmy w tabeli. Przed wyceną bezpłatnie oceniamy stronę i zakres, a pełny audyt z raportem jest płatny według tabeli.
                </p>
                <CompareTable
                  id="warianty-audytu"
                  caption="Warianty audytu: cena netto, czas i zakres"
                  columns={[
                    { key: 'wariant', label: 'Wariant' },
                    { key: 'cena', label: 'Cena (netto)' },
                    { key: 'czas', label: 'Czas' },
                    { key: 'zakres', label: 'Co dostajesz' },
                  ]}
                  rows={[
                    {
                      id: 'samodzielny',
                      wariant: 'Audyt SEO jako osobna usługa',
                      cena: 'od 1 490 zł',
                      czas: '3-5 dni roboczych',
                      zakres: '50+ punktów kontrolnych, lista napraw z priorytetem i konsultacja omówieniowa',
                    },
                    {
                      id: 'w-pakiecie',
                      wariant: <>Audyt SEO w <Link href="/cennik-pozycjonowania">pakiecie pozycjonowania</Link></>,
                      cena: <><small>w cenie pakietu</small> od 1 900 zł/mies.</>,
                      czas: 'na starcie współpracy',
                      zakres: 'ten sam zakres, a do tego wdrożenie poprawek: podstawowych w SEO Standard, pełnych w SEO Premium',
                    },
                    {
                      id: 'ai',
                      wariant: <Link href={HREF_AUDYT_AI}>Audyt widoczności w AI</Link>,
                      cena: '990 zł',
                      czas: '5 dni roboczych',
                      zakres: '30 pytań w 4 źródłach, 5 konkurentów polecanych przez modele i 10 rekomendacji',
                    },
                  ]}
                  przypis="Ceny netto, do których doliczamy 23% VAT. Stan cen: listopad 2026."
                />
                <h3>Audyt strony internetowej a audyt SEO</h3>
                <p className="au-tekst">
                  Audyt strony internetowej (albo audyt strony www) to szersze pojęcie: może obejmować też użyteczność, dostępność i bezpieczeństwo. Audyt SEO strony internetowej sprawdza to, co decyduje o widoczności w Google: indeksację, szybkość, strukturę nagłówków, treści i linki. Ocenę użyteczności opisujemy osobno w <Link href="/blog/audyt-ux-strony">poradniku o audycie UX strony</Link>.
                </p>
            </div>
          </div>
        </section>
      )}

      <PowiazaneUslugi locale={lang} bez="/audyt-seo" items={lang === 'pl' ? ['/projektowanie-stron-internetowych', '/cennik-pozycjonowania', '/porownania'] : ['/pozycjonowanie-stron-internetowych', '/cennik-pozycjonowania', '/projektowanie-stron-internetowych']} />

      {/* FAQ Section */}
      <AppleFaq faqData={faqWidoczne} title={lang === 'pl' ? "Najczęstsze pytania" : "Search Engine Optimization Consultants FAQs"} />

      <Contact />
    </main>
  );
}
