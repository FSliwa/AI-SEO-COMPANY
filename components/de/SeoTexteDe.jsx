// Deutsche Leistungsseite /de/seo-texte-schreiben (24.11.2026; Schluessel PL: /copywriting-seo).
import { Seite, Tabelle, CtaZeile, Faq } from './UslugiBausteine';
import { UmStrona, UmGlowa, UmKroki } from '@/components/uslugi-male/Klocki';
import { DeHero, DeSek, DeBoki, DeFilary } from '@/components/uslugi-male/De';
import { ScenaTekst, Kartka } from '@/components/uslugi-male/Sceny';
import AnswerBox from '@/components/AnswerBox';
import { ZrodlaDe } from '@/components/de/narzedzia/UkladDe';
import { Link } from '@/i18n/routing';
import { wpisDe, urlDe, maWersjeDe } from '@/lib/stronyDe';
import { PREISE, PREIS_HINWEIS } from '@/lib/de/uslugiGemeinsam';
import {
  TEXTE_KURZANTWORT,
  TEXTE_BAUSTEINE,
  TEXTE_VERGLEICH_ZEILEN,
  TEXTE_PAKET_ZEILEN,
  TEXTE_PROZESS_SCHRITTE,
  TEXTE_FAQ,
  TEXTE_QUELLEN,
} from '@/lib/de/seoTexteDe';

const KLUCZ = '/copywriting-seo';

export default function SeoTexteDe() {
  const w = wpisDe(KLUCZ);
  const url = urlDe(KLUCZ) || 'https://www.ai-seo-company.pl/de/seo-texte-schreiben';

  const serviceDe = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: 'SEO-Texte & B2B-Fachtexte in monatlichen SEO-Paketen',
    description: w?.opis ?? TEXTE_KURZANTWORT,
    serviceType: 'SEO Copywriting & KI-zitierbare Fachredaktion',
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
        name: 'SEO Standard (inklusive 2 SEO-Inhalten pro Monat)',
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
        name: 'SEO Premium (inklusive 4 SEO-Inhalten pro Monat & KI-Monitoring)',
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
      {
        '@type': 'Offer',
        name: 'Booster Pack (Neue Next.js-Website inklusive laufender SEO-Betreuung)',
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
      <Seite krumen="SEO-Texte schreiben">
        <UmStrona className="um-copy">
        <DeHero
          tlo="papier"
          scena={<ScenaTekst />}
          kicker="SEO Copywriting · Inhalte im SEO-Paket"
          h1={w?.h1 ?? 'SEO-Texte schreiben lassen: B2B-Fachtexte und KI-zitierbare Inhalte im Paket'}
          lead="Gute Fachbeiträge und Leistungsseiten entstehen nicht zum Kilopreis pro Wort. Bei uns sind Redaktion, 10-Felder-Briefing, Quellenprüfung und interne Verlinkung fest in Ihre monatliche SEO-Betreuung eingebettet - mit 1-Klick-Freigabe im Kundenportal und vollen Nutzungsrechten."
          cta="Paket mit SEO-Texten anfragen"
        />

        <DeBoki id="kurzantwort" klasa="um-sek--ciasno um-odp-de" titel="Kurzantwort: Wie funktioniert SEO Copywriting bei AI SEO COMPANY?">
          <AnswerBox etykieta="Kurzantwort">
            <p lang="de" style={{ margin: 0 }}>{TEXTE_KURZANTWORT}</p>
          </AnswerBox>
</DeBoki>

        <DeFilary
          tag="Leistungen" id="qualitaetsstandard"
          klasa="um-sek--papier"
          figury={['lupa', 'rozmowa', 'klaster', 'umowa']}
          titel="Vier Bausteine für B2B-Fachtexte und KI-zitierbare Inhalte"
          untertitel="Warum wir beim SEO-Texte-Schreiben auf Information Gain, Answer-First-Absätze und Primärquellen statt auf künstliche Wortvorgaben setzen."
          items={TEXTE_BAUSTEINE}
        />

        <CtaZeile text="Redaktions- & SEO-Paket anfragen (Antwort in 24 Std. an 7 Tagen die Woche)" />

        <DeSek id="unterschied-copywriting" klasa="um-sek--ciasno">
<UmGlowa tag="Vergleich" h2="SEO Copywriting vs. klassischer Werbetext oder Textbörse">
          <p className="um-p">
            Wer isoliert einzelne SEO Texte schreiben lassen möchte, erhält auf Textbörsen häufig austauschbare Zusammenfassungen bestehender Suchergebnisse - abgerechnet nach Wortanzahl. Im B2B-Umfeld überzeugt das weder Einkäufer noch moderne Such- und Antwortsysteme. Entscheidend ist die Verbindung aus klarer Suchintention, neuen Sachinformationen und sauberer Einbettung in Ihre Gesamtseite:
          </p>
</UmGlowa>
<div className="um-tabela-mocna">
          <Tabelle
            beschriftung="Methodenvergleich: Isolierte Textbestellung vs. integriertes SEO Copywriting"
            spalten={['Kriterium', 'Klassischer Werbetext / Wortpreis-Modell', 'Unser SEO Copywriting im Monats-Retainer']}
            zeilen={TEXTE_VERGLEICH_ZEILEN}
            fussnote="Hinweis: Google bestätigt in der Search-Central-Dokumentation ausdrücklich, dass es keine bevorzugte Wortanzahl für Rankings gibt (siehe Quelle 1)."
          />
</div>
</DeSek>

        <DeSek id="preise" klasa="um-sek--papier">
<UmGlowa tag="Preise" h2="Was kosten SEO-Texte? Umfang in unseren Monatspaketen">
          <p className="um-p">
            Wir kalkulieren keinen Einzelpreis pro Artikel oder Zeichen. Texte entfalten ihre Wirkung erst im Zusammenspiel mit schnellen Ladezeiten, sauberer Indexierung und themennahen Backlinks - deshalb liefern wir Inhalte ausschließlich innerhalb unserer laufenden{' '}
            {maWersjeDe('/pozycjonowanie-stron-internetowych') ? (
              <Link href="/pozycjonowanie-stron-internetowych">B2B-SEO-Betreuung</Link>
            ) : (
              'B2B-SEO-Betreuung'
            )}
            :
          </p>
</UmGlowa>

          <Tabelle
            beschriftung="Enthaltene Inhalte und Konditionen in unseren SEO-Paketen (netto)"
            spalten={['Paket', 'Preis (netto)', 'Vertragslaufzeit', 'Enthaltene Inhalte & Leistungen']}
            zeilen={TEXTE_PAKET_ZEILEN}
            fussnote={`${PREIS_HINWEIS} Im Booster Pack weist unsere Preisseite keine feste monatliche Textanzahl aus, da in der Startphase Seitenarchitektur und Kerntexte des Neubaus entstehen.`}
          />
          <p className="um-p">
            Die Paketübersicht zählt bewusst Inhalte pro Monat statt Zeichen: Ob eine kaufnahe Leistungsseite, eine Kategorieseite oder ein technischer Leitfaden Priorität hat, ergibt sich aus dem gemeinsamen Redaktionsplan. Nach Rechnungszahlung gehen sämtliche Nutzungsrechte dauerhaft auf Ihr Unternehmen über.{' '}
            {maWersjeDe('/cennik-pozycjonowania') && (
              <>Alle Konditionen im Direktvergleich finden Sie unter <Link href="/cennik-pozycjonowania">SEO Kosten</Link>.</>
            )}
          </p>
</DeSek>

        <section id="prozess" className="um-sek um-sek--noc um-sek--pisanie" lang="de">
<div className="um-srodek um-pisanie">
<div className="um-pisanie-bok">
<UmGlowa tag="Ablauf" h2="Wie wir SEO-Texte schreiben: 6 Schritte vom Keyword bis zur Messung">
          <p className="um-p">
            Jeder Beitrag durchläuft denselben dokumentierten Redaktionsprozess. Die ersten drei Schritte finden vor dem eigentlichen Formulieren statt - denn ein unscharfes Briefing lässt sich später durch Stilistik nicht mehr retten:
          </p>
</UmGlowa>
<Kartka ile={TEXTE_PROZESS_SCHRITTE.length} />
</div>
<UmKroki className="um-pisanie-kroki" kroki={TEXTE_PROZESS_SCHRITTE} />
</div>
</section>
<DeSek klasa="um-sek--brzoskwinia">
<div className="um-tekst um-duzy">
<h3>Kostenlose Vorlagen & Live-Prüfung unserer Methode</h3>
          <p className="um-p">
            Sie können unsere Arbeitsweise vorab ohne Erstgespräch prüfen:{' '}
            {maWersjeDe('/narzedzia/brief-dla-copywritera') && (
              <>Laden Sie unsere <Link href="/narzedzia/brief-dla-copywritera">Briefing Vorlage für Texter (10 Felder als PDF)</Link> herunter, </>
            )}
            {maWersjeDe('/narzedzia/dobor-slow-kluczowych') && (
              <>strukturieren Sie Themencluster ohne Kannibalisierung mit der <Link href="/narzedzia/dobor-slow-kluczowych">Keyword Recherche Vorlage</Link> </>
            )}
            {maWersjeDe('/narzedzia/sprawdz-cytowalnosc-strony-ai') && (
              <>und testen Sie bestehende URLs live im Browser über <Link href="/narzedzia/sprawdz-cytowalnosc-strony-ai">GEO-Zitierbarkeit prüfen</Link>.</>
            )}
          </p>
</div>
</DeSek>

        <Faq eintraege={TEXTE_FAQ} titel="Häufige Fragen zu SEO-Texten & Copywriting" id="faq" />

        <div className="um-srodek um-zrodla">
          <ZrodlaDe zrodla={TEXTE_QUELLEN} />
        </div>
        </UmStrona>
      </Seite>
    </>
  );
}
