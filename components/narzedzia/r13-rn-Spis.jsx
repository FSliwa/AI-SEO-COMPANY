'use client';

import { Children, useEffect, useRef, useState } from 'react';
import '@/app/r13/narzedzia.css';

// Spis narzędzi i jeden duży podgląd wskazanego. Wiersze (artykuły z huba) przychodzą jako dzieci, bez zmian w HTML;
// podgląd powtarza ich obrazy (alt="", aria-hidden). Układ i wersja na telefon: app/r13/narzedzia.css (.rn-s).
export default function Spis({ obrazy, odwrot, children }) {
  const [akt, setAkt] = useState(0);
  const ref = useRef(null);
  // Wysokość podglądu (--h): pod nim stoi opis wskazanego narzędzia.
  useEffect(() => {
    const el = ref.current;
    const pole = el?.querySelector('.rn-s-pole');
    if (!pole || !('ResizeObserver' in window)) return undefined;
    const o = new ResizeObserver(() => el.style.setProperty('--h', `${pole.offsetHeight}px`));
    o.observe(pole);
    return () => o.disconnect();
  }, []);
  const wskaz = (e) => {
    const w = e.target.closest?.('.rn-s-gniazdo');
    if (w) setAkt([...e.currentTarget.children].indexOf(w));
  };
  // Dotyk przy widocznym podglądzie: dotknięcie nazwy niewybranego narzędzia najpierw je pokazuje, drugie prowadzi dalej.
  const nowy = useRef(false);
  const przed = (e) => {
    const w = e.target.closest?.('.rn-s-gniazdo');
    nowy.current = e.pointerType !== 'mouse' && Boolean(w) && !w.hasAttribute('data-on') && window.matchMedia('(min-width: 56.25em)').matches;
  };
  const stop = (e) => {
    const a = e.target.closest?.('a');
    if (!nowy.current || !a) return;
    const r = a.getBoundingClientRect();
    if (e.clientX <= r.right) e.preventDefault(); // strzałka stoi za prawą krawędzią nazwy
    nowy.current = false;
  };
  const lista = Children.toArray(children);
  return (
    <div className="rn-s" ref={ref} data-odwrot={odwrot ? '' : undefined} data-bez-wejscia="">
      <div className="rn-s-lista" onPointerOver={(e) => { if (e.pointerType === 'mouse') wskaz(e); }} onClick={wskaz} onFocus={wskaz} onPointerDownCapture={przed} onClickCapture={stop}>
        {lista.map((w, i) => <div key={w.key} className="rn-s-gniazdo" data-on={akt === i ? '' : undefined}>{w}</div>)}
      </div>
      <div className="rn-s-podglad" aria-hidden="true">
        <div className="rn-s-pole">
          {obrazy.map((o, i) => o ? (
            <figure key={o.src} data-on={akt === i ? '' : undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element -- gotowe pliki WebP w trzech szerokościach */}
              <img src={o.src} srcSet={o.srcSet} sizes="(min-width: 1921px) 1140px, (max-width: 899px) 1px, 760px" alt="" width={o.width} height={o.height} loading="lazy" decoding="async" />
              <figcaption>{o.podpis}</figcaption>
            </figure>
          ) : null)}
        </div>
      </div>
    </div>
  );
}
