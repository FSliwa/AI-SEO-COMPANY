// Deutsche Leistungsseite /de/webdesign-agentur (23.12.2026; Schluessel PL: /projektowanie-stron-internetowych).
import { Seite, Hero, Abschnitt, Absatz, Unterueberschrift, Liste, Tabelle, Karten, CtaZeile, Faq, LINK } from './UslugiBausteine';
import AnswerBox from '@/components/AnswerBox';
import { ZrodlaDe } from '@/components/de/narzedzia/UkladDe';
import { Link } from '@/i18n/routing';
import { wpisDe, urlDe, maWersjeDe } from '@/lib/stronyDe';
import { PREISE, PREIS_HINWEIS } from '@/lib/de/uslugiGemeinsam';
import {
  WD_KURZANTWORT,
  WD_LEISTUNGEN,
  WD_PREIS_ZEILEN,
  WD_RELAUNCH_ZEILEN,
  WD_PASST,
  WD_PASST_NICHT,
  WD_FAQ,
  WD_QUELLEN,
} from '@/lib/de/webdesignAgenturDe';

const KLUCZ = '/projektowanie-stron-internetowych';

export default function WebdesignAgenturDe() {
  const w = wpisDe(KLUCZ);
  const url = urlDe(KLUCZ) || 'https://www.ai-seo-company.pl/de/webdesign-agentur';

  const serviceDe = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: 'Webdesign und Website Relaunch für B2B-Unternehmen',
    description: w?.opis ?? WD_KURZANTWORT,
    serviceType: 'Webdesign und Webentwicklung',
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
        name: 'Unternehmenswebsite in Next.js',
        priceCurrency: 'EUR',
        price: PREISE.website,
        availability: 'https://schema.org/InStock',
        url,
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'EUR',
          price: PREISE.website,
          minPrice: PREISE.website,
          valueAddedTaxIncluded: false,
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceDe) }} />
      <Seite krumen="Webdesign Agentur">
        <Hero
          kicker="Webdesign · Website Relaunch"
          h1={w?.h1 ?? 'Webdesign Agentur für B2B: Websites, die gefunden werden'}
          lead="Viele Websites werden erst gestaltet und dann für Google repariert. Wir drehen die Reihenfolge um: zuerst Suchanfragen, Seitenstruktur und Weiterleitungen, danach Design und Code in Next.js."
          cta="Website anfragen"
        />

        <Abschnitt titel="Kurzantwort: Was macht unsere Webdesign Agentur anders?" id="kurzantwort">
          <AnswerBox etykieta="Kurzantwort">
            <p lang="de" style={{ margin: 0 }}>{WD_KURZANTWORT}</p>
          </AnswerBox>
        </Abschnitt>

        <Karten
          uklad="okno"
          tag="Ablauf" id="leistungen"
          titel="Leistungen: vom Seitenplan bis zum Relaunch"
          untertitel="Vier Arbeitsschritte, die in jedem Projekt gleich ablaufen. Sie geben jeden Schritt frei, bevor der nächste beginnt."
          items={WD_LEISTUNGEN}
        />

        <CtaZeile text="Unverbindliches Angebot innerhalb von 24 Stunden an 7 Tagen die Woche" />

        <Abschnitt voll tag="Umzug" titel="Website Relaunch ohne vermeidbare Ranking-Verluste" id="relaunch">
          <Absatz>
            Beim Website Relaunch gehen Besucher meist nicht wegen des neuen Designs verloren, sondern weil alte Adressen ins Leere führen. Darum gehört die Liste der Weiterleitungen bei uns zum Angebot und nicht zur Nacharbeit.
          </Absatz>
          <Tabelle
            beschriftung="Ablauf eines Website Relaunchs in vier Phasen"
            spalten={['Phase', 'Was passiert']}
            zeilen={WD_RELAUNCH_ZEILEN}
            fussnote="Grundlage: Google Search Central, Website mit URL-Änderungen umziehen (Abruf: 23.12.2026)."
          />
          <Absatz style={{ marginTop: '1rem', marginBottom: 0 }}>
            {maWersjeDe('/narzedzia/checklista-migracji-strony') && (
              <>Alle Prüfpunkte zum Abhaken enthält die kostenlose <Link href="/narzedzia/checklista-migracji-strony" style={LINK}>Website Relaunch Checkliste</Link>. </>
            )}
            {maWersjeDe('/narzedzia/sprawdz-przekierowania-hreflang') && (
              <>Einzelne Adressen testen Sie mit dem <Link href="/narzedzia/sprawdz-przekierowania-hreflang" style={LINK}>Weiterleitungs-Prüfer</Link>.</>
            )}
          </Absatz>
        </Abschnitt>

        <Abschnitt tag="Budget" szklo titel="Was kostet eine Website? Preise ohne Anfrageformular" id="preise">
          <Absatz>
            Den Einstiegspreis nennen wir offen, das genaue Angebot folgt nach einem kurzen Gespräch über Seitenzahl, Texte und Schnittstellen.
          </Absatz>
          <Tabelle
            beschriftung="Preise für Webdesign und Website Relaunch (netto)"
            spalten={['Leistung', 'Preis', 'Umfang']}
            zeilen={WD_PREIS_ZEILEN}
            preisSpalte={1}
            fussnote={PREIS_HINWEIS}
          />
          <Absatz style={{ marginTop: '1rem', marginBottom: 0 }}>
            {maWersjeDe('/cennik-pozycjonowania') && (
              <>Was in der laufenden Betreuung enthalten ist, steht unter <Link href="/cennik-pozycjonowania" style={LINK}>SEO Kosten</Link>. </>
            )}
            {maWersjeDe('/narzedzia/brief-strony-internetowej') && (
              <>Mit der <Link href="/narzedzia/brief-strony-internetowej" style={LINK}>Website-Briefing-Vorlage</Link> beschreiben Sie Ihr Projekt so, dass Angebote vergleichbar werden.</>
            )}
          </Absatz>
        </Abschnitt>

        <Abschnitt voll tag="Zielgruppe" titel="Für wen wir passen und für wen nicht" id="passt-das">
          <div className="ub-dwa">
            <div className="ub-strona ub-strona--tak">
              <Unterueberschrift>Gute Voraussetzungen</Unterueberschrift>
              <Liste punkte={WD_PASST} />
            </div>
            <div className="ub-strona ub-strona--nie">
              <Unterueberschrift>Dann sind andere Anbieter besser</Unterueberschrift>
              <Liste punkte={WD_PASST_NICHT} />
            </div>
          </div>
        </Abschnitt>

        <Abschnitt figura="predkosc" tag="Ladezeit" titel="Woran Sie eine schnelle Website erkennen" id="tempo">
          <Absatz>
            Google nennt drei Zielwerte für die Nutzererfahrung: größtes sichtbares Element (LCP) in höchstens 2,5 Sekunden, Reaktion auf Eingaben (INP) in höchstens 200 Millisekunden und kaum Verschiebungen im Layout (CLS höchstens 0,1). Gemessen wird bei echten Besuchern, und 75 Prozent der Seitenaufrufe sollen die Werte erreichen.
          </Absatz>
          <Absatz style={{ marginBottom: 0 }}>
            {maWersjeDe('/narzedzia/test-core-web-vitals-porownanie') ? (
              <>Ihre aktuelle Website können Sie sofort mit einem Wettbewerber vergleichen: <Link href="/narzedzia/test-core-web-vitals-porownanie" style={LINK}>Core Web Vitals Vergleich</Link>, kostenlos und ohne Anmeldung.</>
            ) : (
              'Ihre aktuelle Website prüfen wir vor dem Angebot kostenlos.'
            )}
          </Absatz>
        </Abschnitt>

        <Faq eintraege={WD_FAQ} titel="Häufige Fragen an unsere Webdesign Agentur" id="faq" />

        <div className="container" style={{ maxWidth: 'var(--w-kolumna)', margin: '0 auto', paddingBottom: '3.5rem' }}>
          <ZrodlaDe zrodla={WD_QUELLEN} />
        </div>
      </Seite>
    </>
  );
}
