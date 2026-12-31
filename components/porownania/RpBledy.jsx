// Runda 13 (31.12.2026): sekcje stron /bledy-seo/*. Tekst z lib/bledySeo/* bez zmian i w tej samej kolejności.
// Stany to zwykłe checkboxy (style w app/r13/porownania.css); skryptu potrzebuje tylko kopiowanie.
import { RpKopiuj, RpWejscie } from './RpKlient';
import { rozbierzListe } from './RpSekcje';
import styles from './porownania.module.css';
import '@/app/r13/porownania.css';

const ENCJE = { '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&amp;': '&' };
const odkoduj = (s) => s.replace(/&(lt|gt|quot|#39|amp);/g, (e) => ENCJE[e]);

/** Polecenie albo blok kodu w oknie. Łamie się tylko na spacjach, nigdy w środku słowa. */
function Okno({ linie }) {
  return (
    <span className="rp-kod">
      <code>
        {linie.map((l, i) => (
          <span key={i} className="rp-linia">
            {l.split(' ').map((w, j) => <span key={j}>{j > 0 && ' '}<span className="rp-slowo">{w}</span></span>)}
          </span>
        ))}
      </code>
      <RpKopiuj tekst={linie.join('\n')} />
    </span>
  );
}

const Html = ({ html, className = '' }) => (html ? <div className={`${styles.tresc} rp-tekst ${className}`} dangerouslySetInnerHTML={{ __html: html }} /> : null);

/** HTML z poleceniami curl i blokami <p><code>…<br><code>…</p> wyciętymi do okien. */
function ZKodem({ html }) {
  const czesci = (html || '').split(/(<p><code>[\s\S]*?<\/code><\/p>)/);
  return czesci.map((c, i) => {
    if (c.startsWith('<p><code>')) {
      const linie = [...c.matchAll(/<code>([\s\S]*?)<\/code>/g)].map((m) => odkoduj(m[1]));
      return <div key={i} className="rp-blok"><Okno linie={linie} /></div>;
    }
    return <Html key={i} html={c} />;
  });
}

/** Pozycja listy albo akapit; polecenie curl dostaje własne okno. */
function zPoleceniem(html) {
  const m = /^([\s\S]*?)<code>(curl [\s\S]*?)<\/code>([\s\S]*)$/.exec(html);
  if (!m) return <span dangerouslySetInnerHTML={{ __html: html }} />;
  const po = m[3].replace(/^\./, '');
  return (
    <>
      <span dangerouslySetInnerHTML={{ __html: m[1] }} />
      <Okno linie={[odkoduj(m[2])]} />
      {m[3].startsWith('.') && <span className="rp-czytnik">.</span>}
      {po && <span dangerouslySetInnerHTML={{ __html: po }} />}
    </>
  );
}

function Pas({ s, klasa, children }) {
  return (
    <div id={s.id} className={`rp-pas ${klasa}`} role="region" aria-labelledby={`${s.id}-naglowek`}>
      <h2 id={`${s.id}-naglowek`} className={`${styles.h2} rp-h2`}>{s.h2}</h2>
      {children}
    </div>
  );
}

/* ---------- Kroki na osi (odhaczane) ---------- */
function Kroki({ s }) {
  const c = rozbierzListe(s.html);
  return (
    <Pas s={s} klasa="rp-kroki">
      <ol className="rp-os">
        {c.pozycje.map((li, i) => (
          <li key={i}>
            <input type="checkbox" aria-label={`Zrobione, krok ${i + 1}`} />
            <span className="rp-punkt" aria-hidden="true" />
            <div className="rp-krok">{zPoleceniem(li)}</div>
          </li>
        ))}
      </ol>
      {c.po && (
        <div className="rp-po">
          {c.po.split(/(?<=<\/p>)/).map((p, i) => (/<code>curl /.test(p)
            ? <p key={i} className="rp-z-oknem">{zPoleceniem(p.replace(/^<p>|<\/p>$/g, ''))}</p>
            : <Html key={i} html={p} />))}
        </div>
      )}
    </Pas>
  );
}

/* ---------- Noindex: kod i wynik Google ---------- */
function OknoNoindex({ s }) {
  return (
    <Pas s={s} klasa="rp-niewidka">
      <Html html={s.html} />
      <RpWejscie className="rp-przyrzad">
        <p className="rp-meta" aria-hidden="true">
          <code>&lt;meta name=&quot;robots&quot; content=&quot;<mark>noindex</mark>&quot;&gt;</code>
          <code>X-Robots-Tag: <mark>noindex</mark></code>
        </p>
        <label className="rp-wlacznik">
          <input type="checkbox" role="switch" defaultChecked />
          <span className="rp-galka" aria-hidden="true" />
          <span>noindex</span>
        </label>
        <div className="rp-google" aria-hidden="true">
          <p className="rp-szukaj"><b>Google</b><span>przykład</span></p>
          <div className="rp-karta-wyniku">
            <p><span>twojadomena.pl › oferta</span><b>Oferta Twojej firmy</b></p>
          </div>
          <p className="rp-brak">nie ma w wynikach</p>
        </div>
      </RpWejscie>
    </Pas>
  );
}

/* ---------- Noindex a robots.txt: czy robot w ogóle dochodzi do strony ---------- */
function Bramka({ s }) {
  return (
    <Pas s={s} klasa="rp-bramka">
      <RpWejscie className="rp-droga">
        <label className="rp-wlacznik">
          <input type="checkbox" role="switch" defaultChecked />
          <span className="rp-galka" aria-hidden="true" />
          <span>blokada w robots.txt</span>
        </label>
        <div className="rp-tor-robota" aria-hidden="true">
          <span className="rp-robot">Googlebot</span>
          <span className="rp-szlaban">robots.txt</span>
          <span className="rp-strona">noindex</span>
        </div>
        <p className="rp-skutek" aria-live="polite">
          <span className="rp-tak-blok">noindex niewidoczny</span>
          <span className="rp-nie-blok">usunięta z wyników</span>
        </p>
      </RpWejscie>
      <Html html={s.html} />
    </Pas>
  );
}

/* ---------- WordPress i własny kod obok siebie ---------- */
function DwaSposoby({ s, noindex, children }) {
  const akapity = s.html.split(/(?<=<\/p>)/).filter(Boolean);
  const [wp, kod, ...reszta] = akapity;
  return (
    <Pas s={s} klasa="rp-sposoby">
      <div className="rp-dwa">
        <div>
          <Html html={wp} />
          {noindex && (
            <label className="rp-wtyczka">
              <input type="checkbox" defaultChecked />
              <span className="rp-kratka" aria-hidden="true">✓</span>
              <span>Proś wyszukiwarki o nieindeksowanie</span>
              <b aria-hidden="true"><i>noindex włączony</i><i>noindex wyłączony</i></b>
            </label>
          )}
        </div>
        <div>
          <Html html={kod} />
          {noindex && (
            <div className="rp-serwery">
              <label className="rp-wlacznik">
                <input type="checkbox" role="switch" />
                <span className="rp-galka" aria-hidden="true" />
                <span>popraw warunek</span>
              </label>
              <p aria-hidden="true"><span>test</span><b>noindex</b></p>
              <p aria-hidden="true" className="rp-prod"><span>produkcja</span><b><i>noindex</i><i>indeksowalna</i></b></p>
            </div>
          )}
        </div>
      </div>
      <Html html={reszta.join('')} className="rp-po" />
      {children}
    </Pas>
  );
}

/** Zwraca sekcję w nowym układzie albo null (wtedy stoi zwykła <Sekcja>). `dodatki` to tabela pod tekstem. */
export function sekcjaBledu(s, strona, dodatki) {
  const noindex = strona.slug === 'noindex';
  if (noindex && s.id === 'co-to-jest') return <OknoNoindex s={s} />;
  if (noindex && s.id === 'co-mowi-google') return <Bramka s={s} />;
  if (s.id === 'jak-sprawdzic' && rozbierzListe(s.html)) return <Kroki s={s} />;
  if (/^<p><strong>WordPress\./.test(s.html || '')) return <DwaSposoby s={s} noindex={noindex && s.id === 'jak-usunac'}>{dodatki}</DwaSposoby>;
  if (/<p><code>/.test(s.html || '')) {
    return (
      <Pas s={s} klasa="rp-przepis">
        <ZKodem html={s.html} />
        {dodatki}
      </Pas>
    );
  }
  return null;
}
