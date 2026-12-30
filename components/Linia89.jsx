'use client';

// Grafika nagłówka „Nasze wyniki” (24.12.2026): ogonek cyfry 9 to kliknięcia Staniax z Google, tydzień
// po tygodniu. Ten sam rysunek jest w Figmie („Line 89 / …”) i na LinkedIn. To migawka z datą, nie dane
// na żywo: kształt cyfr pasuje tylko do liczby 89.
import { useEffect, useRef, useState } from 'react';
import './Linia89.css';

// Google Search Console, staniax.pl, 13 pełnych tygodni od 24.09 do 23.12.2026.
const TYGODNIE = [9, 9, 15, 15, 24, 20, 23, 25, 50, 44, 45, 57, 89];

const SZEROKA = { box: '0 0 1360 765', gruba: 34, kropka: 6, pole: { x: 77, dol: 640, h: 104, w: 270 }, od: 347, doo: 1266, szczyt: 330, r: 134, gora: 96, osiem: [800, 86, 104], lupa: [60, 13, 2, 8, 16, 6.5], napis: [90, 11, 31], os: [60, 1283, 712, 30] };
const WASKA = { box: '0 220 1080 980', gruba: 40, kropka: 7, pole: { x: 92, dol: 1080, h: 128, w: 316 }, od: 408, doo: 968, szczyt: 676, r: 174, gora: 292, osiem: [384, 128, 150], lupa: [68, 16, 3, 9, 19, 8], napis: [103, 13, 38], os: [72, 988, 1160, 46] };

const TEKSTY = {
  pl: { start: '9 kliknięć', od: 'Tydzień 1', doo: 'Tydzień 13', opis: 'Kliknięcia z Google na stronie Staniax wzrosły z 9 do 89 tygodniowo w 13 tygodni.', mocne: 'Staniax: z 9 do 89 kliknięć z Google tygodniowo.', reszta: 'Kropka to tydzień, od 24.09 do 23.12.2026. Źródło: Google Search Console.' },
  en: { start: '9 clicks', od: 'Week 1', doo: 'Week 13', opis: 'Google clicks to the Staniax website grew from 9 to 89 a week in 13 weeks.', mocne: 'Staniax: from 9 to 89 Google clicks a week.', reszta: 'Each dot is one week, 24 Sep to 23 Dec 2026. Source: Google Search Console.' },
};

const z = (n) => Number(n.toFixed(2));

function ksztalt(g) {
  const { pole: p, od, doo, szczyt, r, gora } = g;
  const krok = (doo - od) / (TYGODNIE.length - 1);
  const skala = (p.dol - szczyt) / (TYGODNIE.at(-1) - TYGODNIE[0]);
  const pkt = TYGODNIE.map((v, i) => [od + krok * i, p.dol - (v - TYGODNIE[0]) * skala]);
  // Krzywa monotoniczna przez punkty: nie pokazuje wzrostu ani spadku, którego nie ma w danych.
  const n = pkt.length;
  const d = pkt.slice(1).map((q, i) => (q[1] - pkt[i][1]) / krok);
  const m = pkt.map((_, i) => (i === 0 || i === n - 1 || d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i])));
  let s = '';
  for (let i = 0; i < n - 2; i += 1) {
    const [x1, y1] = pkt[i];
    const [x2, y2] = pkt[i + 1];
    s += `C${z(x1 + krok / 3)} ${z(y1 + (krok / 3) * m[i])} ${z(x2 - krok / 3)} ${z(y2 - (krok / 3) * m[i + 1])} ${z(x2)} ${z(y2)}`;
  }
  // Ostatni tydzień wchodzi pionowo w trzon dziewiątki.
  const [xa, ya] = pkt[n - 2];
  const [xb, yb] = pkt[n - 1];
  s += `C${z(xa + krok * 0.62)} ${z(ya + krok * 0.62 * m[n - 2])} ${z(xb)} ${z(yb + (ya - yb) * 0.55)} ${z(xb)} ${z(yb)}`;
  const c = p.h / 2;
  const pasek = `M${p.x + p.w - c} ${p.dol}A${c} ${c} 0 0 0 ${p.x + p.w - c} ${p.dol - p.h}H${p.x + c}A${c} ${c} 0 0 0 ${p.x + c} ${p.dol}H${od}`;
  const y9 = gora + r;
  const dziewiec = `V${y9}A${r} ${r} 0 0 0 ${doo - 2 * r} ${y9}A${r} ${r} 0 0 0 ${doo} ${y9}`;
  const [x8, r1, r2] = g.osiem;
  const y8 = gora + 2 * r1;
  const osiem = `M${x8} ${y8}A${r1} ${r1} 0 1 1 ${x8 + 0.01} ${y8}A${r2} ${r2} 0 1 1 ${x8} ${y8}Z`;
  return { pkt, linia: pasek + s + dziewiec, osiem };
}

function Rysunek({ g, t, klasa }) {
  const { pkt, linia, osiem } = ksztalt(g);
  const { pole: p } = g;
  const srodek = p.dol - p.h / 2;
  const [lx, lr, lo, la, lb, lg] = g.lupa;
  const [ox1, ox2, oy, orozm] = g.os;
  return (
    <svg className={klasa} viewBox={g.box} aria-hidden="true" focusable="false">
      <rect x={p.x} y={p.dol - p.h} width={p.w} height={p.h} rx={p.h / 2} fill="#FFFFFF" />
      <g fill="none" stroke="#E1532C" strokeWidth={g.gruba} strokeLinecap="round" strokeLinejoin="round">
        <path className="linia89-osiem" d={osiem} pathLength="1" />
        <path className="linia89-dziewiec" d={linia} pathLength="1" />
      </g>
      <g className="linia89-kropki" fill="#111111">
        {pkt.map(([x, y], i) => <circle key={x} cx={z(x)} cy={z(y)} r={g.kropka} style={{ '--n': i }} />)}
      </g>
      <g transform={`translate(${p.x + lx} ${srodek})`} fill="none" stroke="#111111" strokeWidth={lg} strokeLinecap="round">
        <circle cx={-lo} cy={-lo} r={lr} />
        <path d={`M${la} ${la}L${lb} ${lb}`} />
      </g>
      <text x={p.x + g.napis[0]} y={srodek + g.napis[1]} fontSize={g.napis[2]} fontWeight="700" letterSpacing="-0.8" fill="#111111">{t.start}</text>
      <g fontSize={orozm} fontWeight="600" fill="#FFFFFF">
        <text x={ox1} y={oy}>{t.od}</text>
        <text x={ox2} y={oy} textAnchor="end">{t.doo}</text>
      </g>
    </svg>
  );
}

export default function Linia89({ lang }) {
  const t = TEKSTY[lang] ?? TEKSTY.en;
  const ref = useRef(null);
  // '' = narysowane (serwer, bez JavaScriptu, ograniczony ruch), 'czeka' = poza ekranem, 'rysuj' = animacja.
  const [stan, setStan] = useState('');
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let pierwszy = true;
    const io = new IntersectionObserver(([w]) => {
      if (w.isIntersecting) {
        io.disconnect();
        if (!pierwszy) setStan('rysuj');
      } else if (pierwszy) {
        setStan('czeka');
      }
      pierwszy = false;
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="linia89">
      <div ref={ref} className="linia89-okno" data-stan={stan || undefined} role="img" aria-label={t.opis}>
        <Rysunek g={SZEROKA} t={t} klasa="linia89-szeroka" />
        <Rysunek g={WASKA} t={t} klasa="linia89-waska" />
      </div>
      <figcaption><strong>{t.mocne}</strong> {t.reszta}</figcaption>
    </figure>
  );
}
