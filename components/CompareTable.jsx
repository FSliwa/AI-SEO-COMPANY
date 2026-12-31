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

import { useId } from 'react';
import { dlugoscTekstu, naCalaSzerokosc } from '@/lib/tekstWezla';
import '@/app/r13/pytania.css';

// Runda 12: na telefonie i dla cenników układ zależy od tego, co tabela pokazuje (style: app/r12/porownania.css).
//   przel  - porównanie rozwiązań (kryterium × 2-4 strony): przełącznik kolumn (radio, bez JS),
//   liczby - same krótkie wartości: duże liczby obok siebie,
//   ceny   - do 4 usług z ceną: karty zamiast kolumn,
//   decyzje - tabela „przed jaką decyzją stoisz” z huba: duże wiersze, na telefonie rozwijane,
//   pytania - pytanie, dobra odpowiedź i czerwona flaga: spis pytań, obok jedna duża para odpowiedzi (radio, bez JS),
//   opisy  - reszta: karty z dużą nazwą pola nad wartością.
const KRYTERIUM = /^(kryterium|kriterium|criterion|cecha|feature|merkmal|bewertungskriterium|prüfkriterium)?(\s|$)/i;
const NIE_STRONA = /^(jak |how |wie |skąd|where |zasada|pass rule|pytanie$|question$|frage$|waga$|weight$|gewicht|szukamy|unikamy|we look|we avoid)/i;
const CENA = /^(cena|price|preis)/i;
const FLAGA = /^(czerwona flaga|red flag|warnsignal)/i;
const USLUGA = /(usług|pakiet|service|plan\b|package|leistung|paket)/i;

function ukladTabeli(id, columns, rows) {
  if (id === 'tabela-decyzji' || id === 'tabelle-entscheidung') return 'decyzje';
  const [pierwsza, ...reszta] = columns;
  const nazwa = String(pierwsza.label ?? '');
  if (rows.length <= 4 && columns.length <= 4 && USLUGA.test(nazwa) && reszta.some((c) => CENA.test(String(c.label)))) return 'ceny';
  if (reszta.length < 2) return '';
  if (reszta.length === 2 && rows.length >= 5 && FLAGA.test(String(reszta[1].label))) return 'pytania';
  if (rows.every((r) => reszta.every((c) => dlugoscTekstu(r[c.key]) <= 18))) return 'liczby';
  if (reszta.length <= 4 && KRYTERIUM.test(nazwa) && reszta.every((c) => typeof c.label === 'string' && !NIE_STRONA.test(c.label))) return 'przel';
  return 'opisy';
}

/** „Ahrefs Domain Rating (DR)” -> „Ahrefs Domain Rating”: nazwa na przycisk przełącznika. */
const krotko = (nazwa) => nazwa.replace(/\s*\(.*\)\s*$/, '');

// Wygląd: .porown-tabela w app/r7-tresc.css (czarny nagłówek, przyklejony przy przewijaniu strony).

export default function CompareTable({ caption, columns, rows, id, przypis, minWidth }) {
  const [pierwsza, ...reszta] = columns;
  // Dwie kolumny mieszczą się na telefonie z zawijaniem, więc nie wymuszamy przewijania.
  const szerokosc = columns.length > 2 ? (minWidth ?? columns.length * 156) : undefined;
  const etykieta = typeof caption === 'string' ? caption : undefined;
  const idPodpisu = id ? `${id}-podpis` : undefined;
  const karty = columns.length > 2;
  const uklad = ukladTabeli(id, columns, rows);
  const grupaRadia = useId();
  // Długie nazwy stron nie łamią się w środku słowa: przełącznik staje wtedy w pionie.
  const pion = uklad === 'przel' && reszta.some((c) => krotko(c.label).length > (reszta.length > 2 ? 20 : 28));
  const klasy = ['porown-tabela', columns.length <= 4 && !['decyzje', 'pytania'].includes(uklad) && 'porown-tabela--przyklejona', uklad && `r12-${uklad}`, pion && 'r12-pion'];

  // Wiersze z polem `grupa` (hub porównań) idą w osobnych <tbody> z nagłówkiem grupy.
  const ciala = [];
  rows.forEach((r, i) => {
    const ostatnie = ciala[ciala.length - 1];
    if (ostatnie && ostatnie.grupa === r.grupa) ostatnie.wiersze.push([r, i]);
    else ciala.push({ grupa: r.grupa, wiersze: [[r, i]] });
  });

  const wiersz = ([r, i]) => {
    const cale = naCalaSzerokosc(reszta.map((c) => dlugoscTekstu(r[c.key])));
    return (
      <tr key={r.id ?? i} role="row">
        <th role="rowheader" scope="row">
          {uklad === 'decyzje' ? (
            <label className="r12-pytanie">
              <input type="checkbox" defaultChecked={i === 0} />
              <span>{r[pierwsza.key]}</span>
            </label>
          ) : uklad === 'pytania' ? (
            <label className="r13-pyt">
              <input type="radio" name={grupaRadia} defaultChecked={i === 0} />
              <span>{r[pierwsza.key]}</span>
            </label>
          ) : r[pierwsza.key]}
        </th>
        {reszta.map((c, j) => {
          const tekst = typeof r[c.key] === 'string' ? r[c.key] : '';
          const klasa = [/[<>{}]/.test(tekst) && 'komorka-kod', uklad === 'ceny' && CENA.test(String(c.label)) && 'r12-cena', uklad === 'liczby' && dlugoscTekstu(r[c.key]) > 9 && 'r12-dluzsza', uklad === 'opisy' && /\d/.test(tekst) && tekst.length <= 14 && 'r12-krotka'].filter(Boolean).join(' ');
          return (
            <td key={c.key} role="cell" data-kolumna={typeof c.label === 'string' ? c.label : undefined} data-dlugie={cale[j] || /[^\s<>/]{20,}/.test(tekst) ? '' : undefined} className={klasa || undefined}>
              {['decyzje', 'pytania'].includes(uklad) ? <div>{r[c.key]}</div> : r[c.key]}
            </td>
          );
        })}
      </tr>
    );
  };

  return (
    <div className={klasy.filter(Boolean).join(' ')}>
      {caption && <p id={idPodpisu} className="porown-podpis">{caption}</p>}
      {uklad === 'przel' && (
        <fieldset className="r12-przelacznik" data-bez-wejscia="" style={{ '--n': reszta.length }} aria-label={etykieta}>
          <span className="r12-znacznik" aria-hidden="true" />
          {reszta.map((c, j) => (
            <label key={c.key}>
              <input type="radio" name={grupaRadia} defaultChecked={j === 0} />
              <span>{krotko(c.label)}</span>
            </label>
          ))}
        </fieldset>
      )}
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
          {ciala.map((cialo, n) => (
            <tbody key={cialo.grupa ?? n} role="rowgroup" style={uklad === 'pytania' ? { '--n': cialo.wiersze.length } : undefined}>
              {cialo.grupa && (
                <tr role="row" className="r12-grupa">
                  <th role="columnheader" scope="colgroup" colSpan={columns.length}>{cialo.grupa}</th>
                </tr>
              )}
              {cialo.wiersze.map(wiersz)}
            </tbody>
          ))}
        </table>
      </div>
      {szerokosc && <p className={karty ? 'tabela-wskazowka tabela-wskazowka--karty' : 'tabela-wskazowka'} aria-hidden="true" />}
      {przypis && <p className="porown-przypis">{przypis}</p>}
    </div>
  );
}
