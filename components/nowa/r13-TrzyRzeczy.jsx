'use client';

import { useState } from 'react';
import Ikona from './Ikony';
import useWejscie from './r13-useWejscie';
import './r13-trzy-rzeczy.css';

// „Skuteczność opiera się na trzech rzeczach”: strona, treści i linki spływają razem do telefonu. Kafel to włącznik:
// po wyłączeniu jednego strumień wysycha i telefon milknie. Wskazany kafel zapala swój fragment zdania obok (CSS :has).
const RYSUNKI = {
  strona: (
    <>
      <rect x="8" y="10" width="144" height="100" rx="14" fill="#FFFFFF" />
      <path d="M8 24a14 14 0 0 1 14-14h116a14 14 0 0 1 14 14v8H8z" fill="#E1532C" />
      <circle cx="24" cy="21" r="4" fill="#111111" /><circle cx="37" cy="21" r="4" fill="#111111" />
      <rect x="22" y="46" width="72" height="12" rx="6" fill="#111111" /><rect x="22" y="66" width="54" height="8" rx="4" fill="#CAC6C3" /><rect x="22" y="80" width="62" height="8" rx="4" fill="#CAC6C3" />
      <g className="tr3-lupa"><circle cx="112" cy="70" r="22" fill="#FBE6DD" stroke="#111111" strokeWidth="9" /><path d="m128 87 18 19" stroke="#111111" strokeWidth="11" strokeLinecap="round" /></g>
    </>
  ),
  tresci: (
    <>
      <g className="tr3-pyt"><path d="M10 12h76a14 14 0 0 1 14 14v24a14 14 0 0 1-14 14H36L18 80V64h-8z" fill="#111111" /><text x="55" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="700">?</text></g>
      <g className="tr3-odp"><path d="M150 52H74a14 14 0 0 0-14 14v32a14 14 0 0 0 14 14h76z" fill="#FFFFFF" /><rect x="76" y="66" width="62" height="9" rx="4.500" fill="#111111" /><rect x="76" y="82" width="46" height="9" rx="4.500" fill="#CAC6C3" /></g>
    </>
  ),
  linki: (
    <>
      <path d="M34 30 82 64M128 24 82 64M40 100l42-36M128 98 82 64" stroke="#111111" strokeWidth="9" strokeLinecap="round" />
      <g className="tr3-wezly"><circle cx="34" cy="30" r="17" fill="#111111" /><circle cx="128" cy="24" r="14" fill="#111111" /><circle cx="40" cy="100" r="14" fill="#111111" /><circle cx="128" cy="98" r="18" fill="#111111" /></g>
      <circle cx="82" cy="64" r="25" fill="#E1532C" />
    </>
  ),
};
const T = {
  pl: { nazwy: ['Strona', 'Treści', 'Linki'], dzwoni: 'Telefon dzwoni', milczy: 'Telefon milczy', podpis: 'Kliknij kafel, żeby go wyłączyć.' },
  de: { nazwy: ['Website', 'Inhalte', 'Links'], dzwoni: 'Telefon klingelt', milczy: 'Telefon schweigt', podpis: 'Kachel anklicken, um sie auszuschalten.' },
};
const RZECZY = [['strona', 100], ['tresci', 300], ['linki', 500]];
// Pasmo o szerokości 84 u góry i 60 na dole, od środka kafla do wspólnego wejścia nad telefonem.
const pasmo = (x, i) => {
  const d = 240 + i * 60;
  return `M${x - 42} 0C${x - 42} 110 ${d - 30} 90 ${d - 30} 200H${d + 30}C${d + 30} 90 ${x + 42} 110 ${x + 42} 0Z`;
};

export default function TrzyRzeczy({ lang = 'pl' }) {
  const t = T[lang];
  const [wl, setWl] = useState([true, true, true]);
  const ref = useWejscie(0.45);
  const dzwoni = wl.every(Boolean);
  return (
    <div className="tr3" ref={ref} data-dzwoni={dzwoni ? '' : undefined} data-bez-wejscia="">
      <div className="tr3-rzeczy">
        {RZECZY.map(([id], i) => (
          <button
            key={id} type="button" className={`tr3-rzecz tr3-rzecz--${id}`} aria-pressed={wl[i]}
            onClick={() => setWl(wl.map((v, j) => (j === i ? !v : v)))}
          >
            <svg viewBox="0 0 160 120" fill="none" aria-hidden="true" focusable="false">{RYSUNKI[id]}</svg>
            <span className="tr3-nazwa">{t.nazwy[i]}</span>
          </button>
        ))}
      </div>
      <svg className="tr3-strumienie" viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        {RZECZY.map(([id, x], i) => <path key={id} className={`tr3-pasmo tr3-pasmo--${id}`} data-wl={wl[i] ? '' : undefined} d={pasmo(x, i)} />)}
      </svg>
      <p className="tr3-telefon">
        <span aria-live="polite">{dzwoni ? t.dzwoni : t.milczy}</span>
        <i><Ikona nazwa="sluchawka" /></i>
      </p>
      <p className="tr3-podpis">{t.podpis}</p>
    </div>
  );
}
