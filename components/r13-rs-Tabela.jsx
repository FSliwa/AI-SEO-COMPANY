'use client';

import { useEffect } from 'react';
import useWejscie from './nowa/r13-useWejscie';
import '@/app/r13/uslugi.css';

// Nakładka na zwykłą tabelę HTML: wiersz pod kursorem, palcem albo fokusem dostaje data-wyb, strzałki chodzą
// po wierszach. Bez JS tabela jest taka sama, tylko bez wyróżnienia. Tryb „tygodnie” liczy też wysokość
// słupka z liczby kliknięć, która stoi w tej samej komórce.
export default function Tabela({ tryb, start = 0, children }) {
  const ref = useWejscie(0.08);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const wiersze = [...el.querySelectorAll('tbody tr')];
    const wybierz = (tr) => wiersze.forEach((w) => w.toggleAttribute('data-wyb', w === tr));
    const liczby = wiersze.map((w) => parseInt((w.cells[1]?.textContent || '').replace(/^\D+/, ''), 10) || 0);
    const maks = Math.max(1, ...liczby);
    const zdjecia = wiersze.map((tr, i) => {
      tr.tabIndex = 0;
      tr.style.setProperty('--i', i);
      if (tryb === 'tygodnie') tr.style.setProperty('--h', String(liczby[i] / maks));
      const na = () => wybierz(tr);
      const klawisz = (e) => {
        const krok = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!krok) return;
        e.preventDefault();
        wiersze[(i + krok + wiersze.length) % wiersze.length].focus();
      };
      tr.addEventListener('pointerenter', na);
      tr.addEventListener('focus', na);
      tr.addEventListener('click', na);
      tr.addEventListener('keydown', klawisz);
      return () => {
        tr.removeEventListener('pointerenter', na);
        tr.removeEventListener('focus', na);
        tr.removeEventListener('click', na);
        tr.removeEventListener('keydown', klawisz);
      };
    });
    wybierz(wiersze[start] || wiersze[0]);
    el.dataset.gotowe = '';
    return () => zdjecia.forEach((f) => f());
  }, [ref, tryb, start]);
  return <div className={`rs-tab rs-tab--${tryb}`} ref={ref} data-bez-wejscia="">{children}</div>;
}
