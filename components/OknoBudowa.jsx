'use client';

// „Przed i po” na oknie przykładowej strony (runda 12, 30.12.2026). Stan spoczynkowy to kolorowy projekt z makietą
// po lewej; linię cięcia przesuwa czytelnik (mysz, palec, strzałki) albo wskazany krok. Przy pierwszym wejściu
// w okno linia przejeżdża raz. Rysunek jest ozdobą (aria-hidden), suwak to zwykły input range.
import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import './OknoBudowa.css';

// [rola, x, y, szerokość, wysokość] w procentach płótna.
const BLOKI = [
  ['logo', 4, 5, 15, 5],
  ['menu', 50, 6, 8, 3],
  ['menu', 61, 6, 8, 3],
  ['menu', 72, 6, 8, 3],
  ['akcja', 83, 3.5, 13, 8],
  ['tytul', 4, 19, 45, 8],
  ['tytul', 4, 29, 35, 8],
  ['wiersz', 4, 42, 40, 3],
  ['wiersz', 4, 48, 31, 3],
  ['akcja', 4, 56, 20, 9],
  ['obraz', 54, 17, 42, 48],
  ['kafel1', 4, 71, 44, 24],
  ['kafel2', 51, 71, 21.5, 24],
  ['kafel3', 74.5, 71, 21.5, 24],
];

const NAPISY = { pl: ['Makieta', 'Projekt', 'Makieta i projekt'], de: ['Wireframe', 'Design', 'Wireframe und Design'], en: ['Wireframe', 'Design', 'Wireframe and design'] };
const START = 35;

const Warstwa = ({ klasa }) => (
  <div className={`ob-warstwa ${klasa}`}>
    {BLOKI.map(([rola, x, y, w, h], i) => (
      <span key={i} className={`ob-blok ob-blok--${rola}`} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, '--i': i }} />
    ))}
  </div>
);

export default function OknoBudowa({ kroki, podpis, Tytul = 'h3', lang }) {
  const jezyk = useLocale();
  const [ciecie, setCiecie] = useState(START);
  const [krok, setKrok] = useState(-1);
  const [plynnie, setPlynnie] = useState(false);
  const okno = useRef(null);
  const dotkniete = useRef(false);
  const [przed, po, etykieta] = NAPISY[lang || jezyk] || NAPISY.en;

  useEffect(() => {
    const el = okno.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const zegary = [];
    const o = new IntersectionObserver(([w]) => {
      if (!w.isIntersecting || dotkniete.current) return;
      o.disconnect();
      // Cała makieta, potem cały projekt, na końcu spoczynek w 35%.
      setPlynnie(false);
      setCiecie(100);
      zegary.push(setTimeout(() => { setPlynnie(true); setCiecie(0); }, 350));
      zegary.push(setTimeout(() => setCiecie(START), 1500));
    }, { threshold: 0.4 });
    o.observe(el);
    return () => { zegary.forEach(clearTimeout); o.disconnect(); };
  }, []);

  const wskaz = (i) => {
    dotkniete.current = true;
    setPlynnie(true);
    setKrok(i);
    setCiecie(Math.round(82 - (i * 72) / Math.max(1, kroki.length - 1)));
  };

  return (
    <div className="ob" lang={lang}>
      <ol className="ob-kroki">
        {kroki.map((k, i) => (
          <li key={i} className="ob-krok" data-aktywny={krok === i ? '' : undefined} onClick={() => wskaz(i)} onFocus={() => wskaz(i)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') wskaz(i); }}>
            <Tytul className="ob-tytul">{k.tytul}</Tytul>
            <div className="ob-tresc">{k.tresc}</div>
          </li>
        ))}
      </ol>
      <figure className="ob-scena" data-bez-wejscia="">
        <div className="ob-lepka">
          <div className="ob-okno" ref={okno} data-plynnie={plynnie ? '' : undefined} style={{ '--c': ciecie }}>
            <div className="ob-pasek" aria-hidden="true"><i /><i /><i /><b /></div>
            <div className="ob-plotno">
              <div className="ob-rysunek" aria-hidden="true">
                <Warstwa klasa="ob-gotowe" />
                <Warstwa klasa="ob-makieta" />
                <span className="ob-metka ob-metka--przed">{przed}</span>
                <span className="ob-metka ob-metka--po">{po}</span>
                <div className="ob-linia"><span><b>‹ ›</b></span></div>
              </div>
              <input
                className="ob-suwak"
                type="range"
                min="0"
                max="100"
                value={ciecie}
                aria-label={etykieta}
                onChange={(e) => { dotkniete.current = true; setPlynnie(false); setKrok(-1); setCiecie(Number(e.target.value)); }}
              />
            </div>
          </div>
          <figcaption>{podpis}</figcaption>
        </div>
      </figure>
    </div>
  );
}
