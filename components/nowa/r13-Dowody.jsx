'use client';

// Trzy rysunki sekcji „Dlaczego my”: miesiąc (raport raz, panel codziennie), kalendarz startu nowej domeny i progi Google.
// Każdy przed wejściem w okno czeka, potem układa się raz; reaguje na mysz, palec i klawiaturę.
import { useEffect, useState } from 'react';
import useWejscie from './r13-useWejscie';

// 30 dni. „Raport miesięczny” zapala jeden, „Panel klienta” wszystkie. Zaczyna od raportu i sam przechodzi na panel.
export function Miesiac({ t }) {
  const [panel, setPanel] = useState(true);
  const ref = useWejscie(0.5);
  useEffect(() => {
    const el = ref.current;
    if (!el?.dataset.faza) return undefined;
    setPanel(false);
    let zegar;
    const o = new IntersectionObserver(([w]) => {
      if (!w.isIntersecting) return;
      zegar = setTimeout(() => setPanel(true), 700);
      o.disconnect();
    }, { threshold: 0.5 });
    o.observe(el);
    return () => { o.disconnect(); clearTimeout(zegar); };
  }, [ref]);
  return (
    <div className="dm-miesiac" ref={ref} data-panel={panel ? '' : undefined} data-bez-wejscia="">
      <div className="dm-tryb" role="group" aria-label={t.miesiac}>
        <span className="dm-tryb-znacznik" aria-hidden="true" />
        <button type="button" aria-pressed={!panel} onClick={() => setPanel(false)}>{t.raport}</button>
        <button type="button" aria-pressed={panel} onClick={() => setPanel(true)}>{t.panel}</button>
      </div>
      <div className="dm-dni" aria-hidden="true">
        {Array.from({ length: 30 }, (_, i) => <span key={i} style={{ '--n': (i % 10) + Math.floor(i / 10) * 2 }}><b>{i + 1}</b></span>)}
      </div>
    </div>
  );
}

// 18 dni: sierpień 2026 (1.08 to sobota), start 5.08, koniec pomiaru 22.08, jak w opisie obok.
export function Kalendarz({ t, liczba, lang }) {
  const [dzien, setDzien] = useState(null);
  const ref = useWejscie(0.5);
  const ile = dzien ?? 18;
  const naglowek = lang === 'pl' ? `${ile}. ${t.dzien}` : `${t.dzien} ${ile}`;
  return (
    <>
      <p className="dm-liczba dm-zmienna" data-inna={dzien === null ? undefined : ''}><span>{liczba}</span><span aria-hidden="true">{naglowek}</span></p>
      <div className="dm-kalendarz" ref={ref} data-bez-wejscia="" onPointerLeave={(e) => { if (e.pointerType === 'mouse') setDzien(null); }}>
        <div aria-hidden="true">
          {Array.from({ length: 31 }, (_, i) => {
            const nr = i + 1 - 4;
            const w = nr >= 1 && nr <= 18;
            return (
              <span
                key={i} style={{ ...(i === 0 && { gridColumnStart: 6 }), '--n': nr }} data-w={w ? '' : undefined} data-dalej={w && nr > ile ? '' : undefined}
                onPointerMove={w ? (e) => { if (e.pointerType === 'mouse') setDzien(nr); } : undefined}
              ><b>{i + 1}</b></span>
            );
          })}
        </div>
        <input
          type="range" min="1" max="18" value={ile} onChange={(e) => setDzien(Number(e.target.value))} onBlur={() => setDzien(null)}
          aria-label={liczba} aria-valuetext={`${naglowek}, ${ile + 4}.08.2026`}
        />
      </div>
    </>
  );
}

// Progi Google dla dobrego wyniku. Długość pola = próg wobec granicy słabego wyniku (4 s, 500 ms, 0,25: web.dev).
const PROGI = [['LCP', '2,5 s', 0.625], ['INP', '200 ms', 0.4], ['CLS', '0,1', 0.4]];
export function Progi({ t, lang }) {
  const [wybor, setWybor] = useState(0);
  const ref = useWejscie(0.5);
  const l = (x) => (lang === 'en' ? x.replace(',', '.') : x);
  return (
    <>
      <p className="dm-liczba dm-zmienna" data-inna={wybor ? '' : undefined}>
        <span><span className="dm-przed">LCP ≤ </span>{l('2,5 s')}</span>
        <span aria-hidden="true"><span className="dm-przed">{PROGI[wybor][0]} ≤ </span>{l(PROGI[wybor][1])}</span>
      </p>
      <div className="dm-progi" ref={ref} role="group" aria-label={t.progi} data-bez-wejscia="">
        {PROGI.map(([id, prog, czesc], i) => (
          <button key={id} type="button" aria-pressed={wybor === i} onClick={() => setWybor(i)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setWybor(i); }} style={{ '--czesc': czesc, '--n': i }}>
            <b>{id}</b><span className="dm-tor"><i /><span>≤ {l(prog)}</span></span>
          </button>
        ))}
      </div>
    </>
  );
}
