'use client';

// Suwak „przed / po” na stronie makiety redesignu. Plik źródłowy ma oba zrzuty obok siebie (komputer: jeden
// pod drugim, telefon: lewy i prawy), więc dwie warstwy pokazują ten sam obraz z innym przesunięciem i nie
// trzeba nowych plików. Steruje zwykły <input type="range">: palec, mysz i klawiatura działają bez obsługi w JS.
import { useState } from 'react';
import st from './SuwakPrzedPo.module.css';

export default function SuwakPrzedPo({ rodzaj, src, srcSet, alt, przed, po, etykieta }) {
  const [p, setP] = useState(50);
  const telefon = rodzaj === 'telefon';
  // Obraz jest kilka razy szerszy od okna suwaka, stąd osobne sizes.
  const sizes = telefon ? '800px' : '(max-width: 900px) 134vw, 1150px';
  const obraz = (klasa, opis) => (
    // eslint-disable-next-line @next/next/no-img-element -- WebP w trzech szerokościach podajemy wprost (srcSet)
    <img className={`${st.obraz} ${klasa}`} src={src} srcSet={srcSet} sizes={sizes} alt={opis} loading="lazy" decoding="async" draggable="false" />
  );
  return (
    <div className={`${st.suwak} ${telefon ? st.telefon : st.komputer}`} style={{ '--p': `${p}%` }}>
      <div className={st.warstwa}>{obraz(st.przed, alt)}</div>
      <div className={`${st.warstwa} ${st.warstwaPo}`}>{obraz(st.po, '')}</div>
      <span className={`${st.podpis} ${st.podpisPrzed}`} aria-hidden="true">{przed}</span>
      <span className={`${st.podpis} ${st.podpisPo}`} aria-hidden="true">{po}</span>
      <input
        className={st.zakres}
        type="range"
        min="0"
        max="100"
        step="1"
        value={p}
        onChange={(e) => setP(Number(e.target.value))}
        aria-label={etykieta}
        aria-valuetext={`${przed} ${p}%, ${po} ${100 - p}%`}
      />
      <span className={st.kreska} aria-hidden="true">
        <span className={st.uchwyt}>
          <svg viewBox="0 0 24 24" focusable="false"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></svg>
        </span>
      </span>
    </div>
  );
}
