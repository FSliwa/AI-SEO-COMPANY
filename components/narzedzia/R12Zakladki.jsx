// Runda 12: zakładki na przyciskach radio (bez JavaScriptu, strzałki działają natywnie, cała treść w HTML,
// pierwsza otwarta). Układ 'pas': segmenty o szerokości wagi, pod nimi opis. Układ 'strona': pola na kartce,
// obok opis. Na wąskim ekranie oba układają się w rozwijane wiersze.
import { Fragment } from 'react';

export default function R12Zakladki({ nazwa, uklad, pozycje }) {
  const fr = uklad === 'pas' ? pozycje.map((p) => `minmax(0, ${p.waga}fr)`).join(' ') : undefined;
  return (
    <div className={`r12z r12z--${uklad}`} style={{ '--ile': pozycje.length, ...(fr ? { '--fr': fr } : {}) }} data-bez-wejscia="" data-w-oknie="">
      {pozycje.map((p, i) => (
        <Fragment key={p.znak}>
          <input type="radio" name={nazwa} id={`${nazwa}-${i}`} defaultChecked={i === 0} />
          <label htmlFor={`${nazwa}-${i}`} style={{ '--i': i }}>
            <span>{p.znak}</span>
            {p.waga ? <b>{p.waga}%</b> : null}
          </label>
          <div className="r12z-tresc">{p.tresc}</div>
        </Fragment>
      ))}
    </div>
  );
}

export function R12Rachunek({ znak, strata, stratyOpis, bilans, bilansOpis, zwrot }) {
  return (
    <div className="r12r" data-w-oknie="" data-bez-wejscia="">
      <p className="r12w-znak">{znak}</p>
      <p className="r12r-strata"><b>{strata}</b><span>{stratyOpis}</span></p>
      <p className="r12r-bilans"><b>{bilans}</b><span>{bilansOpis}</span></p>
      <p className="r12r-zwrot">{zwrot}</p>
    </div>
  );
}
