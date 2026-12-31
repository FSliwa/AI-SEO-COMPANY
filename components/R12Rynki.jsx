'use client';

// Rynki Mazowsza i dzielnice Warszawy: akordeon (treść zawsze w HTML) i schemat obok. Wybrana pozycja
// zapala swoje punkty na schemacie; punkt na schemacie też wybiera pozycję.
import { useId, useState } from 'react';
import './R12Rynki.css';

// [nazwa, x, y, strona podpisu] na schemacie 720 x 560. Układ według położenia, odległości ściśnięte (nie w skali).
const MAZOWSZE = [
  [['Pruszków', 280, 330, 'l'], ['Grodzisk Maz.', 224, 370, 'l'], ['Błonie', 204, 292, 'g'], ['Ożarów Maz.', 290, 248, 'l'], ['Sochaczew', 96, 284, 'd']],
  [['Radom', 396, 512, 'p'], ['Płock', 96, 150, 'd'], ['Siedlce', 646, 296, 'd'], ['Ciechanów', 276, 62, 'p']],
  [['Piaseczno', 372, 372, 'd'], ['Legionowo', 344, 188, 'g'], ['Otwock', 428, 350, 'p'], ['Mińsk Maz.', 494, 302, 'p'], ['Wołomin', 430, 212, 'p'], ['Nowy Dwór Maz.', 276, 190, 'l']],
];
const DROGI = [
  ['A2', 'M20 270 L150 296 L250 322 L360 280 L494 290 L700 292', 660, 280],
  ['S7', 'M236 16 L282 170 L360 280 L376 420 L402 548', 414, 548],
  ['S8', 'M86 500 L220 396 L360 280 L462 180 L610 60', 618, 56],
];
// Dzielnice: [nazwa, x, y, promień, strona podpisu]
const WARSZAWA = [
  [['Śródmieście', 378, 282, 77, 'w'], ['Wola', 258, 256, 46, 'w']],
  [['Mokotów', 368, 380, 46, 'w'], ['Służewiec', 290, 412, 44, 'w']],
  [['Ursynów', 350, 478, 52, 'w'], ['Wilanów', 458, 436, 46, 'w'], ['Białołęka', 364, 96, 74, 'w']],
  [['Praga-Południe', 526, 316, 66, 'w'], ['Praga-Północ', 446, 196, 54, 'w']],
];
const WISLA = 'M566 560 C540 470 470 420 436 340 C412 284 398 252 360 214 C316 170 268 140 236 16';

function Punkt({ p, mapa }) {
  if (mapa === 'warszawa') {
    const [nazwa, x, y, r] = p;
    return (
      <g style={{ transformOrigin: `${x}px ${y}px` }} className="ob-punkt">
        <circle cx={x} cy={y} r={r} />
        <text x={x} y={y + 5} textAnchor="middle">{nazwa}</text>
      </g>
    );
  }
  const [nazwa, x, y, s] = p;
  const t = { l: [x - 16, y + 6, 'end'], p: [x + 16, y + 6, 'start'], g: [x, y - 18, 'middle'], d: [x, y + 32, 'middle'] }[s];
  return (
    <g style={{ transformOrigin: `${x}px ${y}px` }} className="ob-punkt">
      <circle cx={x} cy={y} r="10" />
      <text x={t[0]} y={t[1]} textAnchor={t[2]}>{nazwa}</text>
    </g>
  );
}

export default function R12Rynki({ mapa, pozycje, en = false }) {
  const [wybor, setWybor] = useState(0);
  const id = useId();
  const grupy = mapa === 'warszawa' ? WARSZAWA : MAZOWSZE;
  return (
    <div className={`ob ob--${mapa}`}>
      <figure className="ob-mapa">
        <svg viewBox={mapa === 'warszawa' ? '130 0 480 560' : '0 0 720 560'} aria-hidden="true" focusable="false">
          {mapa === 'warszawa' ? (
            <path className="ob-wisla" d={WISLA} />
          ) : (
            <>
              {DROGI.map(([n, d, x, y]) => <g key={n} className="ob-droga"><path d={d} /><text x={x} y={y}>{n}</text></g>)}
              <circle className="ob-stolica" cx="360" cy="280" r="44" />
            </>
          )}
          {/* Wybrana grupa na końcu, żeby jej punkty i podpisy leżały na wierzchu. */}
          {grupy.map((_, i) => (i + wybor + 1) % grupy.length).map((i) => (
            <g key={i} className={i === wybor ? 'ob-grupa ob-grupa--wybrana' : 'ob-grupa'} onClick={() => setWybor(i)}>
              {grupy[i].map((p, j) => <g key={p[0]} style={{ '--i': j }}><Punkt p={p} mapa={mapa} /></g>)}
            </g>
          ))}
          {mapa !== 'warszawa' && <text className="ob-stolica-podpis" x="360" y="226" textAnchor="middle">Warszawa</text>}
        </svg>
        <figcaption>{en ? 'Schematic view, not to scale' : 'Schemat poglądowy, nie w skali'}</figcaption>
      </figure>
      <div className="ob-lista">
        {pozycje.map((p, i) => (
          <div key={p.tytul} className={i === wybor ? 'ob-poz ob-poz--otwarta' : 'ob-poz'}>
            <h3>
              <button type="button" id={`${id}-g${i}`} aria-expanded={i === wybor} aria-controls={`${id}-p${i}`} onClick={() => setWybor(i)}>
                <span>{p.tytul}</span>
                <i aria-hidden="true" />
              </button>
            </h3>
            <div className="ob-panel" id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-g${i}`}>
              <div><div className="ob-tresc">{p.tresc}</div></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
