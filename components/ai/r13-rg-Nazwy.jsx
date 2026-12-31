'use client';
// Runda 13: trzy nazwy jako duży wybór. Z każdej nazwy linie biegną do tych samych czterech odpowiedzi,
// bo to ta sama usługa. Po zmianie wyboru linie rysują się od nowa.
import { useState } from 'react';

const NAZWY = ['GEO', 'AI SEO', 'LLM SEO'];
const GDZIE = ['Google AI Overview', 'ChatGPT', 'Gemini', 'Perplexity'];

export default function NazwyWybor() {
  const [w, ustaw] = useState(0);
  const [ruszone, ruszyl] = useState(false);
  const wybierz = (i) => { ustaw(i); ruszyl(true); };
  return (
    <div className="rg-nz" data-ruszone={ruszone ? '' : undefined} data-bez-wejscia="">
      <div className="rg-nz-slowa" style={{ '--w': w }}>
        <i className="rg-nz-znak" aria-hidden="true" />
        {NAZWY.map((n, i) => (
          <button key={n} type="button" aria-pressed={w === i} onClick={() => wybierz(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && w !== i && wybierz(i)}>{n}</button>
        ))}
      </div>
      <svg key={w} className="rg-nz-linie" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        {GDZIE.map((g, i) => {
          const a = 50 + w * 100; const b = 37.5 + i * 75;
          return <path key={g} d={`M0 ${a}C55 ${a} 45 ${b} 100 ${b}`} />;
        })}
      </svg>
      <ul key={`g${w}`} className="rg-nz-gdzie" aria-hidden="true">{GDZIE.map((g, i) => <li key={g} style={{ '--i': i }}>{g}</li>)}</ul>
    </div>
  );
}
