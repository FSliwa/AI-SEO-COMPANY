// Tabela porównania (PLAN-v2 6.0; P1-P3, P6, L1, AU1, S1). Jedno API dla 2-4 kolumn
// i dla układu „pytanie / dobra odpowiedź / czerwona flaga” (P6). Bez hooków: działa
// w komponentach serwerowych i klienckich.
//
//   <CompareTable
//     id="tabela-kryteriow"
//     caption="Pozycjonowanie za efekt i abonament w 10 kryteriach"
//     columns={[{ key: 'kryterium', label: 'Kryterium' }, { key: 'efekt', label: 'Za efekt' }, { key: 'abonament', label: 'Abonament' }]}
//     rows={[{ kryterium: 'Cena', efekt: '99-149 zł za frazę', abonament: 'od 1 900 zł netto' }]}
//     przypis="Źródło: cenniki 17 agencji, odczyt 25.10.2026."
//   />
//
// Pierwsza kolumna = nagłówek wiersza (<th scope="row">), pozostałe <td>. Komórka może być
// stringiem albo elementem (np. <Link>). Do 640 px tabela od 3 kolumn zmienia się w karty z podpisem kolumny
// przy każdej odpowiedzi (.tabela-karty w app/wyglad.css; role ARIA trzymają semantykę). Szerzej przewija się
// tylko kontener (role="region" z tabIndex), nigdy cała strona.
// minWidth: szerokość, poniżej której tabela się przewija (domyślnie 156 px na kolumnę od 3 kolumn).

import { dlugoscTekstu, naCalaSzerokosc } from '@/lib/tekstWezla';

// Wygląd: .porown-tabela w app/r7-tresc.css (czarny nagłówek, przyklejony przy przewijaniu strony).

export default function CompareTable({ caption, columns, rows, id, przypis, minWidth }) {
  const [pierwsza, ...reszta] = columns;
  // Dwie kolumny mieszczą się na telefonie z zawijaniem, więc nie wymuszamy przewijania.
  const szerokosc = columns.length > 2 ? (minWidth ?? columns.length * 156) : undefined;
  const etykieta = typeof caption === 'string' ? caption : undefined;
  const idPodpisu = id ? `${id}-podpis` : undefined;
  const karty = columns.length > 2;

  return (
    <div className={columns.length > 4 ? 'porown-tabela' : 'porown-tabela porown-tabela--przyklejona'}>
      {caption && <p id={idPodpisu} className="porown-podpis">{caption}</p>}
      <div
        className={karty ? 'tabela-przewijana tabela-karty' : 'tabela-przewijana'}
        role="region"
        aria-label={etykieta}
        aria-labelledby={etykieta ? undefined : idPodpisu}
        tabIndex={0}
      >
        <table role="table" id={id} style={szerokosc ? { minWidth: `${szerokosc}px` } : undefined}>
          <thead role="rowgroup">
            <tr role="row">
              {columns.map((c) => (
                <th key={c.key} role="columnheader" scope="col">{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {rows.map((r, i) => {
              const cale = naCalaSzerokosc(reszta.map((c) => dlugoscTekstu(r[c.key])));
              return (
              <tr key={r.id ?? i} role="row">
                <th role="rowheader" scope="row">{r[pierwsza.key]}</th>
                {reszta.map((c, j) => (
                  <td key={c.key} role="cell" data-kolumna={typeof c.label === 'string' ? c.label : undefined} data-dlugie={cale[j] || (typeof r[c.key] === 'string' && /[^\s<>/]{20,}/.test(r[c.key])) ? '' : undefined} className={/[<>{}]/.test(String(typeof r[c.key] === 'string' ? r[c.key] : '')) ? 'komorka-kod' : undefined}>{r[c.key]}</td>
                ))}
              </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {szerokosc && <p className={karty ? 'tabela-wskazowka tabela-wskazowka--karty' : 'tabela-wskazowka'} aria-hidden="true" />}
      {przypis && <p className="porown-przypis">{przypis}</p>}
    </div>
  );
}
