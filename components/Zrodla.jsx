// Lista źródeł pod treścią (PLAN-v2 6.0: liczby faktograficzne z datą i źródłem na stronie).
// Bez hooków: działa w komponentach serwerowych i klienckich.
//
//   <Zrodla zrodla={[{ url: 'https://developers.google.com/…', nazwa: 'Google Search Central: …', data: '2026-11-04' }]} />
//
// id domyślnie 'zrodla' (kotwica SEKCJE.zrodla w lib/anchors.js); strona, na której #zrodla
// jest zajęte (A2), podaje inne id. data: 'RRRR-MM-DD' (wyświetlane jako 4.11.2026) albo gotowy tekst.

// 9.11.2026: en = wersja angielska (nagłówek „Sources”, „accessed November 4, 2026”); bez en bajt w bajt jak wcześniej.
import { sciezkaWlasna } from '@/lib/sciezka';
import { klasaH2 } from '@/lib/klasaH1';

const MIESIACE_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function dataOdczytu(data, en) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(data || '');
  if (!m) return data;
  return en ? `${MIESIACE_EN[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}` : `${Number(m[3])}.${m[2]}.${m[1]}`;
}

export default function Zrodla({ zrodla, id = 'zrodla', naglowek, en = false }) {
  naglowek = naglowek ?? (en ? 'Sources' : 'Źródła');
  if (!zrodla || zrodla.length === 0) return null;
  return (
    <section className="zrodla-sekcja" aria-labelledby={id} style={{ margin: '2.5rem 0 0' }}>
      <h2 className={klasaH2(naglowek)} id={id} style={{ fontSize: 'var(--t-h4)', fontWeight: 700, letterSpacing: '-0.01em', margin: '0 0 0.9rem', color: 'var(--color-text-dark)', scrollMarginTop: '6.875rem' }}>
        {naglowek}
      </h2>
      <ol style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.875rem', lineHeight: 1.55, color: 'var(--color-text-main)' }}>
        {zrodla.map((z, i) => {
          const etykieta = z.nazwa || z.tytul;
          const kiedy = z.data || z.dopisek;
          return (
            <li key={`${z.url}-${i}`}>
              <a href={sciezkaWlasna(z.url)} rel="noopener" style={{ color: 'var(--color-primary)', textDecoration: 'underline', overflowWrap: 'anywhere' }}>{etykieta}</a>
              {kiedy && (z.data
                ? (en ? <> (accessed {dataOdczytu(z.data, true)})</> : <> (odczyt: {dataOdczytu(z.data)})</>)
                : <> ({z.dopisek})</>)}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
