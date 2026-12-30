'use client';

import { useEffect, useRef } from 'react';

// Dwie rzeczy, których samo <details name> nie robi:
// 1) wejście z adresu #narz-... otwiera właściwy wiersz,
// 2) po kliknięciu wiersz zostaje pod palcem, choć zamyka się ten nad nim.
export default function NarzedziaHarmonijka({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const zKotwicy = () => {
      const id = window.location.hash.slice(1);
      const el = id && document.getElementById(id);
      if (!el || !ref.current?.contains(el) || el.open) return;
      el.open = true;
      requestAnimationFrame(() => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
    };
    zKotwicy();
    window.addEventListener('hashchange', zKotwicy);
    return () => window.removeEventListener('hashchange', zKotwicy);
  }, []);

  const trzymaj = (e) => {
    const glowka = e.target.closest('summary');
    if (!glowka || glowka.parentElement.open) return;
    const naglowek = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const cel = Math.max(glowka.getBoundingClientRect().top, naglowek);
    let koniec = performance.now() + 420;
    // Własny ruch użytkownika przerywa korektę.
    const stop = () => { koniec = 0; };
    window.addEventListener('wheel', stop, { once: true, passive: true });
    window.addEventListener('touchstart', stop, { once: true, passive: true });
    const krok = () => {
      if (performance.now() > koniec) return;
      const d = glowka.getBoundingClientRect().top - cel;
      if (Math.abs(d) >= 1) window.scrollBy({ top: d, behavior: 'instant' });
      requestAnimationFrame(krok);
    };
    requestAnimationFrame(krok);
  };

  return <div className="nn-lista" ref={ref} onClick={trzymaj}>{children}</div>;
}
