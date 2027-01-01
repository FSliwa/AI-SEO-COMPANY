import { Seite, Hero, Absatz, Unterueberschrift, Preise, CtaZeile, Faq, LINK, fest } from './UslugiBausteine';
import { Pas, Glowa, Mapa } from '@/components/lokalne/Klocki';
import Wiersze from '@/components/Wiersze';
import { Link } from '@/i18n/routing';
import { PREISE } from '@/lib/de/uslugiGemeinsam';
import { POLEN_GRUENDE, POLEN_SCHRITTE, POLEN_FAQ, POLEN_QUELLE } from '@/lib/de/seoAgenturPolen';
import { wpisDe, maWersjeDe, urlDe } from '@/lib/stronyDe';

export default function SeoAgenturPolenDe() {
  const w = wpisDe('/seo-agentur-polen');
  const url = urlDe('/seo-agentur-polen');
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: 'SEO für den polnischen Markt',
    description: 'SEO und Generative Engine Optimization für Unternehmen aus dem DACH-Raum, die in Polen gefunden werden wollen: polnische Keywords, Inhalte, Technik und Reporting.',
    serviceType: 'Search engine optimization',
    url,
    inLanguage: 'de',
    provider: { '@id': 'https://www.ai-seo-company.pl/#organization' },
    areaServed: { '@type': 'Country', name: 'Polen' },
    availableLanguage: ['de', 'pl', 'en'],
    offers: {
      '@type': 'Offer',
      name: 'SEO Standard',
      priceCurrency: 'EUR',
      price: PREISE.standard,
      priceSpecification: { '@type': 'UnitPriceSpecification', priceCurrency: 'EUR', price: PREISE.standard, unitCode: 'MON', valueAddedTaxIncluded: false },
      availability: 'https://schema.org/InStock',
      url,
    },
  };
  return (
    <Seite krumen="SEO Agentur Polen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <Hero
        kicker="SEO Agentur Polen"
        h1={w.h1}
        lead="SEO Polen für Unternehmen aus dem DACH-Raum: Wir sind eine SEO Agentur in Warschau und bringen Ihr Unternehmen im polnischen Markt in Google und in KI-Antworten nach vorn. Polnische Keywords, Inhalte, Technik und Reporting aus einer Hand, mit Monatsvertrag und transparenten Preisen in Euro."
        cta="Anfrage für den Markteintritt senden"
      />
      <Pas ton="pomarancz">
        <Glowa lang="de" tag="Vorteile" tytul="Warum SEO für Polen aus Warschau?">
          <p lang="de">Der polnische Suchmarkt hat eigene Keywords, eigene Konkurrenten und eine eigene Sprache.</p>
        </Glowa>
        <Mapa>
          <Wiersze pozycje={POLEN_GRUENDE.map((k) => ({ tytul: fest(k.titel), tresc: <><p><strong>{k.kicker}</strong></p><p>{fest(k.text)}</p></> }))} />
        </Mapa>
      </Pas>

        <Pas ton="brzoskwinia" id="markt">
          <div className="lb-bok">
            <div className="lb-bok-glowa">
              <div className="section-tag">Marktdaten</div>
              <h2 lang="de">Der polnische Suchmarkt in einer Zahl</h2>
            </div>
            <div>
        <p className="lb-wielki" lang="de">Google ist auch in Polen die dominierende Suchmaschine: Nach StatCounter lag der Marktanteil von Google an der Suche in Polen im {POLEN_QUELLE.zeitraum} bei <strong className="lb-procent">{POLEN_QUELLE.wert}</strong> (alle Plattformen zusammen). Wer in Polen gefunden werden will, muss also vor allem in Google sichtbar sein, und zwar mit Inhalten in der Sprache der Suchenden.</p>
        <Absatz style={{ fontSize: '0.875rem', color: 'var(--w-tusz-2)', marginBottom: 0 }}>Quelle: <a href={POLEN_QUELLE.url} style={LINK} rel="noopener noreferrer" target="_blank">{POLEN_QUELLE.text}</a>, Zeitraum {POLEN_QUELLE.zeitraum}, von uns gelesen am {POLEN_QUELLE.gelesen}.</Absatz>
            </div>
          </div>
        </Pas>

        <Pas ton="noc" id="vorgehen">
          <div className="lb-bok">
            <div className="lb-bok-glowa">
              <div className="section-tag">Ablauf</div>
              <h2 lang="de">Markteintritt in Polen: Unser Vorgehen</h2>
            </div>
            <div>
          <ol className="lb-os lb-os--num" lang="de">
            {POLEN_SCHRITTE.map(([t, x]) => <li key={t} data-w-oknie=""><p><strong>{t}:</strong> {x}</p></li>)}
          </ol>
        <Absatz style={{ marginBottom: 0 }}>Wenn Sie zuerst die technische Lage Ihrer Website klären möchten, beginnen wir mit einem {maWersjeDe('/audyt-seo') ? <Link href="/audyt-seo" style={LINK}>SEO Audit</Link> : 'SEO Audit'}{maWersjeDe('/narzedzia/audyt-seo') && <>; für einen ersten Überblick gibt es das <Link href="/narzedzia/audyt-seo" style={LINK}>kostenlose SEO Audit</Link></>}. Wie Sie als B2B-Unternehmen mit SEO Anfragen gewinnen, beschreiben wir unter {maWersjeDe('/pozycjonowanie-stron-internetowych') ? <Link href="/pozycjonowanie-stron-internetowych" style={LINK}>B2B SEO</Link> : 'B2B SEO'}.</Absatz>
            </div>
          </div>
        </Pas>

        <Pas id="team">
          <div className="lb-bok">
            <div className="lb-bok-glowa">
              <div className="section-tag">TEAM</div>
              <h2 lang="de">Ihr Ansprechpartner in Warschau</h2>
            </div>
            <div>
        <Absatz>AI SEO COMPANY ist eine Marke der AI SIGNALS COMPANY Prosta Spółka Akcyjna mit Sitz in Warschau. Auf Anfragen antworten wir innerhalb von 24 Stunden an 7 Tagen die Woche, und die Antwort kommt von der Person, die das SEO Ihrer Website betreut. {maWersjeDe('/o-nas') ? <>Mehr über das Team lesen Sie unter <Link href="/o-nas" style={LINK}>Über uns</Link>.</> : null}</Absatz>
        <Unterueberschrift>Preise in Euro</Unterueberschrift>
        <Absatz style={{ marginBottom: 0 }}>Für Polen gelten dieselben Pakete wie für alle Kunden, alle Preise netto in Euro. Die Pakete im Überblick finden Sie direkt unten.</Absatz>
            </div>
          </div>
        </Pas>
      <CtaZeile text={'Unverbindlich anfragen\u00a0- Antwort in 24\u00a0Stunden an 7 Tagen die Woche'} />

      <Preise />
      <Faq eintraege={POLEN_FAQ} titel="Häufige Fragen zu SEO in Polen" />
    </Seite>
  );
}
