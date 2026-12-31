// Darmowe szablony jako trzy karty z kartką PDF; cała karta prowadzi do szablonu (runda 12).
import './r12.css';

const WIERSZE = [[64, 48, 56, 30], [44, 60, 52, 58], [56, 36, 60, 46]];

export default function R12Szablony({ pozycje }) {
  return (
    <ul className="r12-szablony">
      {pozycje.map((p, i) => (
        <li key={i}>
          <span className="r12-kartka" aria-hidden="true">
            <svg viewBox="0 0 96 124">
              <path d="M8 0h58l30 30v86a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8Z" fill="#FFFFFF" />
              <path d="M66 0l30 30H74a8 8 0 0 1-8-8Z" fill="#CAC6C3" />
              <rect x="14" y="42" width="48" height="10" rx="5" fill="#111111" />
              {WIERSZE[i % 3].map((w, j) => <rect key={j} x="14" y={62 + j * 13} width={w} height="6" rx="3" fill={j === i ? '#E1532C' : '#CAC6C3'} />)}
            </svg>
            <b>PDF</b>
          </span>
          <p>{p}</p>
          <span className="r12-strzalka" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M9 7h8v8" /></svg></span>
        </li>
      ))}
    </ul>
  );
}
