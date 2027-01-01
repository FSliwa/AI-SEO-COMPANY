'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Ikona from './Ikony';
import Reszta from './Reszta';
import './r13-filary.css';

const spokojnie = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Jedna scena, trzy obrazy. Kształty elementów są w r13-filary.css; tu tylko warstwy, które mają treść.
function Scena({ stan, refek, podpis }) {
  return (
    <div className="fs" data-scena={stan} ref={refek} aria-hidden="true" data-bez-wejscia="">
      {Array.from({ length: 25 }, (_, i) => <span className="fs-el" key={i} />)}
      <span className="fs-znak"><Ikona nazwa="sluchawka" /></span>
      <span className="fs-strona"><Image src="/projects/mosaic/fix-a-v2.webp" width={1200} height={520} sizes="(min-width: 1921px) 840px, (min-width: 1000px) 560px, 90vw" alt="" /></span>
      <span className="fs-telefon"><Image unoptimized src="/nowa/tel-babushkina.webp" width={760} height={1694} alt="" /></span>
      <span className="fs-liczba"><b>0<Ikona nazwa="strzalka" />532</b><span>{podpis}</span></span>
    </div>
  );
}

// Telefon: każdy filar ma własną scenę, która układa się z poprzedniego obrazu, gdy wjedzie w okno.
function ScenaTelefonu({ nr, podpis }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || spokojnie() || el.getBoundingClientRect().top < window.innerHeight) return undefined;
    el.dataset.scena = nr ? nr - 1 : 'x';
    const o = new IntersectionObserver(([w]) => { if (w.isIntersecting) { el.dataset.scena = nr; o.disconnect(); } }, { threshold: 0.55 });
    o.observe(el);
    return () => o.disconnect();
  }, [nr]);
  return <Scena stan={nr} refek={ref} podpis={podpis} />;
}

export default function Filary({ filary, podpis, lang }) {
  const [czynny, setCzynny] = useState(0);
  const [stan, setStan] = useState(0);
  const lista = useRef(null);
  const scena = useRef(null);

  // Komputer: czynny jest filar, który stoi najbliżej środka okna. Mysz, fokus i klik wybierają od razu.
  useEffect(() => {
    const el = lista.current;
    const poz = [...el.querySelectorAll('.ff-poz')];
    const o = new IntersectionObserver((w) => w.forEach((x) => {
      // Wybór z klawiatury ma pierwszeństwo przed przewijaniem, które wywołał sam fokus.
      if (x.isIntersecting && !el.querySelector(':focus-visible')) setCzynny(poz.indexOf(x.target));
    }), { rootMargin: '-48% 0px -48% 0px' });
    poz.forEach((p) => o.observe(p));
    return () => o.disconnect();
  }, []);

  // Pierwsze wejście: scena rozrasta się ze środka.
  useEffect(() => {
    const el = scena.current;
    if (!el || spokojnie() || el.getBoundingClientRect().top < window.innerHeight) return undefined;
    setStan('x');
    const o = new IntersectionObserver(([w]) => { if (w.isIntersecting) { setStan(0); o.disconnect(); } }, { threshold: 0.4 });
    o.observe(el);
    return () => o.disconnect();
  }, []);

  useEffect(() => {
    const el = lista.current;
    const ustaw = () => {
      const p = el.querySelectorAll('.ff-poz')[czynny];
      el.style.setProperty('--y', `${p.offsetTop + 18}px`);
      el.style.setProperty('--h', `${p.offsetHeight - 36}px`);
    };
    ustaw();
    const o = new ResizeObserver(ustaw);
    o.observe(el);
    return () => o.disconnect();
  }, [czynny]);

  return (
    <div className="ff-uklad">
      <div className="ff" ref={lista}>
        <span className="ff-znacznik" aria-hidden="true" />
        {filary.map((f, i) => (
          <div className="ff-poz" key={f.nazwa} data-czynny={i === czynny ? '' : undefined} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setCzynny(i); }}>
            <p className="nu-nazwa"><button type="button" aria-pressed={i === czynny} onClick={() => setCzynny(i)} onFocus={() => { setCzynny(i); setStan(0); }}>{f.nazwa}</button></p>
            <div className="nu-filar-tekst">
              <p className="nu-haslo">{f.haslo}</p>
              <Reszta tekst={`${f.pierwsze} ${f.reszta}`} lang={lang} zawsze />
            </div>
            <ScenaTelefonu nr={i} podpis={podpis} />
          </div>
        ))}
      </div>
      <div className="ff-scena"><Scena stan={stan === 'x' ? 'x' : czynny} refek={scena} podpis={podpis} /></div>
    </div>
  );
}
