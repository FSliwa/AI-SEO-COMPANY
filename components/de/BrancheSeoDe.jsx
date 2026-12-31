// Pakiet P3 - Fala 3 (24.11.2026): Deutsche Branchen-Leistungsseiten
// (/de/seo-fuer-bauunternehmen, /de/seo-fuer-industrie-und-produktion,
// /de/seo-fuer-gastronomie-und-restaurants, /de/seo-fuer-schulungsanbieter-und-zertifizierung).
// Aufbau analog zu components/de/WordpressSeoDe.jsx; echte Google-Search-Console-Messungen unserer Kundenprojekte in Polen.

import { Fragment } from 'react';
import { klasaH2 } from '@/lib/klasaH1';
import { Seite, Hero, Absatz, Unterueberschrift, Tabelle, CtaZeile, Faq, LINK, fest } from './UslugiBausteine';
import { Pas, Glowa, Liczby, FIGURY_BRANZ } from '@/components/lokalne/Klocki';
import Wiersze from '@/components/Wiersze';
import Odpowiedz from '@/components/r13-rs-Odpowiedz';
import Tabela from '@/components/r13-rs-Tabela';
import SeriaTygodniowaGsc from '@/components/SeriaTygodniowaGsc';
import { ZrodlaDe } from '@/components/de/narzedzia/UkladDe';
import { Link } from '@/i18n/routing';
import { wpisDe, urlDe, maWersjeDe } from '@/lib/stronyDe';
import { PREISE, PREIS_HINWEIS } from '@/lib/de/uslugiGemeinsam';
import { BRANZE_SEO } from '@/lib/branzeSeo';
import { glownyKpi } from '@/lib/glownyKpi';
import '@/app/r13/uslugi.css';

const nDe = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export default function BrancheSeoDe({ kluczBranzy }) {
  const d = BRANZE_SEO[kluczBranzy];
  if (!d) return null;

  const de = d.de;
  const w = wpisDe(d.sciezka);
  const url = urlDe(d.sciezka) || `https://www.ai-seo-company.pl/de${d.dePath}`;

  const toolsDe = d.powiazaneNarz.filter((n) => maWersjeDe(n.href));
  const leistungenDe = d.powiazaneUslugi.filter((u) => maWersjeDe(u.href));

  const serviceDe = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: d.serviceNameDe,
    description: w?.opis ?? de.kurzantwort,
    serviceType: d.serviceTypeDe,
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
        name: `${d.breadcrumbs.de} im Paket SEO Standard`,
        priceCurrency: 'EUR',
        price: PREISE.standard,
        availability: 'https://schema.org/InStock',
        url,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'EUR',
          price: PREISE.standard,
          minPrice: PREISE.standard,
          unitCode: 'MON',
          valueAddedTaxIncluded: false,
        },
      },
      {
        '@type': 'Offer',
        name: 'Booster Pack (Neubau in Next.js inklusive laufendem SEO)',
        priceCurrency: 'EUR',
        price: PREISE.booster,
        availability: 'https://schema.org/InStock',
        url,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'EUR',
          price: PREISE.booster,
          unitCode: 'MON',
          valueAddedTaxIncluded: false,
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceDe) }} />
      <Seite krumen={d.breadcrumbs.de}>
        <Hero
          kicker={de.kicker}
          h1={w?.h1 ?? de.h1}
          lead={de.lead}
          beweis={de.gscBadge}
          cta={de.cta}
        />

        <Pas id="kurzantwort">
          <div className="lb-bok">
            <div className="lb-bok-glowa"><h2 lang="de">{`Kurzantwort: ${d.breadcrumbs.de}`}</h2></div>
            <div>
          <div lang="de">
            <Odpowiedz
              tekst={de.kurzantwort}
              etykieta="Kurzantwort"
              pokaz="Im Text zeigen"
              liczby={[
                ['8,8x', 'mehr Klicks pro Woche'], ['14,5x', 'mehr Klicks pro Woche'],
                [String(d.gscMetryki.position).replace('.', ','), 'Position im Schnitt'],
                [nDe(d.gscMetryki.totalImpr), 'Impressionen'],
                [nDe(d.gscMetryki.totalClicks), 'Klicks'],
                [`${PREISE.standard} €`, 'netto/Monat, ab'], [`€${PREISE.standard}`, 'netto/Monat, ab'],
              ]}
            />
          </div>
            </div>
          </div>
        </Pas>

        <Pas id="schwerpunkte">
          <Glowa lang="de" tag="Baustellen" tytul={de.baustellenTitel}>
            <p lang="de">{fest(de.baustellenUntertitel)}</p>
          </Glowa>
          <Wiersze
            pozycje={de.baustellen.map((k, i) => ({
              figura: FIGURY_BRANZ[d.klucz]?.[i],
              tytul: fest(k.titel),
              tresc: (
                <>
                  <p><strong>{k.kicker}</strong></p>
                  <p>{fest(k.text)}</p>
                  {k.lieferung && <ul className="lb-lista-dost">{k.lieferung.map((l) => <li key={l}>{l}</li>)}</ul>}
                </>
              ),
            }))}
          />
        </Pas>

        <Pas ton="noc" id="search-console-studie">
          <Glowa lang="de" tag={de.caseStudy.tag} tytul={de.caseStudy.titel}>
            <p lang="de">{de.caseStudy.einleitung}</p>
          </Glowa>
          <Liczby lang="de" kpis={de.caseStudy.kpis} glowny={glownyKpi(de.caseStudy.kpis)} />
          <h3 lang="de" className="lb-podtytul">{de.caseStudy.untertitelWochen}</h3>
          <SeriaTygodniowaGsc jezyk="de" seria={d.gscSeria} klientNazwa={d.gscMetryki.nazwa} />
        </Pas>

        <Pas className="rs-gsc">
          <Tabela tryb="tygodnie" start={de.caseStudy.zeilen.length - 1}>
          <Tabelle
            beschriftung={de.caseStudy.beschriftung}
            spalten={de.caseStudy.spalten}
            zeilen={de.caseStudy.zeilen}
            fussnote={de.caseStudy.fussnote}
          />
          </Tabela>
        </Pas>

        <CtaZeile text={de.ctaMid} />

        <Pas ton="brzoskwinia" id="branchenvergleich">
          <Glowa lang="de" tag="Vergleich" tytul={de.vergleich.titel} />
          <Absatz>{de.vergleich.einleitung}</Absatz>
          <Tabela tryb="porownanie">
          <Tabelle
            beschriftung={de.vergleich.beschriftung}
            spalten={de.vergleich.spalten}
            zeilen={de.vergleich.zeilen}
            fussnote={de.vergleich.fussnote}
          />
          </Tabela>
          <Unterueberschrift>{de.vergleich.vorabTitel}</Unterueberschrift>
          {toolsDe.length > 0 && (
            <Absatz>
              Schon vor einem Erstgespräch können Sie Ihre bestehende Website direkt im Browser prüfen:{' '}
              Nutzen Sie unseren{' '}
              {toolsDe.map((n, idx) => (
                <Fragment key={n.href}>
                  {idx > 0 && (idx === toolsDe.length - 1 ? ' oder den ' : ', den ')}
                  <Link href={n.href} style={LINK}>{n.de}</Link>
                </Fragment>
              ))}
              .
            </Absatz>
          )}
          {leistungenDe.length > 0 && (
            <Absatz style={{ marginBottom: 0 }}>
              Ergänzende Leistungsbereiche unseres Teams:{' '}
              {leistungenDe.map((u, idx) => (
                <Fragment key={u.href}>
                  {idx > 0 && (idx === leistungenDe.length - 1 ? ' sowie ' : ', ')}
                  <Link href={u.href} style={LINK}>{u.de}</Link>
                </Fragment>
              ))}
              .
            </Absatz>
          )}
        </Pas>

        <Pas id="preise" className="rs-cennik">
          <div className="lb-bok">
            <div className="lb-bok-glowa">
              <div className="section-tag">Preise</div>
              <h2 className={klasaH2(de.preise.titel)} lang="de">{de.preise.titel}</h2>
            </div>
            <div>
          <Absatz>{de.preise.einleitung}</Absatz>
          <Tabela tryb="ceny" start={1}>
          <Tabelle
            beschriftung={de.preise.beschriftung}
            spalten={['Leistung / Paket', 'Preis (netto)', 'Vertragslaufzeit', 'Enthaltener Branchen-Umfang']}
            zeilen={de.preise.zeilen}
            fussnote={PREIS_HINWEIS}
          />
          </Tabela>
          <Absatz style={{ marginTop: '1rem', marginBottom: 0 }}>
            {maWersjeDe('/cennik-pozycjonowania') && <>Alle Paketdetails im Direktvergleich finden Sie unter <Link href="/cennik-pozycjonowania" style={LINK}>SEO Kosten</Link>. </>}
            {maWersjeDe('/narzedzia/kalkulator-strat-seo') && <>Den voraussichtlichen Amortisationsmonat berechnen Sie im <Link href="/narzedzia/kalkulator-strat-seo" style={LINK}>SEO-Verlust- &amp; ROI-Rechner</Link>.</>}
          </Absatz>
            </div>
          </div>
        </Pas>

        <Faq eintraege={de.faq} titel={de.faqTitel} id="faq" />

        <div className="container" style={{ maxWidth: 'var(--w-kolumna)', margin: '0 auto', paddingBottom: '3.5rem' }}>
          <ZrodlaDe zrodla={de.quellen} />
        </div>
      </Seite>
    </>
  );
}
