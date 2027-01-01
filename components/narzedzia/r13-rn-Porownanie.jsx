'use client';

import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import useWejscie from '@/components/nowa/r13-useWejscie';
import KadrPrzegladu from '@/components/panel/KadrPrzegladu';
import '@/app/r13/narzedzia.css';

// „Czego nie pokaże raport PDF”: kolumna panelu to jeden czarny przedmiot, a w nim okno z wycinkiem panelu,
// które jedzie do wskazanego wiersza i pokazuje, o jaką funkcję chodzi. Na telefonie okno staje pod wierszem.
// Zrzut dla kolejnych wierszy tabeli (dane przykładowe, te same co w sekcji „Co jest w panelu klienta”).
const EKRANY = ['przeglad', 'pozycje', 'dzialania', 'akceptacje', 'ai', 'mapy', 'linki', 'dzialania', 'wiadomosci', 'dane', 'przeglad'];
const START = 4; // widoczność w AI: tu obie pozostałe kolumny mają „nie”

export default function Porownanie({ lang, children }) {
  const [akt, setAkt] = useState(START);
  const [miejsce, setMiejsce] = useState(null);
  const ref = useWejscie(0.15);

  const licz = useCallback(() => {
    const el = ref.current;
    const wiersze = el?.querySelectorAll('tbody tr');
    const tr = wiersze?.[akt];
    if (!tr) return;
    const baza = el.getBoundingClientRect();
    const r = tr.getBoundingClientRect();
    if (window.matchMedia('(min-width: 62.5em)').matches) {
      const komorka = tr.lastElementChild.getBoundingClientRect();
      const w = komorka.width - (window.innerWidth < 1280 ? 124 : 132);
      const h = (w * 2) / 3 + 40;
      const gora = wiersze[0].getBoundingClientRect().top - baza.top + 8;
      const dol = wiersze[wiersze.length - 1].getBoundingClientRect().bottom - baza.top - 8;
      const y = Math.min(Math.max(r.top - baza.top + r.height / 2 - h / 2, gora), dol - h);
      setMiejsce({ '--x': `${komorka.left - baza.left + (window.innerWidth < 1280 ? 108 : 116)}px`, '--y': `${y}px`, '--w': `${w}px` });
    } else {
      setMiejsce({ '--x': '0px', '--y': `${r.bottom - baza.top}px`, '--w': `${baza.width}px`, '--zapas': `${(baza.width - 24) * (2 / 3) + 56}px` });
    }
  }, [akt, ref]);

  useLayoutEffect(() => { licz(); }, [licz]);
  useEffect(() => {
    if (!('ResizeObserver' in window) || !ref.current) return undefined;
    const o = new ResizeObserver(licz);
    o.observe(ref.current.querySelector('table'));
    return () => o.disconnect();
  }, [licz, ref]);
  useEffect(() => {
    ref.current?.querySelectorAll('tbody tr').forEach((tr, i) => {
      if (i === akt) tr.setAttribute('data-on', ''); else tr.removeAttribute('data-on');
    });
    licz();
  }, [akt, ref, licz]);

  const wiersz = (e) => {
    const tr = e.target.closest?.('tbody tr');
    return tr ? [...tr.parentNode.children].indexOf(tr) : -1;
  };
  const wskaz = (e) => { const i = wiersz(e); if (i >= 0) setAkt(i); };
  const klawisz = (e) => {
    const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    const i = wiersz(e);
    if (!d || i < 0) return;
    e.preventDefault();
    const w = ref.current.querySelectorAll('tbody tr');
    w[(i + d + w.length) % w.length].focus();
  };
  const jezyk = lang === 'en' ? 'en/' : '';

  return (
    <div
      className="rn-p" ref={ref} data-bez-wejscia="" style={miejsce ?? undefined} data-gotowe={miejsce ? '' : undefined}
      onPointerOver={(e) => { if (e.pointerType === 'mouse') wskaz(e); }} onClick={wskaz} onFocus={wskaz} onKeyDown={klawisz}
    >
      {children}
      <div className="rn-p-okno" aria-hidden="true">
        {EKRANY.map((n, i) => (i === EKRANY.indexOf(n) ? (
          <div key={n} className="rn-p-ekran" data-on={EKRANY[akt] === n ? '' : undefined}>
            <KadrPrzegladu img={`/images/panel/${jezyk}${n}.webp`} alt="" />
          </div>
        ) : null))}
        <p>{lang === 'en' ? 'example' : 'przykład'}</p>
      </div>
    </div>
  );
}
