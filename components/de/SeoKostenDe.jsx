import { Seite, Hero, Absatz, Unterueberschrift, Tabelle, Preise, Referenzen, CtaZeile, Faq } from './UslugiBausteine';
import { zPodpisem } from '@/lib/nowa/uslugaPozycjonowanie';
import { Link } from '@/i18n/routing';
import { Zasady, CelTop3 } from '@/components/FairDeal';
import TabelaPakietow, { Zwiniete } from '@/components/nowa/r13-tabela-pakietow';
import Obietnica from '@/components/nowa/Obietnica';
import Strefa from '@/components/nowa/Strefa';
import '@/app/r13/cennik.css';
import Wiersze from '@/components/Wiersze';
import WyborPakietu from '@/components/cennik/WyborPakietu';
import '@/components/cennik/Cennik.css';
import { PREISE, FAIRE_REGELN, TOP3_REGELN, PREIS_HINWEIS } from '@/lib/de/uslugiGemeinsam';
import { KOSTEN_FAQ, KOSTEN_BEISPIELE } from '@/lib/de/seoKosten';
import { wpisDe, maWersjeDe } from '@/lib/stronyDe';
import { eur } from '@/lib/formatDe';

const e = (n) => eur(n, 'de');

export default function SeoKostenDe() {
  const w = wpisDe('/cennik-pozycjonowania');
  return (
    <Seite krumen="SEO Kosten">
      <Hero
        kicker="SEO Kosten 2026"
        h1={w.h1}
        lead={`SEO Kosten bei AI SEO COMPANY: SEO Standard startet bei ${e(PREISE.standard)} netto pro Monat, SEO Premium kostet ${e(PREISE.premium)} netto pro Monat. Das Booster Pack (${e(PREISE.booster)} netto pro Monat, mindestens 3 Monate) enthält zusätzlich eine neue Website. Monatsvertrag ohne lange Bindung und ohne versteckte Gebühren: Unten finden Sie alle Pakete mit Leistungsumfang.`}
        cta={zPodpisem('Angebot anfragen', 'Antwort in 24\u00a0Std. an\u00a07\u00a0Tagen die\u00a0Woche')}
        bok={(
          <ul className="cena-hero cn-ceny cena-hero--lista">
            {[['SEO Standard', PREISE.standard], ['SEO Premium', PREISE.premium], ['Booster Pack', PREISE.booster]].map(([name, preis]) => (
              <li key={name} className="cena-hero-poz">
                <span className="cena-hero-nazwa">{name}</span>{' '}
                <span className="cena-hero-kwota">{e(preis)}</span>{' '}
                <span className="cena-hero-netto">netto pro Monat</span>
              </li>
            ))}
          </ul>
        )}
      />

      <Preise />
      {/* Pas obietnicy jak na cenniku PL i EN (wspólny cennik pomija go poza stroną główną cennika). */}
      <Strefa><div className="szer cfz-obietnica"><Obietnica lang="de" /></div></Strefa>

      <section className="cn-sekcja cn-zakres rc-de-sekcja cfz-sekcja">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Leistungen</div>
            <h2 lang="de">Was enthalten die SEO-Pakete?</h2>
          </div>
        </div>
        <TabelaPakietow lang="de" />
        <div className="container">
          <div className="rc-de-tekst">
            <div className="rc-para">
              <div className="cfz-poz">
                <Absatz><span className="rc-glowne">Mit den Paketen von AI SEO COMPANY wissen Sie vorab, was Sie monatlich zahlen.</span></Absatz>
                <Zwiniete lang="de">
                  <Absatz>Die Preise sind so aufgebaut, dass sie sowohl für lokale B2C-Unternehmen als auch für B2B-Unternehmen mit überregionalem Geschäft passen.</Absatz>
                </Zwiniete>
              </div>
              <div className="cfz-poz">
                <Absatz><span className="rc-glowne">Wir beschränken uns nicht auf das Setzen von Links.</span></Absatz>
                <Zwiniete lang="de">
                  <Absatz>Jedes Paket enthält ein professionelles technisches Audit, die Erstellung eigener Inhalte, eine Linkaufbau-Strategie für B2B und die Optimierung der Core Web Vitals.</Absatz>
                </Zwiniete>
              </div>
            </div>
            <Unterueberschrift>Warum transparente Pakete?</Unterueberschrift>
            <div className="rc-para">
              <div className="cfz-poz">
                <Absatz><span className="rc-glowne">Wir arbeiten ohne Aktivierungs- und Ausstiegsgebühren und ohne mehrjährige Bindung.</span></Absatz>
                <Zwiniete lang="de">
                  <Absatz>Ein klarer, einfacher Preis ist die Grundlage einer partnerschaftlichen Zusammenarbeit.</Absatz>
                </Zwiniete>
              </div>
              <div className="cfz-poz">
                <Absatz><span className="rc-glowne">Jede Branche hat ihre Besonderheiten, eine eigene Zielgruppe und einen eigenen Entscheidungszyklus.</span></Absatz>
                <Zwiniete lang="de">
                  <Absatz>Deshalb gehen wir flexibel an die Strategie unserer Kunden heran. Gemeinsam legen wir die wichtigsten Conversion-Ziele fest und richten Ihr Angebot darauf aus, die passenden Interessenten zu erreichen, wenn sie sich für einen Kauf entscheiden.</Absatz>
                </Zwiniete>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaZeile />

      <section id="ueberblick" className="cn-sekcja cfz-sekcja">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Überblick</div>
            <h2 className="h-dlugi" lang="de">Suchmaschinenoptimierung: Kosten und Preise pro Monat</h2>
          </div>
          <div className="cn-budzet-wstep">
        <Absatz>Bei der Suchmaschinenoptimierung richten sich die Kosten nach dem monatlichen Leistungsumfang: Bei uns startet SEO Standard bei {e(PREISE.standard)} netto pro Monat, SEO Premium kostet {e(PREISE.premium)} netto pro Monat.</Absatz>
          </div>
          <Zwiniete lang="de">
          <div className="cn-budzet-wstep">
        <Absatz>Das Booster Pack ({e(PREISE.booster)} netto pro Monat, mindestens 3 Monate Laufzeit) enthält zusätzlich eine neue Website. Damit sind die laufenden Kosten der SEO Optimierung vorab klar kalkulierbar; alle Beträge sind Nettopreise in Euro zuzüglich gesetzlicher Umsatzsteuer.</Absatz>
          </div>
          <WyborPakietu
            opis="Paket wählen"
            start={1}
            pozycje={[
              { id: 'standard', nazwa: 'SEO Standard', kwota: e(PREISE.standard), okres: 'netto pro Monat', opis: 'Monatsvertrag; bis zu 20 Keywords, 2 Inhalte, 2 Links pro Monat' },
              { id: 'premium', nazwa: 'SEO Premium', kwota: e(PREISE.premium), okres: 'netto pro Monat', opis: 'Monatsvertrag; bis zu 50 Keywords, 4 Inhalte, 4 Links pro Monat' },
              { id: 'booster', nazwa: 'Booster Pack', kwota: e(PREISE.booster), okres: 'netto pro Monat', opis: 'mindestens 3 Monate; neue Website und vollständige SEO-Betreuung' },
            ]}
          />
          <div className="cn-de-tabele">
        <Unterueberschrift>SEO Optimierung: Kosten und SEO Preise im Überblick</Unterueberschrift>
        <Tabelle
          beschriftung="Leistungen und Preise (netto)"
          spalten={['Leistung', 'Preis', 'Laufzeit und Umfang']}
          zeilen={[
            ['SEO Standard', `ab ${e(PREISE.standard)} / Monat`, 'Monatsvertrag; bis zu 20 Keywords, 2 Inhalte, 2 Links pro Monat'],
            ['SEO Premium', `${e(PREISE.premium)} / Monat`, 'Monatsvertrag; bis zu 50 Keywords, 4 Inhalte, 4 Links pro Monat'],
            ['Booster Pack', `${e(PREISE.booster)} / Monat`, 'mindestens 3 Monate; neue Website und vollständige SEO-Betreuung'],
            ['SEO Audit (eigenständig)', `ab ${e(PREISE.audit)}`, 'einmalig; 3 bis 5 Werktage'],
            ['KI-Sichtbarkeit Audit', e(PREISE.geoAudit), 'einmalig; wird auf den ersten Monatsbeitrag angerechnet'],
            ['KI-Sichtbarkeit zu SEO Standard', `+${e(PREISE.geoZuschlag)} / Monat`, 'in SEO Premium enthalten'],
            ['Website (Next.js)', `ab ${e(PREISE.website)}`, 'einmalig; im Booster Pack im Monatspreis enthalten'],
          ]}
          fussnote={PREIS_HINWEIS}
        />
        <Unterueberschrift>Rechenbeispiele</Unterueberschrift>
        <Tabelle
          beschriftung="Was die Pakete über die Laufzeit kosten (netto)"
          spalten={['Beispiel', 'Rechnung', 'Summe']}
          zeilen={KOSTEN_BEISPIELE}
        />
        <Absatz>Auf das einzelne Keyword gerechnet: SEO Standard bietet bis zu 20 Keywords, das sind rechnerisch {e(PREISE.standard / 20)} netto je Keyword und Monat. SEO Premium bietet bis zu 50 Keywords, das sind rechnerisch {e(Math.round((PREISE.premium / 50) * 100) / 100)} netto je Keyword und Monat. Dass Keywords in die Top 10 kommen, berechnen wir nicht zusätzlich.</Absatz>
          </div>
          </Zwiniete>
        </div>
      </section>

      <section id="preisfaktoren" className="cn-sekcja cn-budzet cn-faktory">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Kalkulation</div>
            <h2 lang="de">Wovon die SEO Kosten abhängen</h2>
          </div>
          <div className="cn-budzet-wstep">
        <Absatz>Wer SEO Preise vergleicht, sollte nicht nur auf den Monatsbetrag schauen. Drei Faktoren bestimmen, wie viel Arbeit hinter einem Paket steckt:</Absatz>
          </div>
          <Wiersze
            Tytul="p"
            pozycje={[
              { tytul: 'Konkurrenz:', tresc: 'Je umkämpfter die Keywords, auf die Sie ranken möchten, desto mehr Inhalte und Links sind nötig.' },
              { tytul: 'Technischer Zustand:', tresc: 'Hat die Website Probleme bei Indexierung, Ladezeit oder Struktur, beginnt die Arbeit mit einem Audit und den Korrekturen.' },
              { tytul: 'Umfang der Inhalte:', tresc: 'Eine Domain ohne Historie braucht mehr neue Inhalte als eine Website mit etabliertem Linkprofil.' },
            ]}
          />
          <div className="cn-tekst">
        <Unterueberschrift>Günstige Angebote: Worauf Sie achten sollten</Unterueberschrift>
        <Absatz>Sehr günstige Angebote sparen meist an dem, was im Bericht nicht auffällt: an Inhalten, an Links von Websites mit echtem Traffic und an technischen Korrekturen. Prüfen Sie vor dem Preisvergleich <a href="#faire-vertraege">im Vertrag</a> drei Punkte: wie viele Keywords und Inhalte Sie pro Monat erhalten, ob die Google-Konten auf Ihr Unternehmen angelegt sind und wie lange die Kündigungsfrist ist.</Absatz>
        <Unterueberschrift>Was wir für ein Angebot brauchen</Unterueberschrift>
        <Absatz>Für ein Angebot genügen die Adresse Ihrer Website, die Liste der Leistungen oder Kategorien, die Sie bewerben möchten, und Ihr Einzugsgebiet: Stadt, Region oder ein ganzes Land. Daraus bestimmen wir das passende Paket und die Zahl der Keywords. Hat die Website technische Probleme, beginnen wir mit einem {maWersjeDe("/audyt-seo") ? <Link href="/audyt-seo">SEO Audit</Link> : "SEO Audit"}, das in jedem Paket enthalten ist.</Absatz>
          </div>
        </div>
      </section>

      <Zasady id="faire-vertraege" lang="de" etykieta="Konditionen" tytul="Fairer Vertrag: sechs Grundsätze" reguly={FAIRE_REGELN} />
      <CelTop3 id="ziel-top-3" lang="de" etykieta="Erfolgskontrolle" tytul="Ziel Top 3: So messen wir es" reguly={TOP3_REGELN} />

      <Referenzen tag="Ergebnisse" ids={['staniax', 'madamethai']} titel="Was SEO bei unseren Kunden bewirkt hat" />

      <Faq eintraege={KOSTEN_FAQ} titel="Häufige Fragen zu den SEO Kosten" />
    </Seite>
  );
}
