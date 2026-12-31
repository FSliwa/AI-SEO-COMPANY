// Cennik: jedna tabela SEO Standard i SEO Premium w tych samych wierszach i zwijanie pozostałych układów cen.
// Cały tekst jest w HTML z serwera, <details> działa bez JavaScriptu.
import './r13-tabela-pakietow.css';
import { TABELA_PAKIETOW } from '@/lib/nowa/tabelaPakietow';

const PAKIETY = ['SEO Standard', 'SEO Premium'];
const WIECEJ = { pl: 'Więcej', en: 'More', de: 'Mehr' };

export default function TabelaPakietow({ lang }) {
  const d = TABELA_PAKIETOW[lang] ?? TABELA_PAKIETOW.en;
  return (
    <div className="tpk" data-bez-wejscia="">
      <table role="table">
        <caption className="sr-only">{d.podpis}</caption>
        <thead role="rowgroup">
          <tr role="row">
            <td role="cell" className="tpk-rog"><span className="sr-only">{d.zakres}</span></td>
            {PAKIETY.map((p) => <th key={p} role="columnheader" scope="col"><span>{p}</span></th>)}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {d.wiersze.map(([nazwa, ...wartosci]) => (
            <tr key={nazwa} role="row">
              <th role="rowheader" scope="row">{nazwa}</th>
              {wartosci.map((w, i) => <td key={PAKIETY[i]} role="cell">{w}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Zwinięta reszta pod nagłówkiem i pierwszym zdaniem.
export function Zwiniete({ lang, napis, children }) {
  return (
    <details className="cfz">
      <summary>{napis ?? WIECEJ[lang] ?? WIECEJ.en}</summary>
      <div className="cfz-srodek">{children}</div>
    </details>
  );
}
