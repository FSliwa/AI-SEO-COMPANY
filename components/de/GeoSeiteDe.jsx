// Deutsche GEO-Hubseite (/de/ki-suchoptimierung), Gruppe de-geo. Gleiche Abschnitte und Fakten wie
// components/GeoPageClient.jsx (PL), Texte in lib/de/geo.js. Serverkomponente; Header, Footer, Contact, AppleFaq und
// Reveal sind Client-Komponenten aus dem Bestand. JSON-LD: ServiceSchema (variant geo, Daten in lib/serviceSchema.de.js),
// ein FAQPage mit 7 FAQ und 8 Karten (AppleFaq extraSchema), Brotkrumen.
// Links nur zu deutschen Seiten (maWersjeDe / hrefDe): ohne Zielseite bleibt reiner Text.
import Header from '@/components/Header';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import AppleFaq from '@/components/service/AppleFaq';
import ServiceSchema from '@/components/ServiceSchema';
import AnswerBox from '@/components/AnswerBox';
import CompareTable from '@/components/CompareTable';
import { Reveal } from '@/components/ScrollReveal';
import Proces from '@/components/service/Proces';
import Rozmowa from '@/components/ai/Rozmowa';
import '@/components/Wiersze.css';
import '@/components/ai/ai.css';
import { Link } from '@/i18n/routing';
import { hrefDe, maWersjeDe, STRONY_DE } from '@/lib/stronyDe';
import { BylineDe, faqFuerAppleFaq } from '@/components/de/GeoBausteineDe';
import { KOPF, MESSUNG_KARTEN, ANGEBOT, MASSNAHMEN, FAQ, KARTEN, KARTEN_SCHEMA, MESSUNG, FUER_WEN, AGENTUR, TECHNIK, PLAN, STAND } from '@/lib/de/geo';

const SCHLUESSEL = '/pozycjonowanie-w-ai';
const linkStyl = { textDecoration: 'underline' };
/** Link auf eine deutsche Seite (Schlüssel = polnischer Pfad) oder reiner Text, wenn es sie nicht gibt. */
function Verweis({ schluessel, children }) {
  return maWersjeDe(schluessel) ? <Link href={schluessel} style={linkStyl}>{children}</Link> : <>{children}</>;
}

function Karte({ k }) {
  const hatLink = k.schluessel && maWersjeDe(k.schluessel);
  return (
    <li id={k.id} className="wiersz" data-w-oknie="">
      <h3 lang="de" className="wiersz-tytul">{k.frage}</h3>
      <div className="wiersz-tresc">
        <p lang="de">{k.antwort}</p>
        {k.quelle && (
          <p lang="de" className="ai-zrodlo">
            Quelle: {k.quelle.url ? <a href={k.quelle.url} rel="noopener" style={linkStyl}>{k.quelle.text}</a> : k.quelle.text}
            {k.quelle.data ? `, ${k.quelle.data}.` : ''}
          </p>
        )}
        {hatLink && (
          <p className="ai-wiecej">
            {k.kotwica
              ? <a href={`${hrefDe(k.schluessel)}${k.kotwica}`}>{k.ankertext} →</a>
              : <Link href={k.schluessel}>{k.ankertext} →</Link>}
          </p>
        )}
      </div>
    </li>
  );
}

function Glowa({ tag, titel, children }) {
  return (
    <div className="section-header ai-glowa">
      {tag && <div className="section-tag">{tag}</div>}
      <h2 lang="de" className="w-kropka">{titel}</h2>
      {children}
    </div>
  );
}

export default function GeoSeiteDe() {
  const reg = STRONY_DE[SCHLUESSEL];
  return (
    <main style={{ backgroundColor: 'var(--color-bg-surface)', color: 'var(--color-text-main)', minHeight: '100vh', overflowX: 'hidden' }}>
      <Header />
      <Breadcrumbs pl="Generative Engine Optimization" en="Generative Engine Optimization" de="Generative Engine Optimization" />

      <section className="sekcja-po-okruszkach">
        <div className="container">
          <Reveal className="hero-2kol hero-uklad">
            <div className="section-tag">{KOPF.tag}</div>
            <h1 lang="de" style={{ fontSize: 'var(--w-h1)', lineHeight: 1.12, fontWeight: 500, letterSpacing: '-0.025em', margin: '0 0 1.25rem', color: 'var(--color-text-dark)', hyphens: 'manual', overflowWrap: 'break-word' }}>{reg.h1}</h1>
            <div className="hero-cta-row" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {maWersjeDe('/sprawdz-widocznosc-w-ai') && (
                <Link href="/sprawdz-widocznosc-w-ai" className="hero-btn-primary" data-cta="geo_hero_checker">{KOPF.ctaPruefen}{' '}<span aria-hidden="true">→</span></Link>
              )}
              <a href="#kontakt" className="hero-btn-secondary" data-cta="geo_hero_audit">{KOPF.ctaAudit}</a>
            </div>
            <BylineDe stand={STAND} />
            <div className="hero-bok">
              <AnswerBox etykieta="Kurz gesagt"><p lang="de" style={{ margin: 0 }}>{KOPF.antwort}</p></AnswerBox>
            </div>
          </Reveal>
        </div>
      </section>

      <Rozmowa lang="de" />

      <section className="ai-sek" lang="de">
        <div className="ai-szer">
          <Glowa tag="Messwerte" titel={MESSUNG_KARTEN.titel} />
          <ul className="wiersze">
            {MESSUNG_KARTEN.karten.map(([h, p]) => (
              <li key={h} className="wiersz" data-w-oknie="">
                <h3 lang="de" className="wiersz-tytul">{h}</h3>
                <div className="wiersz-tresc"><p lang="de">{p}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="kosten" className="ai-sek ai-sek--bez-gory">
        <div className="ai-szer">
          <Glowa tag="Preise" titel={ANGEBOT.titel}>
            <p lang="de">
              {ANGEBOT.einleitung}{' '}
              <Verweis schluessel={ANGEBOT.einleitungLinkSchluessel}>{ANGEBOT.einleitungLinkText}</Verweis>.
            </p>
          </Glowa>
          <div className="ai-ceny">
            {ANGEBOT.karten.map((o, i) => (
              <div key={o.name} className={`ai-cena ai-cena--${i}`}>
                <h3 lang="de">{o.name}</h3>
                <p className="ai-kwota">{o.preis}</p>
                <p lang="de" className="ai-jedn">{o.einheit}</p>
                <ul lang="de">{o.punkte.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="ai-ceny-pod"><p lang="de">{ANGEBOT.hinweis}</p></div>
          <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {maWersjeDe('/pozycjonowanie-w-ai/audyt-widocznosci') ? (
              <Link href="/pozycjonowanie-w-ai/audyt-widocznosci" className="btn btn-primary" data-cta="geo_offer_audit">
                KI-Sichtbarkeit Audit im Detail (235 € netto) →
              </Link>
            ) : (
              <a href="#kontakt" className="btn btn-primary" data-cta="geo_offer_audit">{KOPF.ctaAudit}</a>
            )}
            {maWersjeDe('/pozycjonowanie-w-ai/cennik') && (
              <Link href="/pozycjonowanie-w-ai/cennik" className="btn btn-secondary" data-cta="geo_offer_pricing">
                GEO Kosten & Preismodelle vergleichen →
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="ai-sek" lang="de">
        <div className="ai-szer">
          <Glowa tag="Kundenfragen" titel="Fragen zur KI-Sichtbarkeit, die wir beantworten" />
          <ul className="wiersze ai-pytania">
            {KARTEN.map((k) => <Karte key={k.id} k={k} />)}
          </ul>
        </div>
      </section>

      <section className="ai-sek ai-papier" lang="de">
        <div className="ai-szer">
          <Glowa tag="Messung" titel={MESSUNG.titel}><p lang="de">{MESSUNG.einleitung}</p></Glowa>
          <CompareTable caption={MESSUNG.caption} columns={MESSUNG.spalten} rows={MESSUNG.zeilen} przypis={MESSUNG.fussnote} />
          <div className="ai-tekst"><p lang="de">{MESSUNG.fazit}</p></div>
        </div>
      </section>

      <section className="ai-sek" lang="de">
        <div className="ai-szer">
          <Glowa tag="Für wen" titel={FUER_WEN.titel}><p lang="de">{FUER_WEN.einleitung}</p></Glowa>
          <div className="ai-tak-nie">
            <div>
              <h3 lang="de">{FUER_WEN.sinnvoll.titel}</h3>
              <ul lang="de">{FUER_WEN.sinnvoll.punkte.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
            <div>
              <h3 lang="de">{FUER_WEN.nochNicht.titel}</h3>
              <ul lang="de">
                {FUER_WEN.nochNicht.punkte.map((p) => (
                  <li key={p.text}>
                    {p.text}
                    {p.link && <> <Verweis schluessel={p.link.schluessel}>{p.link.text}</Verweis>{p.nachLink}</>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="ai-sek ai-sek--bez-gory" lang="de">
        <div className="ai-szer ai-dwie">
          <Glowa tag="Agentur" titel={AGENTUR.titel} />
          <div className="ai-tekst">
            <p lang="de">
              {AGENTUR.intro} <Verweis schluessel={AGENTUR.introLink.schluessel}>{AGENTUR.introLink.text}</Verweis>.
            </p>
            <h3 lang="de">{AGENTUR.monatTitel}</h3>
            <p lang="de">{AGENTUR.monat}</p>
            <h3 lang="de">{AGENTUR.fragenTitel}</h3>
            <ol lang="de">{AGENTUR.fragen.map((f) => <li key={f}>{f}</li>)}</ol>
            <h3 lang="de">{AGENTUR.messTitel}</h3>
            <p lang="de">
              {AGENTUR.mess}{' '}
              {maWersjeDe(AGENTUR.messLink.schluessel) ? <Verweis schluessel={AGENTUR.messLink.schluessel}>{AGENTUR.messLink.text}</Verweis> : null}
              {maWersjeDe(AGENTUR.messLink.schluessel) ? '.' : ''}
            </p>
          </div>
        </div>
      </section>

      <section className="ai-sek ai-noc w-ciemne" lang="de">
        <div className="ai-szer">
          <Glowa tag="Technik" titel={TECHNIK.titel} />
          <ul lang="de" className="ai-technika">
            {TECHNIK.punkte.map((p) => (
              <li key={p.text}>
                {p.text}
                {p.extern && <a href={p.extern.url} rel="noopener" style={linkStyl}>{p.extern.text}</a>}
                {p.nach}
              </li>
            ))}
          </ul>
          <p lang="de" className="ai-dopisek">
            {TECHNIK.nachweis} <a href="/de/llms.txt" style={linkStyl}>{TECHNIK.nachweisLinkText}</a> {TECHNIK.nachweisSchluss}
          </p>
        </div>
      </section>

      <section className="ai-sek" lang="de">
        <div className="ai-szer">
          <Glowa tag="Zeitplan" titel={PLAN.titel} />
          <p className="ai-podpis-tab">{PLAN.caption}</p>
          <Proces
            etykieta={PLAN.spalten[0].label}
            Tytul="div"
            kroki={PLAN.zeilen.map((z) => ({
              tytul: z[PLAN.spalten[0].key],
              tresc: (
                <>
                  {PLAN.spalten.slice(1).map((c) => <p key={c.key}><span className="ai-panel-etykieta">{c.label}</span> {z[c.key]}</p>)}
                </>
              ),
            }))}
          />
          <p className="ai-przypis">{PLAN.fussnote}</p>
        </div>
      </section>

      <section className="ai-sek ai-sek--bez-gory" lang="de">
        <div className="ai-szer ai-dwie">
          <Glowa tag="Leistungen" titel={MASSNAHMEN.titel} />
          <ul lang="de" className="ai-zdania">{MASSNAHMEN.punkte.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      </section>

      <section className="ai-sek ai-pomarancz" lang="de">
        <div className="ai-szer ai-dwie">
          <Glowa tag="Grenzen" titel={MASSNAHMEN.ehrlichTitel} />
          <p lang="de" className="ai-uczciwie">{MASSNAHMEN.ehrlich}</p>
        </div>
      </section>

      <AppleFaq faqData={faqFuerAppleFaq(FAQ)} extraSchema={faqFuerAppleFaq(KARTEN_SCHEMA)} title="Fragen zur Generative Engine Optimization" />
      <ServiceSchema variant="geo" />
      <Contact />
      <Footer />
    </main>
  );
}
