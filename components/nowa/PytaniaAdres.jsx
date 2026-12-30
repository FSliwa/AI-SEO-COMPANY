'use client';

import { useEffect, useRef } from 'react';
import { zachowaniePrzewijania } from '@/lib/ruch';

// Dwie rzeczy, których <details> samo nie robi: otwiera pytanie z adresu (#id albo #id-odp)
// i nie pozwala klikniętemu pytaniu uciec nad ekran, gdy zamyka się dłuższe nad nim.
export default function PytaniaAdres() {
  const znacznik = useRef(null);
  useEffect(() => {
    const sekcja = znacznik.current?.closest('section');
    if (!sekcja) return undefined;
    let zegar;
    const przewin = (el) => el.scrollIntoView({ behavior: zachowaniePrzewijania(), block: 'start' });
    const zAdresu = () => {
      let cel = window.location.hash.slice(1);
      try { cel = decodeURIComponent(cel); } catch (e) { /* zostaje surowy */ }
      const el = cel ? document.getElementById(cel) : null;
      const pytanie = el && sekcja.contains(el) ? el.closest('details') : null;
      if (!pytanie) return;
      pytanie.open = true;
      clearTimeout(zegar);
      // Po animacji: zamknięcie innego pytania przesuwa układ.
      zegar = setTimeout(() => przewin(pytanie.querySelector('summary')), 320);
    };
    const poKliknieciu = (e) => {
      const naglowek = e.target.closest('summary');
      if (!naglowek) return;
      clearTimeout(zegar);
      zegar = setTimeout(() => { if (naglowek.getBoundingClientRect().top < 0) przewin(naglowek); }, 320);
    };
    zAdresu();
    window.addEventListener('hashchange', zAdresu);
    sekcja.addEventListener('click', poKliknieciu);
    return () => {
      clearTimeout(zegar);
      window.removeEventListener('hashchange', zAdresu);
      sekcja.removeEventListener('click', poKliknieciu);
    };
  }, []);
  return <span ref={znacznik} hidden />;
}
