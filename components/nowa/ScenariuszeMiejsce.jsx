'use client';

import { useEffect, useRef } from 'react';

// <details name> zamyka wiersz nad klikniętym i na telefonie kliknięty uciekał poza ekran.
// Przez czas zwijania trzymamy go tam, gdzie był w chwili dotknięcia.
export default function ScenariuszeMiejsce() {
  const ref = useRef(null);
  useEffect(() => {
    const lista = ref.current?.parentElement;
    if (!lista) return undefined;
    let klatka = 0;
    const pusc = () => cancelAnimationFrame(klatka);
    const klik = (e) => {
      const glowa = e.target.closest('summary');
      if (!glowa || glowa.parentElement.open) return;
      pusc();
      const gdzie = glowa.getBoundingClientRect().top;
      let start = 0;
      const trzymaj = (czas) => {
        start ||= czas;
        const o = glowa.getBoundingClientRect().top - gdzie;
        if (Math.abs(o) >= 1) window.scrollBy({ top: o, behavior: 'instant' });
        if (czas - start < 420) klatka = requestAnimationFrame(trzymaj);
      };
      klatka = requestAnimationFrame(trzymaj);
    };
    // Ruch palcem lub kółkiem od razu oddaje przewijanie.
    lista.addEventListener('click', klik);
    window.addEventListener('wheel', pusc, { passive: true });
    window.addEventListener('touchstart', pusc, { passive: true });
    return () => {
      pusc();
      lista.removeEventListener('click', klik);
      window.removeEventListener('wheel', pusc);
      window.removeEventListener('touchstart', pusc);
    };
  }, []);
  return <span ref={ref} hidden />;
}
