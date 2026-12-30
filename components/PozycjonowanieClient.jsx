'use client';

import { useTranslations, useLocale } from 'next-intl';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import Pricing from '@/components/Pricing';
import ServiceCarousel from '@/components/service/ServiceCarousel';
import AppleFaq from '@/components/service/AppleFaq';
import Proces from '@/components/service/Proces';
import SubpagePortfolio from '@/components/service/SubpagePortfolio';
import PowiazaneUslugi from '@/components/service/PowiazaneUslugi';
import { Reveal } from '@/components/ScrollReveal';
import NextLink from 'next/link';
import { Link } from '@/i18n/routing';
import { hash } from '@/lib/anchors';
import Byline from '@/components/Byline';
import TloGory from '@/components/TloGory';
import DowodyGsc from '@/components/DowodyGsc';
import { hrefJesliOpublikowana } from '@/lib/publikacja';

// 5.11.2026 (PS1; PLAN-v2 6.20, OP-08, OP-18, OP-04) - strona chroniona: tylko DODAWANIE w wersji PL.
// Bez nowych H2 z „Warszawa” do wyniku G1 (OP-09). Link do P2 dopiero po jej publikacji (reguła 6.0).
const HREF_P2 = hrefJesliOpublikowana('/porownania/seo-vs-geo');

const tekstSekcji = { color: 'var(--color-text-main)', fontSize: '1.125rem', lineHeight: 1.65 };
const linkSekcji = { color: 'var(--w-pomarancz-tekst)', textDecoration: 'underline' };

export default function PozycjonowanieClient({ faqData, portfolioCases, carouselItems }) {
  const lang = useLocale();
  // FAQPage = pytania widoczne na stronie: PL 9, EN 8 (bez pytań tylkoPl).
  const faqWidoczne = lang === 'pl' ? faqData : faqData.filter((f) => !f.tylkoPl);

  return (
    <main className="subpage-main" style={{ paddingTop: '100px', backgroundColor: 'var(--w-papier)', color: 'var(--w-tusz)', minHeight: '100vh', overflowX: 'hidden' }}>
      <section className="subpage-hero tlo-gory-hero" data-petla="" data-wskaznik="" style={{ position: 'relative' }}>
        <TloGory />
        <div className="container">
          <Reveal>
            <div className="section-tag">
              <span className="asterisk" aria-hidden="true">✳</span>
              {/* PL: dosłowny hak z przypiętego nagłówka RSA grupy P-Pozycjonowanie w Google Ads (dopasowanie przekazu reklama ↔ strona). */}
              {lang === 'pl' ? 'Pozycjonowanie stron bez bajek' : 'SEO optimization'}
            </div>
            
            <h1 className="hu-h1" style={{ fontWeight: 500, color: 'var(--w-tusz)', letterSpacing: '-0.04em' }}>
              {lang === 'pl' ? 'Profesjonalne pozycjonowanie stron internetowych' : 'SEO Optimization Services for Companies & Digital Marketing Agency'}
            </h1>

            <h2 className="hu-pod">
              {/* 22.10.2026: zamiast "Organiczny Wzrost / Maksymalna Konwersja"
                  (dwa hasla bez tresci, Title Case) - korzysc, o ktora pyta
                  klient z reklamy. Bez liczb i obietnic wyniku.
                  5.11.2026 (OP-18): spacja przed <br/> - parsery sklejaly „którykończy”. */}
              {lang === 'pl' ? (
                <>Ruch z Google, który{' '}<br/>kończy się zapytaniem</>
              ) : (
                <>Search traffic that<br/>turns into enquiries</>
              )}
            </h2>

            <p className="hero-lead">
              {lang === 'pl' 
                ? <>Pozycjonowanie stron internetowych od <span style={{ color: 'var(--w-pomarancz-tekst)', fontWeight: 'bold' }}>1 900 zł netto/mies.</span> Umowa na miesiąc, bez długoterminowych zobowiązań. Audyt techniczny, treści i linki B2B - raportujemy leady i sprzedaż, nie tylko pozycje.</>
                : <>Build a lasting competitive advantage. We combine advanced technical audits with <span style={{ fontWeight: 'bold' }}>content marketing</span> tailored for modern search engines. Our <strong>SEO optimization service</strong> comes with a client portal and a clear TOP 3 goal - whether you need an SEO company for small business growth or B2B SEO services for small businesses and mid-market teams: <span style={{ color: 'var(--w-pomarancz-tekst)' }}>Website SEO | B2B Optimization | AI SEO COMPANY</span>.</>}
            </p>

            <div className="hero-cta-row">
              {/* Ta sama obietnica co przycisk formularza ("Odbierz bezplatna
                  wycene"); "Rozpocznij wspolprace" brzmialo jak podpisanie
                  umowy przy pierwszym kliknieciu (22.10.2026). */}
              <a href={hash('kontakt', lang)} className="hero-btn-primary" data-cta="service_hero_seo">
                {lang === 'pl' ? 'Odbierz bezpłatną wycenę' : 'Get my free quote'}
                <span aria-hidden="true">→</span>
              </a>
              <a href="tel:+48518815055" className="hero-btn-secondary" data-cta="service_hero_seo_tel">
                {lang === 'pl' ? 'Zadzwoń: 518 815 055' : 'Call: +48 518 815 055'}
              </a>
            </div>
            {/* Obietnice z nagłówków RSA w pierwszym ekranie - wcześniej
                „Wizytówka Google w cenie” była dopiero na 7,8 ekranu telefonu. */}
            <p className="hero-proof hero-proof--lista">
              {(lang === 'pl'
                ? ['✓ Wizytówka Google w cenie', '✓ Raport co miesiąc', '✓ Odpowiedź w 24 h w dni robocze']
                : ['✓ Google Business Profile included', '✓ Monthly report', '✓ Reply within 24 h on business days']
              ).map((o, i) => <span key={o}>{i > 0 && <span className="hero-proof-kropka"> · </span>}<span style={{ whiteSpace: 'nowrap' }}>{o}</span></span>)}
            </p>
            {/* OP-14: autor i data (LASTMOD); na /en Byline nic nie renderuje. */}
            <Byline sciezka="/pozycjonowanie-stron-internetowych" />
          </Reveal>
        </div>
      </section>

      <DowodyGsc />

      <ServiceCarousel 
        tag={lang === 'pl' ? "Filary skalowania widoczności" : "Pillars of visibility scaling"}
        title={lang === 'pl' ? "Przewaga w Wynikach Organicznych" : "Advantage in Organic Results & Content Marketing"}
        subtitle={lang === 'pl' ? "Odkryj mechanizmy, które napędzają wzrost Twojego biznesu w wyszukiwarce Google." : "Discover the mechanisms driving your business growth in Google search."}
        items={carouselItems}
      />

      <section style={{ padding: '120px 0' }}>
        <div className="container" style={{ maxWidth: 'var(--container-width)', margin: '0 auto' }}>
          <Reveal className="section-header" style={{ maxWidth: '800px', margin: '0 0 2.5rem' }}>
            <div className="section-tag" style={{ display: 'flex', margin: '0 0 16px' }}>
              <span className="asterisk" aria-hidden="true">✳</span> {lang === 'pl' ? 'Proces' : 'Process'}
            </div>
            <h2 style={{ fontSize: 'var(--w-h2)', fontWeight: 500, color: 'var(--w-tusz)', letterSpacing: '-0.04em', lineHeight: 1.08, marginBottom: '1rem' }}>
              {lang === 'pl' ? 'Jak Działamy' : 'How We Work'}
            </h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--w-tusz-2)', margin: 0, fontWeight: 400 }}>
              {lang === 'pl' ? 'Trzyetapowa strategia wzrostu oparta na twardych danych analitycznych.' : 'A three-step growth strategy based on hard analytical data.'}
            </p>
          </Reveal>

          <Proces etykieta={lang === 'pl' ? 'Krok' : 'Step'} kroki={[
            {
              tytul: lang === 'pl' ? 'Audyt Techniczny & CWV' : 'Technical Audit & Search Engine Optimization',
              tresc: <p>{lang === 'pl' ? 'Eliminujemy błędy indeksowania, przyspieszamy ładowanie i poprawiamy architekturę linkowania wewnętrznego.' : 'We eliminate indexing errors, speed up loading times, and improve internal linking architecture.'}</p>,
            },
            {
              tytul: lang === 'pl' ? 'Content Marketing' : 'Content Marketing & SEO Digital Strategy',
              tresc: <p>{lang === 'pl' 
                  ? <>Tworzymy klastry tematyczne oraz semantyczne treści odpowiadające na pytania użytkowników i intencje wyszukiwania. Sprawdź nasz <Link href="/blog/jak-pozyskiwac-opinie-google-poradnik" style={{ color: 'var(--w-pomarancz-tekst)', textDecoration: 'underline' }}>poradnik o opiniach Google</Link>. Zasady pisania tych tekstów: <Link href="/copywriting-seo" style={{ color: 'var(--w-pomarancz-tekst)', textDecoration: 'underline' }}>copywriting SEO</Link>.</>
                  : <>We create topical clusters and semantic content answering user queries and search intent. Check out our <Link href="/blog/jak-pozyskiwac-opinie-google-poradnik" style={{ color: 'var(--w-pomarancz-tekst)', textDecoration: 'underline' }}>Google reviews guide</Link>. How we write this content: <Link href="/copywriting-seo" style={{ color: 'var(--w-pomarancz-tekst)', textDecoration: 'underline' }}>SEO copywriting</Link>.</>}</p>,
            },
            {
              tytul: lang === 'pl' ? 'Budowanie Autorytetu' : 'Authority Building & Search Optimisation',
              tresc: <p>{lang === 'pl'
                  ? <>Pozyskujemy jakościowe odnośniki z cenionych portali, systematycznie budując zaufanie i autorytet Twojej domeny. Zakres i ceny: <Link href="/link-building" style={{ color: 'var(--w-pomarancz-tekst)', textDecoration: 'underline' }}>link building</Link>.</>
                  : <>We acquire high-quality backlinks from respected portals, systematically building trust and authority for your domain. Scope and pricing: <Link href="/link-building" style={{ color: 'var(--w-pomarancz-tekst)', textDecoration: 'underline' }}>link building services</Link>.</>}</p>,
            },
          ]} />
          {/* CTA w środku strony: między hero a #kontakt były sekcje bez żadnego przycisku. */}
          <div style={{ marginTop: '3rem' }}>
            <a href={hash('kontakt', lang)} className="btn btn-primary" data-cta="service_mid_pozycjonowanie_1">
              {lang === 'pl' ? 'Zapytaj o wycenę - odpowiedź w\u00a024\u00a0h' : 'Ask for a quote - reply within 24\u00a0h'}
            </a>
          </div>
        </div>
      </section>

      <SubpagePortfolio 
        title={lang === 'pl' ? "Scenariusze Wzrostu i Wyniki" : "Growth Scenarios and Results"} 
        subtitle={lang === 'pl' ? "Przykładowe scenariusze skalowania widoczności i konwersji w modelu AI SEO - ilustracja metody, nie wyniki konkretnych klientów. Liczby na kartach to założenia modelu, nie pomiary; rzeczywiste wyniki z datami pomiaru pokazujemy w portfolio" : "Illustrative scenarios of visibility and conversion scaling in the AI Optimization model - how the method works, not results of specific clients. Figures on the cards are model assumptions, not measurements; real results with measurement dates are in our portfolio"}
        cases={portfolioCases} 
        layout="vertical"
      />

      <section style={{ padding: '80px 0', background: 'var(--w-papier-2)' }}>
          <div className="container" style={{ maxWidth: 'var(--container-width)', margin: '0 auto' }}>
            <Reveal className="section-header" style={{ maxWidth: '800px', margin: '0 0 2.5rem' }}>
              <div className="section-tag" style={{ display: 'flex', margin: '0 0 16px' }}>
                <span className="asterisk" aria-hidden="true">✳</span> {lang === 'pl' ? 'Strategie' : 'Strategies'}
              </div>
              <h2 style={{ fontSize: 'var(--w-h2-tekst)', fontWeight: 500, color: 'var(--w-tusz)', letterSpacing: '-0.035em', lineHeight: 1.1, marginBottom: '1rem' }}>
                {lang === 'pl' ? 'Zaawansowane Strategie Marketingu w Wyszukiwarkach' : 'Advanced Search Engine Optimization Marketing Strategies'}
              </h2>
              <p style={{ fontSize: '1.125rem', color: 'var(--w-tusz-2)', margin: 0 }}>
                {lang === 'pl' ? 'Sprawdzone metody optymalizacji i marketingu treści dla firm B2B.' : 'Proven search optimization services tailored for B2B growth.'}
              </p>
            </Reveal>
            <div className="kolumny-tekstu">
              <div>
                <h3>
                  {lang === 'pl' ? 'Marketing Cyfrowy i Strategia Treści' : 'SEO for Agencies: Digital Search Marketing & Content Strategy'}
                </h3>
                <p>
                  {lang === 'pl'
                    ? 'Pracujemy z firmami, których klienci szukają długo, zanim w ogóle się odezwą - dlatego każdą współpracę zaczynamy od pytania, które zapytania realnie ich przyprowadzają. Treść planujemy pod konkretny etap tej ścieżki, a nie „bo trzeba publikować”: każdy tekst ma zadanie i sprawdzamy, czy je wykonuje. SEO, analitykę i marketing prowadzi jeden zespół, więc nic nie jest optymalizowane w oderwaniu od reszty. Działamy też jako zaplecze dla działów marketingu i innych agencji, którym brakuje rąk.'
                    : <>We work with companies whose buyers research long before they contact anyone, so every engagement starts with one question: which queries actually bring those buyers in. We treat the role of content in marketing as part of the whole funnel rather than a separate channel, so each article has a job to do. One team covers SEO, digital marketing and analytics, which means nothing gets optimised in isolation. We also work as a search optimisation agency for in-house teams that need extra capacity - <strong>SEO for agencies</strong> and for marketing departments running lean. Where paid and organic overlap we plan them together: search marketing, digital PR and landing-page tests feeding the same pipeline.</>}
                </p>
              </div>
              <div>
                <h3>
                  {lang === 'pl' ? 'Ekspertyza Wyszukiwarek' : 'Search Engine Expertise'}
                </h3>
                <p>
                  {lang === 'pl'
                    ? 'Zapewniamy dogłębną analizę techniczną i ciągłe strategie podnoszące Twoje pozycje. Odkryj nasze kompleksowe usługi optymalizacji zaprojektowane dla zrównoważonego wzrostu. Jesteśmy agencją SEO dla B2B z panelem klienta, dedykowaną Twojemu długoterminowemu sukcesowi.'
                    : <><>We provide deep technical analysis and ongoing strategies to boost your rankings. Discover our comprehensive services as an <strong>optimization agency</strong>, <strong>SEO services company</strong> and <strong>search engine optimisation agency</strong> for B2B, dedicated to your long-term sustainable growth. Explore our industry playbooks backed by real Search Console data: <Link href="/seo-dla-firm-budowlanych" style={{ textDecoration: 'underline' }}>SEO for construction companies</Link>, <Link href="/seo-dla-firm-produkcyjnych-b2b" style={{ textDecoration: 'underline' }}>manufacturing &amp; industrial SEO</Link>, <Link href="/seo-dla-restauracji-i-gastronomii" style={{ textDecoration: 'underline' }}>restaurant &amp; hospitality SEO</Link>, <Link href="/seo-dla-firm-szkoleniowych-i-iso" style={{ textDecoration: 'underline' }}>SEO for training &amp; ISO consultancies</Link>, plus our <Link href="/raport-bledow-seo-w-polsce" style={{ textDecoration: 'underline' }}>2026 technical SEO errors benchmark</Link>. Selling to other companies or entering Poland? See our <NextLink href="/en/b2b-seo-agency" style={{ textDecoration: 'underline' }}>B2B SEO agency</NextLink> page and <NextLink href="/en/seo-agency-poland" style={{ textDecoration: 'underline' }}>SEO in Poland for foreign companies</NextLink>.</></>}
                </p>
              </div>
            </div>
            {/* CTA w środku strony: między hero a #kontakt były sekcje bez żadnego przycisku. */}
            <div style={{ marginTop: '3rem' }}>
              <a href={hash('kontakt', lang)} className="btn btn-primary" data-cta="service_mid_pozycjonowanie_2">
                {lang === 'pl' ? 'Zapytaj o wycenę - odpowiedź w\u00a024\u00a0h' : 'Ask for a quote - reply within 24\u00a0h'}
              </a>
            </div>
          </div>
        </section>

      {/* PS1 (OP-08, RAPORT on-page 5.4): tylko PL, po sekcji „Zaawansowane Strategie…”, przed cennikiem.
          „pozycjonowanie strony w google” 1 000/mies. (frazy.csv), „skuteczne pozycjonowanie stron” 480,
          „usługi seo” 480, „pozycjonowanie stron firmowych” 170 (DataForSEO, 4.11.2026),
          „pozycjonowanie stron seo” 390 (autosugestia, 5.11.2026; PLAN-v2 4.10: 1× w akapicie pod H2). */}
      {lang === 'pl' && (
        <section className="sekcja-2kol" style={{ padding: '80px 0' }}>
          <div className="container" style={{ maxWidth: 'var(--w-kolumna)', margin: '0 auto' }}>
            <Reveal>
              <div className="w-karta" style={{ background: 'var(--w-karta)', border: '1px solid var(--w-linia)', borderRadius: '24px', padding: 'clamp(1.75rem, 4.5vw, 3rem)', boxShadow: 'none' }}>
                <h2 style={{ fontSize: 'var(--w-h2-tekst)', fontWeight: 500, color: 'var(--w-tusz)', letterSpacing: '-0.035em', lineHeight: 1.1, marginBottom: '1.5rem' }}>
                  Pozycjonowanie strony w Google: od czego zależy skuteczność
                </h2>
                <p style={tekstSekcji}>
                  Skuteczne pozycjonowanie stron firmowych opiera się na trzech rzeczach: stronie, którą Google szybko indeksuje, treściach odpowiadających na pytania klientów i linkach z serwisów o realnym ruchu. Pozycjonowanie strony w Google (często wpisywane skrótowo jako pozycjonowanie stron Google) zaczynamy od <Link href="/audyt-seo" style={linkSekcji}>audytu SEO</Link> i listy fraz, które przynoszą zapytania. W panelu klienta co tydzień widzisz, jak pozycjonowanie stron SEO przekłada się na pozycje i zapytania.
                </p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--w-tusz)', marginTop: '2.25rem', marginBottom: '1rem' }}>
                  Pozycjonowanie stron w Google i w odpowiedziach AI
                </h3>
                <p style={tekstSekcji}>
                  Te same fundamenty decydują o tym, czy firmę wymieni ChatGPT albo przegląd AI w Google: modele składają odpowiedzi ze stron, które dobrze rankują i jasno odpowiadają na pytania. Dlatego pozycjonowanie stron w Google łączymy z pomiarem widoczności w AI, a zakres i ceny opisujemy na stronie <Link href="/pozycjonowanie-w-ai" style={linkSekcji}>pozycjonowanie w AI (GEO)</Link>.
                  {HREF_P2 && <> Jeśli dopiero porządkujesz pojęcia, sprawdź, <Link href={HREF_P2} style={linkSekcji}>czym SEO różni się od GEO</Link>.</>}
                </p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--w-tusz)', marginTop: '2.25rem', marginBottom: '1rem' }}>
                  Usługi SEO dla firm B2B i lokalnych
                </h3>
                <p style={{ ...tekstSekcji, marginBottom: '1rem' }}>
                  Usługi SEO prowadzimy w dwóch modelach: dla firm B2B, które sprzedają w całej Polsce, i dla firm usługowych, które zdobywają klientów w swoim mieście. W drugim przypadku łączymy stronę z wizytówką Google, opiniami i Mapami. Ten zakres opisujemy osobno na stronie <Link href="/seo-lokalne-warszawa" style={linkSekcji}>SEO lokalne w Warszawie</Link> oraz regionalnie jako <Link href="/pozycjonowanie-stron-mazowsze" style={linkSekcji}>pozycjonowanie stron Mazowsze</Link>.
                </p>
                <p style={{ ...tekstSekcji, marginBottom: '1rem' }}>
                  Optymalizację techniczną dopasowujemy do systemu zarządzania treścią klienta: prowadzimy dedykowane <Link href="/pozycjonowanie-wordpress" style={linkSekcji}>pozycjonowanie WordPress</Link> (odchudzanie wtyczek, naprawa LCP/INP i archiwów) oraz <Link href="/pozycjonowanie-webflow" style={linkSekcji}>pozycjonowanie Webflow</Link> (architektura kolekcji CMS i wielojęzyczny hreflang). Statystykę najczęstszych usterek technicznych publikujemy w żywym <Link href="/raport-bledow-seo-w-polsce" style={linkSekcji}>raporcie błędów SEO w Polsce</Link>.
                </p>
                <p style={{ ...tekstSekcji, marginBottom: 0 }}>
                  Dla sektorów, w których mamy zweryfikowane 90-dniowe dane z Google Search Console, przygotowaliśmy osobne strategie branżowe: <Link href="/seo-dla-firm-budowlanych" style={linkSekcji}>SEO dla firm budowlanych i instalacyjnych</Link>, <Link href="/seo-dla-firm-produkcyjnych-b2b" style={linkSekcji}>SEO dla firm produkcyjnych i przemysłu B2B</Link>, <Link href="/seo-dla-restauracji-i-gastronomii" style={linkSekcji}>SEO dla restauracji i gastronomii</Link> oraz <Link href="/seo-dla-firm-szkoleniowych-i-iso" style={linkSekcji}>SEO dla firm szkoleniowych i wdrożeń ISO</Link>. Jeśli sprzedajesz za granicę, zobacz, jak wygląda <Link href="/pozycjonowanie-stron-w-niemczech" style={linkSekcji}>pozycjonowanie stron w Niemczech</Link>.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <Pricing />

      <PowiazaneUslugi locale={lang} bez="/pozycjonowanie-stron-internetowych" items={lang === 'pl' ? ['/audyt-seo', '/projektowanie-stron-internetowych', '/porownania'] : ['/pozycjonowanie-wordpress', '/pozycjonowanie-webflow', '/audyt-seo']} />

      <AppleFaq faqData={faqWidoczne} title={lang === 'pl' ? "Najczęstsze pytania o pozycjonowanie stron internetowych" : "Frequently Asked Questions About Our SEO Services"} />

      <Contact />
    </main>
  );
}
