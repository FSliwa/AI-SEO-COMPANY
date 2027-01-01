import Header from '@/components/Header';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import R12SpisPrawny from '@/components/R12SpisPrawny';
import { Link } from '@/i18n/routing';
import { wpisDe, urlDe } from '@/lib/stronyDe';
import { STAND_ANZEIGE, STAND_ISO } from '@/lib/de/rechtsstand';

// Gemeinsame Hülle für Impressum, Datenschutzerklärung und AGB (DE). Gleiche Optik wie die polnischen
// Rechtsseiten (RegulaminContent.jsx): Kopf, Brotkrumen, schmale Textspalte, Footer.
// Rozmiary i odstępy nagłówków: .prawo-tekst w app/r7-tresc.css. Tu zostaje tylko łamanie długich słów.
export const stilH2 = { overflowWrap: 'break-word', hyphens: 'auto' };
export const stilH3 = { overflowWrap: 'break-word', hyphens: 'auto' };
export const stilUl = { paddingLeft: '1.25rem' };
export const stilLink = { color: 'var(--color-primary)', textDecoration: 'underline', overflowWrap: 'anywhere' };

// Mini-Auszeichnung: **fett**, `code`, [Text](/schluessel | https://… | mailto:… | tel:…)
const MUSTER = /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function inline(text, prefix = 'i') {
  const teile = [];
  let letzte = 0;
  let n = 0;
  for (const m of String(text).matchAll(MUSTER)) {
    if (m.index > letzte) teile.push(text.slice(letzte, m.index));
    const key = `${prefix}-${n++}`;
    if (m[1] != null) teile.push(<strong key={key}>{m[1]}</strong>);
    else if (m[2] != null) teile.push(<code key={key}>{m[2]}</code>);
    else if (m[4].startsWith('/')) teile.push(<Link key={key} href={m[4]} style={stilLink}>{m[3]}</Link>);
    else if (m[4].startsWith('http')) teile.push(<a key={key} href={m[4]} target="_blank" rel="noopener noreferrer" style={stilLink}>{m[3]}</a>);
    else teile.push(<a key={key} href={m[4]} style={stilLink}>{m[3]}</a>);
    letzte = m.index + m[0].length;
  }
  if (letzte < text.length) teile.push(text.slice(letzte));
  return teile;
}

export function Bloecke({ bloecke, prefix }) {
  return bloecke.map((b, i) => {
    const key = `${prefix}-${i}`;
    if (typeof b === 'string') return <p key={key}>{inline(b, key)}</p>;
    if (b.h3) return <h3 key={key} style={stilH3}>{b.h3}</h3>;
    if (b.ul) return <ul key={key} style={stilUl}>{b.ul.map((li, j) => <li key={j}>{inline(li, `${key}-${j}`)}</li>)}</ul>;
    return null;
  });
}

export default function RechtstextDe({ schluessel, brotkrumen, daten, children }) {
  const w = wpisDe(schluessel);
  const url = urlDe(schluessel);
  const ld = w && {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: w.h1,
    description: w.opis,
    url,
    inLanguage: 'de-DE',
    dateModified: STAND_ISO,
    isPartOf: { '@type': 'WebSite', name: 'AI SEO COMPANY', url: 'https://www.ai-seo-company.pl/de' },
  };
  return (
    <>
      <Header />
      <Breadcrumbs pl={brotkrumen} en={brotkrumen} de={brotkrumen} />
      <main className="subpage-main prawo-main" style={{ paddingTop: '6rem', minHeight: '80vh', background: 'var(--w-papier)' }}>
        {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
        <div className="container r12-prawo" style={{ maxWidth: 'var(--w-kolumna)', padding: '1.5rem 1.5rem 4.5rem' }}>
          <h1 className="prawo-h1">
            {w ? w.h1 : brotkrumen}
          </h1>
          <p className="prawo-stand">Stand: {daten?.stand || STAND_ANZEIGE}</p>
          <R12SpisPrawny />
          <div className="prawo-tekst">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
