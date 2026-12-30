import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import Hero from '@/components/Hero';
import HeroKlienci from '@/components/HeroKlienci';
import WhyUs from '@/components/WhyUs';
import Results from '@/components/Results';
import DarmoweNarzedzia from '@/components/DarmoweNarzedzia';
import PanelShowcase from '@/components/PanelShowcase';
import PasekCtaMobile from '@/components/PasekCtaMobile';
import { Reveal } from '@/components/ScrollReveal';
import Proces from '@/components/service/Proces';
import { Karten, Preise, Referenzen, Faq, fest } from './UslugiBausteine';
import { HOME_LEISTUNGEN, HOME_VORTEILE, HOME_SCHRITTE, HOME_FAQ } from '@/lib/de/home';
import { WSTEP_OFERTY } from '@/lib/wstepOferty';
import { maWersjeDe } from '@/lib/stronyDe';

/** Abschnittskopf der Startseite: Etikett mit ✳, H2 links, Einleitung rechts (Raster: app/glowna.css und app/r7-de.css). */
function Kopf({ tag, titel, text }) {
  return (
    <Reveal className="section-header">
      <div className="section-tag">{tag}</div>
      <h2 lang="de">{titel}</h2>
      <p lang="de">{fest(text)}</p>
    </Reveal>
  );
}

export default function HomeDe() {
  const leistungen = HOME_LEISTUNGEN.filter((l) => maWersjeDe(l.schluessel)).map((l) => ({ ...l, href: l.schluessel }));
  // Einleitung der Leistungen (WSTEP_OFERTY.de, Wortlaut unverändert) steht seit Runde 7 unter den Karten:
  // erster Satz links, der Rest rechts. Vorher standen zwei Absätze vor der ersten Karte.
  const [kernsatz, ...weitereSaetze] = WSTEP_OFERTY.de.split(/(?<=\.)\s+/);
  return (
    <>
      <Header />
      {/* 18.11.2026 + 22.11.2026: pelna kompozycja pasma gor jak na PL/EN (.gory-oferta -> #why-us -> wyniki -> narzedzia),
          z zachowaniem 100% niemieckich fraz i sekcji (HOME_VORTEILE w #arbeitsweise).
          25.12.2026 (runda 7): kolejnosc jak w app/[locale]/page.js - wyniki, cennik, panel, narzedzia, Vorgehen, pytania.
          Sekcje #arbeitsweise i #vorgehen maja wzor naglowka strony glownej; uklad w app/r7-de.css. */}
      <main className="glowna" style={{ overflowX: 'clip' }}>
        <Hero locale="de" />
        <div className="gory-oferta" data-kursor="obraz" data-petla="">
          <div className="styk-mgla" aria-hidden="true"><span /><span /></div>
          <div className="chmury-dryf" aria-hidden="true"><span /><span /></div>
          <HeroKlienci />
          <Karten
            id="uslugi"
            tag="Angebot"
            titel="Unsere Leistungen"
            untertitel="SEO-Strategien, die Marken in Google und in KI-Antworten sichtbar machen."
            items={leistungen}
            ciemne
            figury={['wzrost', 'lista', 'rozmowa', 'lupa', 'mapa', 'umowa', 'cel']}
            nachsatz={(
              <>
                <p lang="de">{fest(kernsatz)}</p>
                {weitereSaetze.length > 0 && <p lang="de">{fest(weitereSaetze.join(' '))}</p>}
              </>
            )}
          />
        </div>

        <WhyUs isMainContent={true} />

        <div style={{ color: 'var(--color-text-main)', overflowX: 'clip' }}>
          {/* Fünf Arbeitsgrundsätze: Text ohne Rahmen, nummerierte Spalten mit Linie (keine Karten, weil nichts zu klicken oder zu vergleichen ist). */}
          <section id="arbeitsweise" className="de-pasmo" style={{ scrollMarginTop: '110px' }}>
            <div className="container">
              <Kopf
                tag="Arbeitsweise"
                titel={<>Warum <span style={{ whiteSpace: 'nowrap' }}>AI SEO COMPANY</span></>}
                text="Wir bauen Lösungen auf Analysedaten und auf dem Wissen darüber, wie Kunden Kaufentscheidungen treffen. Als KI SEO Agentur aus Warschau führen wir SEO, Analytik und Content in einem Team, sodass nichts losgelöst vom Rest optimiert wird."
              />
              <Reveal>
                <ul className="de-punkte" lang="de">
                  {HOME_VORTEILE.map((punkt) => <li key={punkt}>{fest(punkt)}</li>)}
                </ul>
              </Reveal>
            </div>
          </section>

          <Referenzen id="portfolio" tag="Ergebnisse" titel="Referenzen mit Messwerten" />
        </div>

        <Results />

        {/* Preise direkt nach den Ergebnissen, Kundenportal und Tools danach (wie PL und EN). */}
        <Preise id="cennik" titel="Transparente Pakete ohne versteckte Kosten" />

        <PanelShowcase locale="de" />

        <DarmoweNarzedzia locale="de" />

        {/* Vier Schritte als Achse: eine Linie mit Markern statt Glaskarten. */}
        <section id="vorgehen" className="de-pasmo de-pasmo--ton" style={{ scrollMarginTop: '110px' }}>
          <div className="container">
            <Kopf tag="Ablauf" titel="Unser Vorgehen" text="Von der Analyse bis zur Messung in Google und in KI-Antworten." />
            <Reveal>
              <div lang="de">
                <Proces etykieta="Schritt" kroki={HOME_SCHRITTE.map((s) => ({ tytul: fest(s.titel), tresc: <p>{fest(s.text)}</p> }))} />
              </div>
            </Reveal>
          </div>
        </section>

        <div className="w-noc-panele" data-kursor="ciemne">
          <Faq
            eintraege={HOME_FAQ}
            titel="Häufige Fragen zur Zusammenarbeit"
            wariant="panel"
            stopkaLink={{
              href: '/porownania',
              label: 'SEO-Abrechnungsmodelle und Agentur-Alternativen im Vergleich',
            }}
          />
        </div>
        <Contact isMainContent={true} />
      </main>
      <Footer />
      <PasekCtaMobile />
    </>
  );
}
