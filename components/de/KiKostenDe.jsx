// Deutsche Spoke-Seite /de/ki-suchoptimierung/kosten (F2, 22.11.2026; Schluessel PL: /pozycjonowanie-w-ai/cennik).
import Header from '@/components/Header';
import { klasaH1 } from '@/lib/klasaH1';
import Breadcrumbs from '@/components/Breadcrumbs';
import AnswerBox from '@/components/AnswerBox';
import CompareTable from '@/components/CompareTable';
import AppleFaq from '@/components/service/AppleFaq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Wiersze from '@/components/Wiersze';
import WyborPakietu from '@/components/cennik/WyborPakietu';
import '@/components/cennik/Cennik.css';
import { Link } from '@/i18n/routing';
import { BylineDe } from '@/components/de/GeoBausteineDe';
import { ZrodlaDe } from '@/components/de/narzedzia/UkladDe';
import { maWersjeDe, urlDe, wpisDe } from '@/lib/stronyDe';
import { PREISE, faqFuerAppleFaq } from '@/lib/de/uslugiGemeinsam';
import { KI_KOSTEN_DE, STAND_KI_KOSTEN_DE } from '@/lib/de/kiKostenDe';
import { eur } from '@/lib/formatDe';

const KLUCZ = '/pozycjonowanie-w-ai/cennik';
const FIGURY = ['zapytania', 'tekst', 'mapa', 'okno'];
const e = (n) => eur(n, 'de');

function Verweis({ schluessel, children }) {
  return maWersjeDe(schluessel) ? <Link href={schluessel}>{children}</Link> : <>{children}</>;
}

export default function KiKostenDe() {
  const reg = wpisDe(KLUCZ);
  const h1 = reg?.h1 ?? 'Was kostet Generative Engine Optimization (GEO)? Preismodelle und Kosten 2026';
  const url = urlDe(KLUCZ) || 'https://www.ai-seo-company.pl/de/ki-suchoptimierung/kosten';

  const serviceDe = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: 'Generative Engine Optimization (GEO) & KI-Sichtbarkeit Pakete',
    description: reg?.opis ?? KI_KOSTEN_DE.kurzantwort,
    serviceType: 'Generative Engine Optimization',
    url,
    inLanguage: 'de',
    provider: { '@id': 'https://www.ai-seo-company.pl/#organization' },
    areaServed: [
      { '@type': 'Country', name: 'Deutschland' },
      { '@type': 'Country', name: 'Österreich' },
      { '@type': 'Country', name: 'Schweiz' },
      { '@type': 'Country', name: 'Polen' },
    ],
    availableLanguage: ['de', 'en', 'pl'],
    offers: [
      {
        '@type': 'Offer',
        name: 'Einmaliges KI-Sichtbarkeit Audit (30 Fragen in 4 KI-Quellen)',
        priceCurrency: 'EUR',
        price: PREISE.geoAudit,
        availability: 'https://schema.org/InStock',
        url,
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'EUR',
          price: PREISE.geoAudit,
          valueAddedTaxIncluded: false,
        },
      },
      {
        '@type': 'Offer',
        name: 'SEO Standard inklusive GEO-Monitoring-Modul',
        priceCurrency: 'EUR',
        price: PREISE.standard + PREISE.geoZuschlag,
        availability: 'https://schema.org/InStock',
        url,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'EUR',
          price: PREISE.standard + PREISE.geoZuschlag,
          unitCode: 'MON',
          valueAddedTaxIncluded: false,
        },
      },
      {
        '@type': 'Offer',
        name: 'SEO Premium (inklusive wöchentlichem GEO-Monitoring)',
        priceCurrency: 'EUR',
        price: PREISE.premium,
        availability: 'https://schema.org/InStock',
        url,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'EUR',
          price: PREISE.premium,
          unitCode: 'MON',
          valueAddedTaxIncluded: false,
        },
      },
    ],
  };

  return (
    <main style={{ backgroundColor: 'var(--color-bg-surface)', color: 'var(--color-text-main)', minHeight: '100vh', overflowX: 'hidden' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceDe) }} />
      <Header />
      <Breadcrumbs
        parent={{ href: '/pozycjonowanie-w-ai', pl: 'Pozycjonowanie w AI', en: 'AI SEO (GEO)', de: 'Generative Engine Optimization' }}
        pl={KI_KOSTEN_DE.okruszek}
        en={KI_KOSTEN_DE.okruszek}
        de={KI_KOSTEN_DE.okruszek}
      />

      <section className="sekcja-po-okruszkach cn-hero">
        <div className="container">
          <div className="hero-2kol hero-uklad">
            <div className="section-tag">{KI_KOSTEN_DE.tag}</div>
            <h1 lang="de" className={['cn-h1-dlugi', klasaH1(h1)].filter(Boolean).join(' ')}>
              {h1}
            </h1>
            <p lang="de" className="hero-wstep">
              {KI_KOSTEN_DE.lead}{' '}Den methodischen Rahmen finden Sie auf unserer Hauptseite zu{' '}
              <Verweis schluessel="/pozycjonowanie-w-ai">Generative Engine Optimization (GEO)</Verweis>.
            </p>
            <div className="hero-cta-row">
              <a href="#kontakt" className="hero-btn-primary" data-cta="ki_kosten_de_hero" data-plan="audyt-ai">
                {KI_KOSTEN_DE.ctaAudit}{' '}<span aria-hidden="true">→</span>
              </a>
              <a href="#unsere-preise" className="hero-btn-secondary" data-cta="ki_kosten_de_tabelle">
                {KI_KOSTEN_DE.ctaPakete}
              </a>
            </div>
            <BylineDe stand={STAND_KI_KOSTEN_DE} />
            <div className="hero-bok">
              <AnswerBox etykieta="Kurzantwort">
                <p lang="de" style={{ margin: 0 }}>{KI_KOSTEN_DE.kurzantwort}</p>
              </AnswerBox>
            </div>
          </div>
        </div>
      </section>

      <section className="cn-sekcja" id="marktmodelle">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Orientierung</div>
            <h2 className="h-dlugi" lang="de">3 Abrechnungsmodelle für GEO im Marktvergleich (2026)</h2>
          </div>
          <div className="cn-budzet-wstep">
            <p lang="de">
              Google betont in seiner offiziellen Dokumentation zu generativen KI-Funktionen, dass es weder bezahlte Einreichungen noch spezielle Pflicht-Tags für AI Overviews gibt: Entscheidend bleiben saubere Indexierung, hilfreiche Inhalte und verlässliche Unternehmenssignale. Je nach interner Aufstellung treffen Sie am Markt auf drei Preismodelle:
            </p>
          </div>
          <CompareTable
            id={KI_KOSTEN_DE.marktModelleTabelle.id}
            caption={KI_KOSTEN_DE.marktModelleTabelle.caption}
            columns={KI_KOSTEN_DE.marktModelleTabelle.columns}
            rows={KI_KOSTEN_DE.marktModelleTabelle.rows}
            przypis={KI_KOSTEN_DE.marktModelleTabelle.przypis}
          />
        </div>
      </section>

      <section className="cn-sekcja cn-budzet cn-faktory" id="kostentreiber">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Kalkulation</div>
            <h2 className="h-dlugi" lang="de">Woraus sich die Kosten real zusammensetzen - API-Cents vs. Umsetzung</h2>
          </div>
          <Wiersze pozycje={KI_KOSTEN_DE.kostenTreiber.map(([titel, text], i) => ({ tytul: titel, tresc: text, figura: FIGURY[i] }))} />
          <div className="cn-tekst">
            <p lang="de">
              Zwei technische Vorarbeiten erledigen Sie bei uns sogar komplett kostenlos: Prüfen Sie den Zugang von 15 KI-Bots im{' '}
              <Verweis schluessel="/narzedzia/tester-robotow-ai-robots-txt">KI-Crawler- &amp; robots.txt-Prüfer</Verweis>{' '}
              und erstellen Sie Ihre Strukturdatei im <Verweis schluessel="/narzedzia/generator-llms-txt">kostenlosen llms.txt Generator</Verweis>.
            </p>
          </div>
        </div>
      </section>

      <section className="cn-sekcja" id="unsere-preise">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Angebot</div>
            <h2 lang="de">Unsere veröffentlichten GEO- &amp; KI-SEO-Preise in Euro</h2>
          </div>
          <WyborPakietu
            opis="Leistung wählen"
            start={1}
            pozycje={KI_KOSTEN_DE.eigenesPreisblatt.rows.map((r, i) => ({
              id: r.id,
              nazwa: r.leistung,
              kwota: [e(0), e(PREISE.geoAudit), e(PREISE.standard + PREISE.geoZuschlag), e(PREISE.premium), e(PREISE.booster)][i],
              okres: 'netto',
              dopisek: r.bindung,
              opis: r.umfang,
            }))}
          />
          <CompareTable
            id={KI_KOSTEN_DE.eigenesPreisblatt.id}
            caption={KI_KOSTEN_DE.eigenesPreisblatt.caption}
            columns={KI_KOSTEN_DE.eigenesPreisblatt.columns}
            rows={KI_KOSTEN_DE.eigenesPreisblatt.rows}
            przypis={KI_KOSTEN_DE.eigenesPreisblatt.przypis}
          />
          <div className="cn-tekst">
            <p lang="de">
              Den genauen Ablauf der 30-Fragen-Analyse lesen Sie unter{' '}
              <Verweis schluessel="/pozycjonowanie-w-ai/audyt-widocznosci">KI-Sichtbarkeit Audit</Verweis>, unsere Testergebnisse zu Empfehlungen und Links unter{' '}
              <Verweis schluessel="/pozycjonowanie-w-ai/chatgpt">ChatGPT SEO</Verweis> und alle regulären SEO-Pakete unter{' '}
              <Verweis schluessel="/cennik-pozycjonowania">SEO Kosten</Verweis>. Vorab können Sie jederzeit eine kostenlose Stichprobe im{' '}
              <Verweis schluessel="/sprawdz-widocznosc-w-ai">KI-Sichtbarkeit Check</Verweis> abrufen.
            </p>
          </div>
        </div>
      </section>

      <section className="cn-sekcja cn-dobor" id="prueffragen">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Kaufhilfe</div>
            <h2 lang="de">7 Prüffragen vor dem Kauf einer GEO-Dienstleistung</h2>
          </div>
          <CompareTable
            id={KI_KOSTEN_DE.prueffragenTabelle.id}
            caption={KI_KOSTEN_DE.prueffragenTabelle.caption}
            columns={KI_KOSTEN_DE.prueffragenTabelle.columns}
            rows={KI_KOSTEN_DE.prueffragenTabelle.rows}
            przypis={KI_KOSTEN_DE.prueffragenTabelle.przypis}
          />
        </div>
      </section>

      <AppleFaq faqData={faqFuerAppleFaq(KI_KOSTEN_DE.faq)} title="Häufige Fragen zu GEO-Kosten und Preismodellen" sectionId="faq" />

      <div className="container cn-zrodla">
        <ZrodlaDe zrodla={KI_KOSTEN_DE.quellen} />
      </div>

      <Contact isMainContent={true} />
      <Footer />
    </main>
  );
}
