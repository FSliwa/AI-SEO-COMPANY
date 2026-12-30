import './seo.css';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Link } from '../Lacze';
import { B2B_SAEULEN, B2B_SCHRITTE, B2B_FAQ } from '@/lib/de/seoFuerUnternehmen';
import { KONTAKT } from '@/lib/de/uslugiGemeinsam';
import { wpisDe, maWersjeDe } from '@/lib/stronyDe';
import Tytul from '../Tytul';
import Guzik from '../Guzik';
import Ikona from '../Ikony';
import Cennik from '../Cennik';
import Pytania from '../Pytania';
import Kontakt from '../Kontakt';
import Referenzen from './Referenzen';
import Vorgehen from './Vorgehen';

const KORZYSCI = ['Google Unternehmensprofil im Preis', 'Monatsbericht', 'Antwort in 24 Stunden an Werktagen'];

// Link tylko, gdy strona ma wersję niemiecką (jak dotąd).
const gdyDe = (klucz, napis) => (maWersjeDe(klucz) ? <Link href={klucz}>{napis}</Link> : napis);

// Zawartość <main> strony /de/seo-fuer-unternehmen (dawniej components/de/SeoFuerUnternehmenDe.jsx).
// ServiceSchema i metadane zostają w page.js.
export default function SeoFuerUnternehmen() {
  const w = wpisDe('/pozycjonowanie-stron-internetowych');
  return (
    <>
      <section className="d-hero" id="hero" lang="de">
        <div className="d-hero-gora pole-pomarancz">
          <div className="szer d-hero-okruszki">
            <Breadcrumbs pl="SEO für Unternehmen" en="SEO für Unternehmen" de="SEO für Unternehmen" />
            <p className="tytul-nad">B2B SEO</p>
          </div>
          <div className="d-hero-pasek">
            <h1>{w.h1}<span className="d-hero-kursor" aria-hidden="true" /></h1>
            <a href={KONTAKT.telHref} className="d-hero-sluchawka dzwoni" aria-label={`Anrufen: ${KONTAKT.tel}`} data-cta="de_hero_tel">
              <span className="kolo"><Ikona nazwa="sluchawka" /></span>
            </a>
          </div>
        </div>
        <div className="d-hero-dol pole-czarne">
          <div className="szer d-hero-uklad">
            <p className="d-hero-lead">B2B SEO bei AI SEO COMPANY: Wir sind eine SEO Agentur für Unternehmen, deren Kunden lange recherchieren, bevor sie sich melden. Technischer Audit, Inhalte und Links für B2B, Monatsvertrag ohne lange Bindung. Wir berichten über Anfragen und Umsatzbezug, nicht nur Positionen.</p>
            <div>
              <div className="d-hero-akcje">
                <Guzik href="#kontakt" jasny data-cta="de_hero">Kostenloses Angebot anfordern</Guzik>
                <a href={KONTAKT.telHref} className="odnosnik" data-cta="de_hero_tel">Anrufen: {KONTAKT.tel}</a>
              </div>
              <ul className="d-hero-korzysci">
                {KORZYSCI.map((k) => <li key={k}><Ikona nazwa="ptaszek" /><span>{k}</span></li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="d-fi pole-biale" id="leistungen" lang="de">
        <div className="szer">
          <Tytul nad="Leistungen" wstep="Die Mechanismen, die das Wachstum Ihres Geschäfts in der Google-Suche antreiben.">Was B2B SEO bei uns leistet</Tytul>
        </div>
        <ul className="d-fi-slupki">
          {B2B_SAEULEN.map((k, i) => (
            <li key={k.titel} className={i % 2 ? 'pole-pomarancz' : 'pole-brzoskwinia'}>
              <p className="d-fi-nad">{k.kicker}</p>
              <h3>{k.titel}</h3>
              <p className="d-fi-tekst">{k.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <Vorgehen
        nad="Prozess"
        tytul="So arbeiten wir"
        wstep="Eine Wachstumsstrategie in drei Schritten, gestützt auf belastbare Analysedaten."
        kroki={B2B_SCHRITTE}
        dol={<Guzik href="#kontakt" jasny data-cta="de_mid">{'Angebot anfragen\u00a0- Antwort innerhalb von 24\u00a0Stunden'}</Guzik>}
      />

      <section className="d-tx pole-biale sekcja" id="strategie" lang="de">
        <div className="szer d-tx-uklad">
          <div className="d-tx-bok"><div className="d-tx-przyklejone"><Tytul nad="Redaktion">Content und Strategie im B2B-Marketing</Tytul></div></div>
          <div className="d-tx-tresc">
            <p className="d-tx-mocne">Wir arbeiten mit Unternehmen, deren Kunden lange recherchieren, bevor sie sich überhaupt melden. Deshalb beginnt jede Zusammenarbeit mit der Frage, welche Suchanfragen diese Kunden tatsächlich zu Ihnen führen. Inhalte planen wir für eine bestimmte Phase dieses Wegs und nicht, weil „man veröffentlichen muss“: Jeder Text hat eine Aufgabe, und wir prüfen, ob er sie erfüllt.</p>
            <p>SEO, Analytik und Marketing betreut ein Team, sodass nichts losgelöst vom Rest optimiert wird. Wir arbeiten auch als Zulieferer für Marketingabteilungen und andere Agenturen, denen Kapazität fehlt.</p>
            <p>Als SEO Agentur für B2B mit Kundenportal begleiten wir Ihr Projekt langfristig: mit gründlicher technischer Analyse und fortlaufenden Maßnahmen, die Ihre Positionen verbessern.</p>
          </div>
        </div>
      </section>

      <section className="d-tx pole-brzoskwinia sekcja" id="wirkung" lang="de">
        <div className="szer d-tx-uklad">
          <div className="d-tx-bok"><div className="d-tx-przyklejone"><Tytul nad="Einflussfaktoren">SEO für Unternehmen: Von welchen Faktoren die Wirkung abhängt</Tytul></div></div>
          <div className="d-tx-tresc tekst-z-linkami">
            <p className="d-tx-mocne">Wirksames SEO für Unternehmenswebsites beruht auf drei Dingen: einer Website, die Google schnell indexiert, Inhalten, die die Fragen Ihrer Kunden beantworten, und Links von Websites mit echtem Traffic. Wir beginnen mit einem {gdyDe('/audyt-seo', 'SEO Audit')} und der Liste der Keywords, die Anfragen bringen. Im Kundenportal sehen Sie jede Woche, wie sich die Arbeit in Positionen und Anfragen niederschlägt.</p>
            <h3>SEO in Google und in KI-Antworten</h3>
            <p>Dieselben Grundlagen entscheiden, ob ChatGPT oder die KI-Antworten in Google Ihr Unternehmen nennen: Die Modelle stellen ihre Antworten aus Seiten zusammen, die gut ranken und Fragen klar beantworten. Deshalb verbinden wir SEO in Google mit der Messung der Sichtbarkeit in KI-Antworten. {maWersjeDe('/pozycjonowanie-w-ai') ? <>Umfang und Preise beschreiben wir auf der Seite <Link href="/pozycjonowanie-w-ai">Generative Engine Optimization (GEO)</Link>.</> : null}</p>
            <h3>SEO-Leistungen für B2B, CMS-Systeme und lokale Unternehmen</h3>
            <p>Je nach bestehendem System setzen wir direkt im Code oder im CMS an: neben individuell programmierten Next.js-Seiten betreuen wir spezialisiert {maWersjeDe('/pozycjonowanie-wordpress') ? <Link href="/pozycjonowanie-wordpress">WordPress SEO für Unternehmen</Link> : 'WordPress SEO'} (Plugin-Bereinigung, Ladezeit und Archiv-Indexierung) sowie {maWersjeDe('/pozycjonowanie-webflow') ? <Link href="/pozycjonowanie-webflow">Webflow SEO für B2B &amp; SaaS</Link> : 'Webflow SEO'} (CMS-Kollektionen und sauberer hreflang).</p>
            <p>Wir arbeiten in zwei Modellen: für B2B-Unternehmen, die überregional verkaufen, und für Dienstleister, die ihre Kunden in der eigenen Stadt gewinnen. Im zweiten Fall verbinden wir die Website mit dem Google Unternehmensprofil, Bewertungen und Maps. {maWersjeDe('/cennik-pozycjonowania') ? <>Pakete und Preise finden Sie unter <Link href="/cennik-pozycjonowania">SEO Kosten</Link>.</> : null}</p>
            <p>
              Für vier Branchen mit verifizierten 90-Tage-Messreihen aus der Google Search Console dokumentieren wir unsere Vorgehensweise im Detail:{' '}
              {maWersjeDe('/seo-dla-firm-budowlanych') && <><Link href="/seo-dla-firm-budowlanych">SEO für Bauunternehmen &amp; Handwerk</Link>, </>}
              {maWersjeDe('/seo-dla-firm-produkcyjnych-b2b') && <><Link href="/seo-dla-firm-produkcyjnych-b2b">Industrie-SEO für Hersteller &amp; CNC</Link>, </>}
              {maWersjeDe('/seo-dla-restauracji-i-gastronomii') && <><Link href="/seo-dla-restauracji-i-gastronomii">SEO für Restaurants &amp; Gastronomie</Link> sowie </>}
              {maWersjeDe('/seo-dla-firm-szkoleniowych-i-iso') && <><Link href="/seo-dla-firm-szkoleniowych-i-iso">SEO für Schulungsanbieter &amp; ISO-Beratung</Link>.</>}
            </p>
          </div>
        </div>
      </section>

      <Referenzen id="referenzen" tytul="B2B SEO in der Praxis" klienci={['staniax', 'tql']} />
      <Cennik lang="de" naPodstronie />
      <Pytania
        lang="de"
        tytul="Häufige Fragen zu B2B SEO"
        pytania={B2B_FAQ.map((f) => ({ id: f.id, pytanie: f.frage, odpowiedz: f.antwort }))}
      />
      <Kontakt lang="de" />
    </>
  );
}
