'use client';

// Pas klienta: olbrzymia liczba leży na polu jego kliknięć tydzień po tygodniu. Mysz, palec i klawiatura (input range)
// prowadzą kropkę, a liczba pokazuje wtedy wskazany tydzień; po zejściu wraca suma okresu.
import { useState } from 'react';
import { dokladnie } from '@/lib/formatGsc';
import { dzien, jednostka } from '@/lib/nowa/portfolio';
import { sciezka, naKrzywej } from './krzywa';
import useWejscie from './r13-useWejscie';

export default function PoleTygodni({ seria, opis, podpis, lang, liczba, okres }) {
  const jezyk = lang === 'pl' ? 'pl' : 'en';
  const [wskazany, setWskazany] = useState(null);
  const ref = useWejscie(0.45);
  const max = Math.max(1, ...seria.map((t) => t[2]));
  const w = seria.map((t) => (t[2] / max) * 0.9);
  const ostatni = seria.length - 1;
  // Skala krzywej: wartość przy ostatnim tygodniu i przy najwyższym, o ile stoi na tyle daleko, że podpisy się nie zleją.
  const szczyt = seria.findIndex((t) => t[2] === max);
  const podpisane = szczyt >= 0 && ostatni - szczyt > 2 ? [szczyt, ostatni] : [ostatni];
  const nr = Math.min(wskazany ?? ostatni, ostatni);
  const [od, doDnia, klik] = seria[nr];
  const zakres = `${dzien(od, jezyk)}-${dzien(doDnia, jezyk)}`;
  const zMyszy = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    setWskazany(Math.round(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * ostatni));
  };
  return (
    <figure className="dm-pole" ref={ref} data-bez-wejscia="" data-tydzien={wskazany === null ? undefined : ''} style={{ '--x': nr / ostatni, '--y': naKrzywej(w, nr / ostatni), '--y0': w[0], '--yk': w[ostatni] }}>
      <div className="dm-glowa">
        <div className="dm-suma">
          <p className="dm-liczba">{liczba}</p>
          <p className="dm-podpis"><span>{okres[0]}</span> <span className="dm-razem">{okres[1]}</span></p>
        </div>
        <div className="dm-suma dm-suma--tydzien" aria-hidden="true">
          <p className="dm-liczba">{dokladnie(klik, jezyk)}</p>
          <p className="dm-podpis"><span>{jednostka(klik, 'klik', jezyk)}</span> <span className="dm-razem">{zakres}</span></p>
        </div>
      </div>
      <div className="dm-rysunek" onPointerMove={zMyszy} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setWskazany(null); }}>
        <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d={sciezka(w)} />
        </svg>
        {podpisane.map((i) => <b key={i} className="dm-wartosc" data-koniec={i === ostatni ? '' : undefined} aria-hidden="true" style={{ '--wx': i / Math.max(1, ostatni), '--wy': w[i] }}>{dokladnie(seria[i][2], jezyk)}</b>)}
        <span className="dm-linia" aria-hidden="true" />
        <span className="dm-punkt" aria-hidden="true"><span className="kropka" /></span>
        <input
          type="range" min="0" max={ostatni} value={nr} onChange={(e) => setWskazany(Number(e.target.value))} onBlur={() => setWskazany(null)}
          aria-label={opis} aria-valuetext={`${zakres}: ${dokladnie(klik, jezyk)} ${jednostka(klik, 'klik', jezyk)}`}
        />
      </div>
      <figcaption>{podpis}</figcaption>
    </figure>
  );
}
