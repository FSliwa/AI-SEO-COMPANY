// Bausteine der deutschen Leistungsseiten (Gruppe de-uslugi): Seitenrahmen, Hero, Abschnitte, Karten, Preise, FAQ.
// Serverkomponenten, soweit moeglich; die Client-Teile (Header, Footer, Contact, AppleFaq, Reveal) kommen aus dem Bestand.
// AppleFaq wird unveraendert genutzt: fuer lang !== 'pl' liest er questionEn/answerEn (siehe faqFuerAppleFaq).
import { dlugoscTekstu, naCalaSzerokosc } from '@/lib/tekstWezla';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import Contact from '@/components/Contact';
import AppleFaq from '@/components/service/AppleFaq';
import { Reveal, RevealStagger, RevealItem } from '@/components/ScrollReveal';
import ZakresPakietu from '@/components/ZakresPakietu';
import Zwijka from '@/components/Zwijka';
import TloGory from '@/components/TloGory';
import Wiersze from '@/components/Wiersze';
import Proces from '@/components/service/Proces';
import ServiceCarousel from '@/components/service/ServiceCarousel';
import OknoBudowa from '@/components/OknoBudowa';
import Figura from '@/components/Figura';
import './UslugiBausteine.css';
import { Link } from '@/i18n/routing';
import { PAKETE, PREIS_HINWEIS, KONTAKT } from '@/lib/de/uslugiGemeinsam';
import { REFERENZEN } from '@/lib/de/referenzen';
import { faqFuerAppleFaq } from '@/lib/de/uslugiGemeinsam';
import ReferenzenLiveDe from './ReferenzenLiveDe';

// Silbentrennung nur bei langen Zusammensetzungen (ab 14 Zeichen, je 6 vor und nach dem Trennstrich):
// ohne die Grenze trennte der Browser auch „Kun-den“ und „los-gelöst“ in breiten Spalten.
const TEXT = { fontSize: '1.125rem', lineHeight: 1.65, color: 'var(--color-text-main)', marginBottom: '1.25rem', hyphens: 'auto', hyphenateLimitChars: '14 6 6', overflowWrap: 'break-word' };
export const LINK = { textDecoration: 'underline', fontWeight: 600 };
// Beschriftung der Aufklappzeile in den Leistungskarten (nur Telefon, components/Zwijka.jsx).
const DETAILS = { pl: 'Szczegóły', en: 'Details', de: 'Details' };

// Kurze Bindestrich-Wörter („KI-Antworten“, „E-Mail“, „3-5“, „24/7-Portal“): erster Teil höchstens fünf Zeichen.
const KURZES_KOMPOSITUM = /(^|[^\p{L}\p{N}/-])([\p{L}\p{N}/]{1,5}-[\p{L}\p{N}]+)/gu;

/** Hält kurze Bindestrich-Wörter beim Zeilenumbruch zusammen (<span> mit nowrap); der Wortlaut bleibt unverändert.
 *  Längere Zusammensetzungen („Keyword-Positionen“) dürfen weiter am Bindestrich umbrechen. */
export function fest(text) {
  if (typeof text !== 'string' || !text.includes('-')) return text;
  const teile = [];
  let pos = 0;
  for (const m of text.matchAll(KURZES_KOMPOSITUM)) {
    const start = m.index + m[1].length;
    if (start > pos) teile.push(text.slice(pos, start));
    teile.push(<span key={start} style={{ whiteSpace: 'nowrap' }}>{m[2]}</span>);
    pos = start + m[2].length;
  }
  if (!teile.length) return text;
  if (pos < text.length) teile.push(text.slice(pos));
  return teile;
}

/** Seitenrahmen: Header, Brotkrumen, main, Kontaktformular, Footer. */
export function Seite({ krumen, children, mitKontakt = true }) {
  // krumen = null: keine Brotkrumen (Startseite)
  return (
    <>
      <Header />
      {krumen && <Breadcrumbs de={krumen} pl={krumen} en={krumen} />}
      <main className="subpage-main" style={{ paddingTop: '100px', color: 'var(--color-text-main)', minHeight: '100vh', overflowX: 'hidden' }}>
        {children}
        {mitKontakt && <Contact />}
      </main>
      <Footer />
    </>
  );
}

export function Absatz({ children, style }) {
  return <p lang="de" style={{ ...TEXT, ...style }}>{children}</p>;
}

/** Hero der Unterseiten: Kicker, H1, Einleitung, zwei Buttons, Vorteile; bok = rechte Spalte ab 1100 px.
 *  Layout wie auf den polnischen und englischen Seiten: .hero-uklad in app/r7-uslugi.css. */
export function Hero({ kicker, h1, lead, cta = 'Angebot anfragen', telefon = true, beweis, bok }) {
  // „✓ A · ✓ B · ✓ C“ wird zur Liste: Beim Umbruch bleibt jedes Häkchen bei seinem Text (app/r7-de.css, .hero-beweis).
  // Ein einzelner Satz ohne Trennpunkt (Branchenseiten) bleibt ein Absatz.
  const beweise = typeof beweis === 'string' && beweis.includes(' · ') ? beweis.split(' · ').filter(Boolean) : null;
  return (
    <section className={`subpage-hero hero-lewy sekcja-po-okruszkach${bok ? '' : ' tlo-gory-hero'}`} data-petla={bok ? undefined : ''} data-wskaznik="" style={{ position: 'relative' }}>
      {!bok && <TloGory />}
      <div className="container" style={{ maxWidth: 'var(--w-kolumna)', margin: '0 auto' }}>
        <Reveal className="hero-2kol hero-uklad">
          {kicker && (
            <div className="section-tag">
              {kicker}
            </div>
          )}
          <h1 lang="de" style={{ fontWeight: 500, color: 'var(--color-text-main)', letterSpacing: '-0.04em', hyphens: 'manual', overflowWrap: 'break-word' }}>
            {h1}
          </h1>
          <p lang="de" className="hero-wstep">{lead}</p>
          <div className="hero-cta-row" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#kontakt" className="hero-btn-primary" data-cta="de_hero">{cta}{' '}<span aria-hidden="true">→</span></a>
            {telefon && <a href={KONTAKT.telHref} className="hero-btn-secondary" data-cta="de_hero_tel">Anrufen: {KONTAKT.tel}</a>}
          </div>
          {beweise ? (
            <ul className="hero-beweis" lang="de">
              {beweise.map((b) => (b.startsWith('✓ ')
                ? <li key={b}><span aria-hidden="true">✓</span> <span>{fest(b.slice(2))}</span></li>
                : <li key={b}><span>{fest(b)}</span></li>))}
            </ul>
          ) : beweis ? (
            <p className="hero-dowod" style={{ margin: '0 0 1.5rem', fontSize: '1rem', fontWeight: 600, color: 'var(--w-tusz-2)' }}>{beweis}</p>
          ) : null}
          {bok && <div className="hero-bok">{bok}</div>}
        </Reveal>
      </div>
    </section>
  );
}

/** Textabschnitt: Titel links, Inhalt rechts, ohne Karte. szklo = getönte Fläche, voll = Titel oben, Inhalt über die ganze Breite,
 *  figura = Zeichnung unter dem Titel (components/Figura.jsx). Layout: UslugiBausteine.css. */
export function Abschnitt({ titel, children, id, tag, szklo = false, voll = false, figura }) {
  return (
    <section id={id} className={`ub-abschnitt${szklo ? ' ub-abschnitt--ton' : ''}`}>
      <div className={`container ub-uklad${voll ? ' ub-uklad--voll' : ''}`}>
        <div className="ub-glowa">
          {tag && <div className="section-tag">{tag}</div>}
          <h2 lang="de">{titel}</h2>
          {figura && <Figura nazwa={figura} className="ub-figura" />}
        </div>
        <div className="ub-tresc">{children}</div>
      </div>
    </section>
  );
}

export function Unterueberschrift({ children }) {
  return <h3 lang="de" className="ub-h3">{children}</h3>;
}

export function Liste({ punkte, nummeriert = false }) {
  const Tag = nummeriert ? 'ol' : 'ul';
  return (
    <Tag lang="de" className={`ub-liste${nummeriert ? ' ub-liste--num' : ''}`}>
      {punkte.map((p, i) => <li key={i}>{p}</li>)}
    </Tag>
  );
}

// Zähl-Etiketten („Bereich 1“, „Befund 01 / Indexierung“): Die Nummer meint keine Reihenfolge, sichtbar bleibt nur das Thema.
const ZAEHL = /^((?:Bereich|Befund) \d+)(?: \/ (.*))?$/;

function Etikett({ etikett }) {
  const m = etikett.match(ZAEHL);
  if (!m) return <p className="ub-kicker">{etikett.replace(' / ', ', ')}</p>;
  return (
    <p className={m[2] ? 'ub-kicker' : 'sr-only'}>
      {m[2] ? <><span className="sr-only">{m[1]}: </span>{m[2]}</> : m[1]}
    </p>
  );
}

function inhalt(k) {
  return (
    <>
      {[k.kicker, k.kickerZwei].filter(Boolean).map((e) => <Etikett key={e} etikett={e} />)}
      <p lang="de">{fest(k.text)}</p>
      {k.lieferung && (
        <ul className="ub-lieferung" lang="de">
          {k.lieferung.map((l) => <li key={l}>{l}</li>)}
        </ul>
      )}
      {k.href && (
        <Link href={k.href} className="de-karte-link">
          <span>{k.linktext || 'Mehr erfahren'}</span> <span className="de-karte-pfeil" aria-hidden="true">→</span>
        </Link>
      )}
    </>
  );
}

/** Aufzählung von Leistungen: [{ kicker, titel, text, href?, lieferung? }].
 *  uklad: 'wiersze' (Standard, grosse Zeilen), 'obok' (Titel links stehend, Zeilen rechts), 'proces' (echte Reihenfolge),
 *  'filary' (aufklappende Tafeln, ohne Links), 'okno' (Schritte neben einem Fenster, das sich beim Scrollen aufbaut).
 *  ciemne = schwarze Fläche, szklo = getönte Fläche, figury = Zeichnungen je Eintrag (components/Figura.jsx).
 *  klappbar (Startseite) behält das Kartenraster aus app/r7-de.css. */
export function Karten(props) {
  const { titel, untertitel, einleitung, items, id, szklo = false, tag, nachsatz, klappbar = false, figury, ciemne = false, podpis = 'Beispiel-Layout', schrittwort = 'Schritt' } = props;
  const uklad = props.uklad || 'wiersze';
  if (klappbar) return <KartenRaster {...props} />;

  if (uklad === 'filary') {
    return (
      <div id={id} className="ub-filary" lang="de">
        <ServiceCarousel
          tag={tag}
          title={titel}
          subtitle={untertitel}
          items={items.map((k, i) => ({ metric: k.kicker, title: k.titel, description: k.text, figura: figury?.[i] }))}
        />
      </div>
    );
  }

  const dunkel = ciemne || uklad === 'okno';
  const kopf = (
    <div className="section-header">
      {tag && <div className="section-tag">{tag}</div>}
      <h2 lang="de">{titel}</h2>
      {untertitel && <p lang="de">{fest(untertitel)}</p>}
      {einleitung && <p lang="de">{fest(einleitung)}</p>}
    </div>
  );
  let liste;
  if (uklad === 'okno') {
    liste = <OknoBudowa lang="de" podpis={podpis} kroki={items.map((k) => ({ tytul: fest(k.titel), tresc: inhalt(k) }))} />;
  } else if (uklad === 'proces') {
    liste = <div className="ub-proces" lang="de"><Proces etykieta={schrittwort} kroki={items.map((k) => ({ tytul: fest(k.titel), tresc: inhalt(k) }))} /></div>;
  } else {
    liste = <Wiersze pozycje={items.map((k, i) => ({ tytul: <span lang="de">{fest(k.titel)}</span>, tresc: <>{inhalt(k)}</>, figura: figury?.[i] }))} />;
  }
  return (
    <section id={id} className={`ub-sek${dunkel ? ' ub-sek--noc w-ciemne' : szklo ? ' ub-sek--ton' : ''}${uklad === 'okno' ? ' ub-sek--okno' : ''}`} data-motyw={dunkel ? 'noc' : undefined}>
      <div className={`container${uklad === 'obok' ? ' ub-obok' : ''}`}>
        {kopf}
        <div>{liste}</div>
        {nachsatz && <div className="ub-nachsatz">{nachsatz}</div>}
      </div>
    </section>
  );
}

function KartenRaster({ titel, untertitel, einleitung, items, breite = 1240, spalten = 320, id, szklo = false, tag, nachsatz, klappbar = false }) {
  const raster = items.length === 5 ? ' de-karten-grid--5' : items.length === 4 ? ' de-karten-grid--4' : items.length === 3 ? ' siatka-3' : '';
  return (
    <section id={id} className={szklo ? 'w-szklo-otoczenie' : undefined} style={{ padding: '30px 0 80px 0', scrollMarginTop: '110px' }}>
      <div className="container" style={{ maxWidth: breite >= 1100 ? 'var(--container-width)' : `${breite}px`, margin: '0 auto' }}>
        <Reveal className="section-header" style={{ maxWidth: '800px', margin: '0 0 2.5rem' }}>
          {tag && <div className="section-tag">{tag}</div>}
          <h2 lang="de" style={{ fontSize: 'var(--w-h2)', fontWeight: 500, color: 'var(--color-text-main)', letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: '1rem', hyphens: 'manual', overflowWrap: 'break-word' }}>{titel}</h2>
          {untertitel && <p lang="de" style={{ fontSize: '1.125rem', color: 'var(--w-tusz-2)', margin: '0 auto', fontWeight: 500, lineHeight: 1.55 }}>{fest(untertitel)}</p>}
          {einleitung && <p lang="de" style={{ fontSize: '1rem', color: 'var(--w-tusz-2)', margin: '1.1rem auto 0', maxWidth: '68ch', lineHeight: 1.65 }}>{fest(einleitung)}</p>}
        </Reveal>
        <RevealStagger
          className={`de-karten-grid${raster}`}
          style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(min(${items.length === 5 ? Math.max(spalten, 360) : spalten}px, 100%), 1fr))`, gap: '1.5rem' }}
        >
          {items.map((k, i) => {
            const text = <p lang="de" style={{ color: 'var(--color-text-main)', fontSize: '1rem', lineHeight: 1.55, margin: 0, flexGrow: 1 }}>{fest(k.text)}</p>;
            const lieferung = k.lieferung && (
              <div className="usluga-dostarczenie" style={{ justifyContent: 'flex-start' }}>
                {k.lieferung.map((l) => <span key={l} className="usluga-etykieta">{l}</span>)}
              </div>
            );
            return (
              <RevealItem
                key={i}
                className={szklo ? 'de-karte w-tafla-szklo' : 'de-karte'}
                style={{
                  ...(szklo ? {} : { background: 'var(--w-karta)', border: '1px solid var(--w-linia)' }),
                  borderRadius: 'var(--w-promien-karta)',
                  padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {k.kicker && (
                  <div className="usluga-pills" style={{ justifyContent: 'flex-start', marginTop: 0, marginBottom: '1rem' }}>
                    {[k.kicker, k.kickerZwei].filter(Boolean).map((etikett) => {
                      const [a, b] = etikett.split(' / ');
                      return b ? (
                        <span key={etikett} className="usluga-pill">
                          <span className="usluga-pill-gl">{a}</span>
                          <span className="usluga-pill-uk" aria-hidden="true">/</span>
                          <span>{b}</span>
                        </span>
                      ) : (
                        <span key={etikett} className="usluga-pill"><span className="usluga-pill-gl">{etikett}</span></span>
                      );
                    })}
                  </div>
                )}
                <h3 lang="de" style={{ fontSize: 'clamp(1.25rem, 2.4vw, 1.5rem)', fontWeight: 600, color: 'var(--color-text-main)', letterSpacing: '-0.02em', marginBottom: '0.9rem', lineHeight: 1.2, hyphens: 'manual', overflowWrap: 'break-word' }}>{fest(k.titel)}</h3>
                {klappbar ? (
                  <Zwijka className="de-karte-zw" naglowek={<span className="de-karte-zw-etykieta">{DETAILS.de}</span>}>
                    {text}
                    {lieferung}
                  </Zwijka>
                ) : (
                  <>
                    {text}
                    {lieferung}
                  </>
                )}
                {k.href && (
                  <Link href={k.href} className="de-karte-link">
                    <span>{k.linktext || 'Mehr erfahren'}</span> <span className="de-karte-pfeil" aria-hidden="true">→</span>
                  </Link>
                )}
              </RevealItem>
            );
          })}
        </RevealStagger>
        {nachsatz && <Reveal className="de-karten-nachsatz">{nachsatz}</Reveal>}
      </div>
    </section>
  );
}

/** Drei Paketkarten im bestehenden Preislayout (Klassen .pricing-*). */
export function Preise({ titel = 'Transparente Pakete ohne versteckte Kosten', untertitel = 'Wählen Sie einen flexiblen Monatsvertrag oder das Booster Pack mit neuer Website im Paket.', ueberschrift = 'h2', id = 'preise' }) {
  const H = ueberschrift;
  return (
    <section className="pricing" id={id} data-petla="" style={{ scrollMarginTop: '110px' }}>
      <div className="container">
        <Reveal className="section-header">
          <div className="section-tag">Preise</div>
          <H lang="de">{titel}</H>
          <p lang="de">{untertitel}</p>
          <div className="pricing-w-cenie">
            ✓ Google Unternehmensprofil und lokales SEO in jedem Paket enthalten
          </div>
        </Reveal>
        <Reveal className="pricing-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))' }}>
          {PAKETE.map((p) => (
            <div key={p.schluessel} className={`pricing-card${p.hervorgehoben ? ' featured' : ''}${p.beliebt ? ' pricing-card--popular' : ''}`}>
              {p.plakette && <span className={p.hervorgehoben ? 'pricing-featured-badge' : 'pricing-popular-badge'}>{p.plakette}</span>}
              <div className="pricing-header">
                <div className="pricing-kategoria pricing-kicker" aria-hidden="true">
                  <span className="pricing-kicker-glowny">Paket</span>
                  <span className="pricing-kicker-ukosnik">/</span>
                  <span className="pricing-kicker-cel">{p.kategorie}</span>
                </div>
                <h3 lang="de">{p.name}</h3>
                <p className="pricing-desc" lang="de">{p.text}</p>
                <div className="pricing-price pricing-price-box">
                  <div className="price-label" style={p.hervorgehoben ? { color: 'var(--w-pomarancz-tekst)' } : undefined}>{p.kopfzeile || 'Monatsabo'}</div>
                  <div className="price-amount">{p.vorab && <span className="price-from">{p.vorab}</span>}{p.preis} <span style={{ fontSize: '1rem', color: 'var(--color-text-muted)', fontWeight: 'normal' }}>{p.zeitraum}</span></div>
                </div>
              </div>
              {/* Telefon: der volle Umfang ist eingeklappt, deshalb stehen zwei Unterschiede über der Schaltfläche (app/r7-gora.css). */}
              <ul className="pricing-roznice" data-lastmod="pomin">
                {(p.hervorgehoben ? ['pedzel', 'tech'] : ['warstwy', 'ai']).map((ikone) => <li key={ikone}>{p.punkte.find(([x]) => x === ikone)[1]}</li>)}
              </ul>
              <a href="#kontakt" className={`btn ${p.hervorgehoben ? 'btn-primary btn-glow' : p.beliebt ? 'btn-dark-fill' : 'btn-secondary'}`} data-cta="de_pricing" data-plan={p.schluessel}>{p.cta} <span className="sr-only"> {p.name}</span></a>
              <ZakresPakietu lang="de">
                {p.punkte.map(([ikone, t]) => <li key={t} data-ikona={ikone}>{t}</li>)}
              </ZakresPakietu>
            </div>
          ))}
        </Reveal>
        <Reveal className="pricing-note">{PREIS_HINWEIS} Flexible Monatsverträge ohne lange Bindung (Ausnahme: Booster Pack, mindestens 3 Monate).</Reveal>
      </div>
    </section>
  );
}

/** Tabelle mit Beschriftung; zeilen = Arrays von Zellen (Text oder JSX). */
export function Tabelle({ beschriftung, spalten, zeilen, fussnote, vergleich = false, preisSpalte }) {
  // preisSpalte: Nummer der Spalte, deren Werte gross gesetzt werden.
  // vergleich: vier Spalten, auf dem Telefon als Raster (app/wyglad.css, .tabela-porownanie).
  // Sonst ab drei Spalten: Karten mit Spaltenname (.tabela-karty).
  const karten = !vergleich && spalten.length > 2;
  const rolle = (r) => (vergleich || karten ? r : undefined);
  return (
    <div className={preisSpalte ? 'ub-tabela ub-tabela--preis' : 'ub-tabela'}>
      <div className={vergleich ? 'tabela-przewijana tabela-porownanie' : karten ? 'tabela-przewijana tabela-karty' : undefined} style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', maxWidth: '100%' }}>
        <table role={rolle('table')} lang="de" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '1rem', lineHeight: 1.5, minWidth: spalten.length > 2 ? '520px' : 0 }}>
          <caption style={{ textAlign: 'left', fontWeight: 700, padding: '0 0 0.75rem', color: 'var(--color-text-dark)' }}>{beschriftung}</caption>
          <thead role={rolle('rowgroup')}>
            <tr role={rolle('row')}>{spalten.map((s) => <th key={s} role={rolle('columnheader')} scope="col" style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid var(--color-border)', fontSize: '0.875rem', color: 'var(--w-tusz-2)' }}>{s}</th>)}</tr>
          </thead>
          <tbody role={rolle('rowgroup')}>
            {zeilen.map((z, i) => (
              <tr key={i} role={rolle('row')}>{z.map((c, j) => j === 0
                ? <th key={j} role={rolle('rowheader')} scope="row" style={{ textAlign: 'left', padding: '0.8rem', borderBottom: '1px solid var(--color-border)', fontWeight: 600, verticalAlign: 'top' }}>{c}</th>
                : <td key={j} role={rolle('cell')} data-preis={j === preisSpalte ? '' : undefined} data-kolumna={karten ? spalten[j] : undefined} data-dlugie={karten && naCalaSzerokosc(z.slice(1).map(dlugoscTekstu))[j - 1] ? '' : undefined} style={{ padding: '0.8rem', borderBottom: '1px solid var(--color-border)', verticalAlign: 'top' }}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {spalten.length > 2 && <p className={vergleich ? 'tabela-wskazowka tabela-wskazowka--porownanie' : 'tabela-wskazowka tabela-wskazowka--karty'} aria-hidden="true" />}
      {fussnote && <p lang="de" style={{ fontSize: '0.875rem', color: 'var(--w-tusz-2)', margin: '0.75rem 0 0' }}>{fussnote}</p>}
    </div>
  );
}

/** Referenzen mit echten Search-Console-Werten (lib/de/referenzen.js + Live-Hydrierung aus /api/realizacje-gsc). */
export function Referenzen({ titel = 'Referenzen mit Messwerten', untertitel = 'Alle Zahlen stammen aus der Google Search Console, der Messzeitraum steht bei jedem Projekt. Verkaufsdaten unserer Kunden veröffentlichen wir nicht, nur die Sichtbarkeit, die Sie selbst nachprüfen können.', ids, id = 'referenzen', tag }) {
  const liste = ids ? REFERENZEN.filter((r) => ids.includes(r.id)) : REFERENZEN;
  return (
    <section id={id} className="w-szklo-otoczenie" style={{ padding: '30px 0 80px 0', scrollMarginTop: '110px' }}>
      <div className="container" style={{ maxWidth: 'var(--container-width)', margin: '0 auto' }}>
        <Reveal className="section-header" style={{ maxWidth: '820px', margin: '0 0 2.5rem' }}>
          {tag && <div className="section-tag">{tag}</div>}
          <h2 lang="de" style={{ fontSize: 'var(--w-h2)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: '1rem', hyphens: 'manual', overflowWrap: 'break-word' }}>{titel}</h2>
          <p lang="de" style={{ fontSize: '1.125rem', color: 'var(--w-tusz-2)', lineHeight: 1.55, margin: 0 }}>{untertitel}</p>
        </Reveal>
        <ReferenzenLiveDe liste={liste} />
      </div>
    </section>
  );
}

/** Zeile mit Button zwischen Abschnitten. */
export function CtaZeile({ text = 'Angebot anfragen\u00a0- Antwort innerhalb von 24\u00a0Stunden' }) {
  return (
    <div className="container cta-zeile">
      <a href="#kontakt" className="btn btn-primary" style={{ maxWidth: '100%', whiteSpace: 'normal' }} data-cta="de_mid">{text}</a>
    </div>
  );
}

export function Faq({ eintraege, titel = 'Häufige Fragen', id, wariant, stopkaLink }) {
  return <AppleFaq faqData={faqFuerAppleFaq(eintraege)} title={titel} sectionId={id} wariant={wariant} stopkaLink={stopkaLink} />;
}
