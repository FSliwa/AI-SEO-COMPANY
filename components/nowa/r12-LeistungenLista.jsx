'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from './Lacze';
import Ikona from './Ikony';

// Lista usług (DE): po lewej same tytuły, po prawej jedno duże pole z wybraną usługą. Na telefonie harmonijka.
// Wszystkie opisy i odnośniki są w HTML.
export default function LeistungenLista({ pozycje }) {
  const [wybor, setWybor] = useState(0);
  const [zwiniete, setZwiniete] = useState(false);
  const ref = useRef(null);

  // Pomarańczowa kreska jedzie do wybranego tytułu.
  useLayoutEffect(() => {
    const ul = ref.current;
    const licz = () => {
      const a = ul.querySelector('[data-on] .d-le-glowka');
      if (!a) return;
      ul.style.setProperty('--zy', `${a.offsetTop}px`);
      ul.style.setProperty('--zs', a.offsetHeight / 100);
    };
    licz();
    const o = new ResizeObserver(licz);
    o.observe(ul);
    return () => o.disconnect();
  }, [wybor]);

  const klik = (i) => {
    const szeroko = window.matchMedia('(min-width: 62.5em)').matches;
    if (!szeroko && i === wybor) { setZwiniete(!zwiniete); return; }
    setZwiniete(false);
    setWybor(i);
    if (szeroko) return;
    // Na telefonie zwinięcie pozycji wyżej nie może wynieść klikniętej poza ekran.
    const glowa = ref.current.children[i];
    const gdzie = glowa.getBoundingClientRect().top;
    let start = 0;
    const trzymaj = (czas) => {
      start ||= czas;
      const o = glowa.getBoundingClientRect().top - gdzie;
      if (Math.abs(o) >= 1) window.scrollBy({ top: o, behavior: 'instant' });
      if (czas - start < 520) requestAnimationFrame(trzymaj);
    };
    requestAnimationFrame(trzymaj);
  };

  return (
    <ul ref={ref} className="d-le-lista szer" data-bez-wejscia="">
      {pozycje.map((p, i) => (
        <li key={p.id} data-on={wybor === i ? '' : undefined} data-zwiniete={wybor === i && zwiniete ? '' : undefined}>
          <div className="d-le-glowka" onPointerEnter={(e) => { if (e.pointerType === 'mouse' && window.matchMedia('(min-width: 62.5em)').matches) setWybor(i); }}>
            <span className="d-le-nad">{p.nad}</span>
            <h3>
              <button type="button" aria-expanded={wybor === i && !zwiniete} aria-controls={`d-le-${i}`} onClick={() => klik(i)} onFocus={() => { if (window.matchMedia('(min-width: 62.5em)').matches) setWybor(i); }}>
                {p.titel}
              </button>
            </h3>
            <span className="d-le-kolo" aria-hidden="true"><Ikona nazwa="strzalka" /></span>
          </div>
          <div className="d-le-pole" id={`d-le-${i}`}>
            <div className="d-le-wnetrze">
              {p.obiekt}
              <p className="d-le-tekst">{p.text}</p>
              <ul className="d-le-fakty">
                {p.lieferung.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <Link href={p.id} className="d-le-dalej" data-cta="de_home_leistung">{p.linktext}<Ikona nazwa="strzalka" /></Link>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
