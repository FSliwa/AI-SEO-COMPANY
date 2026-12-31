'use client';
// Runda 13: spis pytań i jedno pole z wybraną odpowiedzią (od 960 px), na telefonie harmonijka. Wszystkie
// odpowiedzi są w HTML. W polu pytanie i schemat ze słów odpowiedzi, który rysuje się po każdej zmianie.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// karty: { id, pytanie, odpowiedz, schemat?: [[skąd, dokąd]], zrodlo?, wiecej? }
export default function PytaniaPole({ karty, etykieta = 'Spis pytań' }) {
  const [w, ustaw] = useState(0);
  const [ruszone, ruszyl] = useState(false);
  const spis = useRef(null);
  const wybierz = (i) => { ustaw(i); ruszyl(true); };

  useLayoutEffect(() => {
    const el = spis.current;
    if (!el) return undefined;
    const licz = () => {
      const a = el.querySelector('[aria-current="true"]');
      if (!a) return;
      el.style.setProperty('--zt', `${a.offsetTop}px`);
      el.style.setProperty('--zh', `${a.offsetHeight}px`);
    };
    licz();
    const o = new ResizeObserver(licz);
    o.observe(el);
    return () => o.disconnect();
  }, [w]);

  useEffect(() => {
    const zAdresu = () => {
      const i = karty.findIndex((k) => `#${k.id}` === window.location.hash);
      if (i < 0) return;
      ustaw(i);
      const p = document.getElementById(`p-${karty[i].id}`);
      if (p) p.checked = true;
    };
    zAdresu();
    window.addEventListener('hashchange', zAdresu);
    return () => window.removeEventListener('hashchange', zAdresu);
  }, [karty]);

  const klawisz = (e, i) => {
    const n = karty.length;
    const cel = { ArrowDown: (i + 1) % n, ArrowRight: (i + 1) % n, ArrowUp: (i - 1 + n) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (e.key === ' ') { e.preventDefault(); wybierz(i); return; }
    if (cel === undefined) return;
    e.preventDefault();
    wybierz(cel);
    spis.current.querySelectorAll('a')[cel].focus();
  };

  return (
    <div className="rg-py" data-ruszone={ruszone ? '' : undefined} data-bez-wejscia="">
      <nav className="rg-py-spis" aria-label={etykieta} ref={spis}>
        <i className="rg-py-znak" aria-hidden="true" />
        {karty.map((k, i) => (
          <a
            key={k.id} href={`#${k.id}`} aria-current={w === i ? 'true' : undefined} tabIndex={w === i ? 0 : -1}
            onClick={(e) => { e.preventDefault(); wybierz(i); }} onKeyDown={(e) => klawisz(e, i)}
          >{k.pytanie}</a>
        ))}
      </nav>
      <ul className="rg-py-pole">
        {karty.map((k, i) => (
          <li key={k.id} id={k.id} data-on={w === i ? '' : undefined}>
            <input type="checkbox" className="rg-py-przel" id={`p-${k.id}`} defaultChecked={i === 0} aria-label={k.pytanie} />
            <label htmlFor={`p-${k.id}`} className="rg-py-glowa">
              <h3>{k.pytanie}</h3>
              <i aria-hidden="true" />
            </label>
            <div className="rg-py-zwoj">
              <div>
                {k.schemat && (
                  <div className="rg-py-schemat" aria-hidden="true">
                    {k.schemat.map(([a, b], n) => (
                      <div key={b} style={{ '--i': n }}><span>{a}</span><i /><b>{b}</b></div>
                    ))}
                  </div>
                )}
                <p>{k.odpowiedz}</p>
                <div className="rg-py-dol">{k.zrodlo}{k.wiecej}</div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
