// Deutsche GEO-Hubseite (/de/ki-suchoptimierung), Gruppe de-geo. Gleiche Abschnitte und Fakten wie
// components/GeoPageClient.jsx (PL), Texte in lib/de/geo.js. Serverkomponente; Header, Footer, Contact, AppleFaq und
// Reveal sind Client-Komponenten aus dem Bestand. JSON-LD: ServiceSchema (variant geo, Daten in lib/serviceSchema.de.js),
// ein FAQPage mit 7 FAQ und 8 Karten (AppleFaq extraSchema), Brotkrumen.
// Links nur zu deutschen Seiten (maWersjeDe / hrefDe): ohne Zielseite bleibt reiner Text.
import Header from '@/components/Header';
import { klasaH1, klasaH2 } from '@/lib/klasaH1';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import AppleFaq from '@/components/service/AppleFaq';
import ServiceSchema from '@/components/ServiceSchema';
import AnswerBox from '@/components/AnswerBox';
import { Pomiar } from '@/components/ai/R12Geo';
import AgencjaPytania from '@/components/ai/r13-rg-Agencja';
import PytaniaPole from '@/components/ai/r13-rg-Pytania';
import ZrodlaOdpowiedzi from '@/components/ai/r13-rg-Zrodla';
import TydzienOdpowiedzi from '@/components/ai/r13-rg-Tydzien';
import { Reveal } from '@/components/ScrollReveal';
import Proces from '@/components/service/Proces';
import Rozmowa from '@/components/ai/Rozmowa';
import '@/components/Wiersze.css';
import '@/components/ai/ai.css';
import { Link } from '@/i18n/routing';
import { hrefDe, maWersjeDe, STRONY_DE } from '@/lib/stronyDe';
import { BylineDe, faqFuerAppleFaq, SCHEMATA } from '@/components/de/GeoBausteineDe';
import { KOPF, MESSUNG_KARTEN, ANGEBOT, MASSNAHMEN, FAQ, KARTEN, KARTEN_SCHEMA, MESSUNG, FUER_WEN, AGENTUR, TECHNIK, PLAN, STAND } from '@/lib/de/geo';
import '@/app/r13/ai.css';

const SCHLUESSEL = '/pozycjonowanie-w-ai';
const linkStyl = { textDecoration: 'underline' };
/** Link auf eine deutsche Seite (Schlüssel = polnischer Pfad) oder reiner Text, wenn es sie nicht gibt. */
function Verweis({ schluessel, children }) {
  return maWersjeDe(schluessel) ? <Link href={schluessel} style={linkStyl}>{children}</Link> : <>{children}</>;
}

const KARTY_WIDOK = KARTEN.map((k) => {
  const hatLink = k.schluessel && maWersjeDe(k.schluessel);
  return {
    id: k.id,
    pytanie: k.frage,
    odpowiedz: k.antwort,
    schemat: SCHEMATA[k.id],
    zrodlo: k.quelle ? (
      <p className="ai-zrodlo">
        Quelle: {k.quelle.url ? <a href={k.quelle.url} rel="noopener" style={linkStyl}>{k.quelle.text}</a> : k.quelle.text}
        {k.quelle.data ? `, ${k.quelle.data}.` : ''}
      </p>
    ) : null,
    wiecej: hatLink ? (
      <p className="ai-wiecej">
        {k.kotwica
          ? <a href={`${hrefDe(k.schluessel)}${k.kotwica}`}>{k.ankertext} →</a>
          : <Link href={k.schluessel}>{k.ankertext} →</Link>}
      </p>
    ) : null,
  };
});

// Zdania tekstu osobno, żeby pytanie mogło zapalić właściwe.
const saetze = (t) => t.split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ„])/);

function AgenturBlock() {
  const intro = saetze(AGENTUR.intro);
  const rest = intro.pop();
  const monat = saetze(AGENTUR.monat);
  const mess = saetze(AGENTUR.mess);
  const link = maWersjeDe(AGENTUR.messLink.schluessel);
  return (
    <AgencjaPytania
      mapa={['m2', 'i2', 'b1', 'b2', 'm1', 'b1', 'i3', 'b2']}
      lead={[
        ...intro.map((n, i) => ({ id: i ? `i${i + 1}` : undefined, n })),
        { n: <>{rest} <Verweis schluessel={AGENTUR.introLink.schluessel}>{AGENTUR.introLink.text}</Verweis>.</> },
      ]}
      tytulMiesiac={AGENTUR.monatTitel}
      miesiac={monat.map((n, i) => ({ id: `m${i + 1}`, n }))}
      tytulLista={AGENTUR.fragenTitel}
      pytania={AGENTUR.fragen}
      tytulPomiar={AGENTUR.messTitel}
      pomiar={[
        ...mess.map((n, i) => ({ id: `b${i + 1}`, n })),
        ...(link ? [{ n: <><Verweis schluessel={AGENTUR.messLink.schluessel}>{AGENTUR.messLink.text}</Verweis>.</> }] : []),
      ]}
    />
  );
}

function Glowa({ tag, titel, children }) {
  return (
    <div className="section-header ai-glowa">
      {tag && <div className="section-tag">{tag}</div>}
      <h2 lang="de" className={['w-kropka', klasaH2(titel)].filter(Boolean).join(' ')}>{titel}</h2>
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
            <h1 className={klasaH1(reg.h1)} lang="de" style={{ fontSize: 'var(--w-h1)', lineHeight: 1.12, fontWeight: 500, letterSpacing: '-0.025em', margin: '0 0 1.25rem', color: 'var(--color-text-dark)', hyphens: 'manual', overflowWrap: 'break-word' }}>{reg.h1}</h1>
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
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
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
          <PytaniaPole karty={KARTY_WIDOK} etykieta="Fragenübersicht" />
        </div>
      </section>

      <section className="ai-sek ai-papier" lang="de">
        <div className="ai-szer">
          <Glowa tag="Eigene Daten" titel={MESSUNG.titel}><p lang="de">{MESSUNG.einleitung}</p></Glowa>
          <Pomiar podpis={MESSUNG.caption} kolumny={MESSUNG.spalten} wiersze={MESSUNG.zeilen} metoda={MESSUNG.fussnote} metodaTytul="Messmethode" />
          <div className="ai-tekst ai-wniosek"><p lang="de">{MESSUNG.fazit}</p></div>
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

      <section className="ai-sek rg-agencja" lang="de">
        <div className="ai-szer">
          <Glowa tag="Auswahl" titel={AGENTUR.titel} />
          <AgenturBlock />
        </div>
      </section>

      <section className="ai-sek ai-noc w-ciemne" lang="de">
        <div className="ai-szer">
          <Glowa tag="Arbeiten an der Website" titel={TECHNIK.titel} />
          <ul lang="de" className="ai-technika">
            {TECHNIK.punkte.map((p, i) => (
              <li key={p.text}>
                <b aria-hidden="true">{['robots.txt', 'llms.txt', 'JSON-LD', 'IndexNow'][i]}</b>
                {p.text}
                {p.extern && <a href={p.extern.url} rel="noopener" style={linkStyl}>{p.extern.text}</a>}
                {p.nach}
              </li>
            ))}
          </ul>
          <div className="r12t-dowod">
          <p className="r12t-liczby" aria-hidden="true"><span><b>16</b>Bots</span><span><b>200</b>Code</span><span><b>7</b>Adressen</span></p>
          <p lang="de" className="ai-dopisek">
            {TECHNIK.nachweis} <a href="/de/llms.txt" style={linkStyl}>{TECHNIK.nachweisLinkText}</a> {TECHNIK.nachweisSchluss}
          </p>
          </div>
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
        <div className="ai-szer">
          <ZrodlaOdpowiedzi punkty={MASSNAHMEN.punkte} lang="de">
            <Glowa tag="Leistungen" titel={MASSNAHMEN.titel} />
          </ZrodlaOdpowiedzi>
        </div>
      </section>

      <section className="ai-sek ai-pomarancz" lang="de">
        <div className="ai-szer rg-nie">
          <Glowa tag="Grenzen" titel={MASSNAHMEN.ehrlichTitel} />
          <p lang="de" className="ai-uczciwie">
            <span className="rg-nie-duze">{MASSNAHMEN.ehrlich.slice(0, MASSNAHMEN.ehrlich.indexOf(':') + 1)}</span>{' '}
            <span className="rg-nie-reszta">{MASSNAHMEN.ehrlich.slice(MASSNAHMEN.ehrlich.indexOf(':') + 2)}</span>
          </p>
          <TydzienOdpowiedzi lang="de" />
        </div>
      </section>

      <AppleFaq faqData={faqFuerAppleFaq(FAQ)} extraSchema={faqFuerAppleFaq(KARTEN_SCHEMA)} title="Fragen zur Generative Engine Optimization" />
      <ServiceSchema variant="geo" />
      <Contact />
      <Footer />
    </main>
  );
}
