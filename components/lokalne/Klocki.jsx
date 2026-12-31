// Klocki stron lokalnych i branżowych (runda 9). Bez hooków: działają w komponentach serwerowych i klienckich.
// Pas = sekcja z tłem, Glowa = nagłówek w dwóch kolumnach, Warstwy = panele nakładające się przy przewijaniu,
// Mapa = duża figura obok treści, Liczby = wyniki bez pudełek.
import Figura from '@/components/Figura';
import { klasaH2 } from '@/lib/klasaH1';
import './lokalne.css';

const kropka = (t) => [/[?!.]$/.test(String(t)) ? undefined : 'w-kropka', klasaH2(t)].filter(Boolean).join(' ') || undefined;

export function Pas({ ton = 'bialy', id, className = '', children, ...reszta }) {
  return (
    <section id={id} className={`lb-sek lb-sek--${ton} ${ton === 'noc' ? 'w-ciemne' : ''} ${className}`.trim()} {...reszta}>
      <div className="container">{children}</div>
    </section>
  );
}

export function Glowa({ tag, tytul, children, lang, poziom = 'h2', idTytulu }) {
  const H = poziom;
  return (
    <div className="lb-glowa">
      <div>
        {tag && <div className="section-tag">{tag}</div>}
        <H id={idTytulu} lang={lang} className={kropka(tytul)}>{tytul}</H>
      </div>
      {children && <div className="lb-glowa-tekst">{children}</div>}
    </div>
  );
}

const TONY = ['noc', 'pomarancz', 'brzoskwinia', 'noc'];

/** pozycje = [{ etykieta, tytul, tresc, figura }] */
export function Warstwy({ pozycje, lang }) {
  return (
    <div className="lb-warstwy">
      {pozycje.map((p, i) => (
        <article key={i} className="lb-warstwa z-figura" data-motyw={TONY[i % TONY.length]} style={{ '--i': i }}>
          <div className="lb-warstwa-tekst" lang={lang}>
            {p.etykieta && <div className="lb-warstwa-etykieta">{p.etykieta}</div>}
            <h3>{p.tytul}</h3>
            {p.tresc}
          </div>
          <div className="lb-warstwa-figura"><Figura nazwa={p.figura} /></div>
        </article>
      ))}
    </div>
  );
}

export function Mapa({ children, motyw = 'pomarancz', figura = 'mapa' }) {
  return (
    <div className="lb-mapa">
      <div className="lb-mapa-rys" data-wskaznik=""><div><Figura nazwa={figura} motyw={motyw} /></div></div>
      <div className="lb-mapa-tresc">{children}</div>
    </div>
  );
}

/** kpis = [{ etykieta, wartosc, opis }], glowny = indeks liczby, która dostaje największy rozmiar. */
export function Liczby({ kpis, glowny, lang }) {
  return (
    <ul className="lb-liczby">
      {kpis.map((k, i) => (
        <li key={k.etykieta} lang={lang} className={i === glowny ? 'lb-liczby-glowna' : undefined}>
          <span className="lb-liczby-etykieta">{k.etykieta}</span>
          <strong>{k.wartosc}</strong>
          <span className="lb-liczby-opis">{k.opis}</span>
        </li>
      ))}
    </ul>
  );
}

// Figury do filarów branżowych, w kolejności filarów z lib/branzeSeo.js.
export const FIGURY_BRANZ = {
  budowlanka: ['klaster', 'mapa', 'okno', 'rozmowa'],
  produkcja: ['lista', 'mapa', 'klaster', 'rozmowa'],
  gastronomia: ['tekst', 'mapa', 'marka', 'rozmowa'],
  szkolenia: ['okno', 'marka', 'zapytania', 'rozmowa'],
};
