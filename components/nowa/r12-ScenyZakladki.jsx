'use client';

import { useRef, useState } from 'react';

// Zakładki scenariuszy: pigułki, wybrana zapełnia się na czarno i jedno pole, które zmienia kolor i przedmiot.
// Wszystkie panele leżą w HTML jeden na drugim, więc pole ma stałą wysokość.
export default function ScenyZakladki({ pozycje }) {
  const [wybor, setWybor] = useState(0);
  const lista = useRef(null);

  const klawisz = (e) => {
    const krok = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!krok && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? pozycje.length - 1 : (wybor + krok + pozycje.length) % pozycje.length;
    setWybor(n);
    lista.current.querySelectorAll('[role="tab"]')[n].focus();
  };

  return (
    <div className="sc-zakladki">
      <div className="szer">
        <div ref={lista} className="sc-karty" role="tablist" onKeyDown={klawisz}>
          {pozycje.map((p, i) => (
            <button key={p.id} type="button" role="tab" id={`sc-z-${p.id}`} aria-controls={`sc-p-${p.id}`} aria-selected={wybor === i} tabIndex={wybor === i ? 0 : -1} onClick={() => setWybor(i)}>
              {p.tag}
            </button>
          ))}
        </div>
      </div>
      <div className={`sc-pole sc-pole--${pozycje[wybor].pole}`}>
        <div className="szer sc-panele">
          {pozycje.map((p, i) => (
            <div key={p.id} className="sc-panel" role="tabpanel" id={`sc-p-${p.id}`} aria-labelledby={`sc-z-${p.id}`} data-on={wybor === i ? '' : undefined}>
              {p.tresc}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
