'use client';

// Runda 13: dwie rzeczy, które naprawdę potrzebują przeglądarki: jednorazowe wejście rysunku i kopiowanie polecenia.
import { useEffect, useRef, useState } from 'react';
import useWejscie from '@/components/nowa/r13-useWejscie';
import '@/app/r13/porownania.css';

export function RpWejscie({ className, children, prog = 0.45, ...reszta }) {
  const ref = useWejscie(prog);
  return <div ref={ref} className={className} data-bez-wejscia="" {...reszta}>{children}</div>;
}

export function RpKopiuj({ tekst }) {
  const [jest, setJest] = useState(false);
  const czas = useRef(0);
  useEffect(() => () => clearTimeout(czas.current), []);
  const kopiuj = async () => {
    try {
      await navigator.clipboard.writeText(tekst);
    } catch {
      return;
    }
    setJest(true);
    clearTimeout(czas.current);
    czas.current = setTimeout(() => setJest(false), 2400);
  };
  return (
    <>
      <button type="button" className={`rp-kopiuj${jest ? ' rp-kopiuj--jest' : ''}`} onClick={kopiuj} aria-label="Kopiuj polecenie">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <g className="rp-kopiuj-kartki"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h8" /></g>
          <path className="rp-kopiuj-ptaszek" d="m5 13 4.5 4.5L19 7.5" />
        </svg>
      </button>
      <span className="rp-czytnik" role="status">{jest ? 'Skopiowano' : ''}</span>
    </>
  );
}
