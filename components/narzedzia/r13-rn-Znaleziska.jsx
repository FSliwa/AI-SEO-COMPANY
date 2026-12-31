'use client';

import { Children, useState } from 'react';
import useWejscie from '@/components/nowa/r13-useWejscie';
import '@/app/r13/narzedzia.css';

// „Co audyt znalazł”: duża liczba z tego samego zdania po lewej, firma i opis po prawej. Wskazany wiersz staje się
// czarnym przedmiotem; w wierszu meblowym pasek pokazuje, że film to prawie cała waga strony. Teksty przychodzą jako <li>.
const LICZBY = {
  pl: { l: [['12'], ['15,9', 'MB'], ['2'], ['24'], ['94']], film: 'film 13,9 MB' },
  en: { l: [['12'], ['15.9', 'MB'], ['2'], ['24'], ['94']], film: '13.9 MB video' },
  de: { l: [['12'], ['15,9', 'MB'], ['2'], ['24'], ['94']], film: 'Video 13,9 MB' },
};
const FILM = 1; // numer wiersza z paskiem

export default function Znaleziska({ jezyk, children }) {
  const [akt, setAkt] = useState(FILM);
  const [ruszony, setRuszony] = useState(false); // powtórka paska dopiero po wyborze wiersza, żeby nie zagrała przed wejściem
  const wybierz = (i) => { if (i !== akt) setRuszony(true); setAkt(i); };
  const ref = useWejscie(0.45);
  const { l, film } = LICZBY[jezyk];
  const klawisz = (e, i) => {
    const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    ref.current.children[(i + d + l.length) % l.length].focus();
  };
  return (
    <ul className="rn-z" ref={ref} data-bez-wejscia="" data-ruszony={ruszony ? '' : undefined}>
      {Children.toArray(children).map((li, i) => (
        <li
          key={li.key} tabIndex={0} data-on={akt === i ? '' : undefined} aria-current={akt === i ? 'true' : undefined}
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') wybierz(i); }}
          onClick={() => wybierz(i)} onFocus={() => wybierz(i)} onKeyDown={(e) => klawisz(e, i)}
        >
          <span className="rn-z-liczba" aria-hidden="true">{l[i][0]}{l[i][1] ? <small>{l[i][1]}</small> : null}</span>
          <div className="rn-z-tresc">{li.props.children}</div>
          {i === FILM ? <span className="rn-z-pas" aria-hidden="true"><span className="rn-z-film">{film}</span></span> : null}
        </li>
      ))}
    </ul>
  );
}
