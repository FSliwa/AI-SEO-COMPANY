'use client';

import { useEffect, useState } from 'react';
import useWejscie from './r13-useWejscie';
import './r13-pozycje.css';

// Dwie prace, które podnoszą pozycję: każda włączona przesuwa wiersz firmy w górę listy wyników. To przykład, nie obietnica
// miejsca, dlatego firma jest wymyślona, wiersze nie mają numerów, a pod listą stoi podpis.
const T = {
  pl: { grupa: 'Co podnosi pozycję', prace: ['Analiza techniczna', 'Ciągłe strategie'], ty: 'Twoja firma', przyklad: 'Przykład. Kliknij, żeby włączyć albo wyłączyć.' },
  en: { grupa: 'What lifts rankings', prace: ['Technical analysis', 'Ongoing strategies'], ty: 'Your company', przyklad: 'Example. Click to switch on or off.' },
  de: { grupa: 'Was Positionen hebt', prace: ['Technische Analyse', 'Fortlaufende Maßnahmen'], ty: 'Ihr Unternehmen', przyklad: 'Beispiel. Zum Ein- und Ausschalten klicken.' },
};

export default function Pozycje({ lang = 'pl', ton = '' }) {
  const t = T[lang] ?? T.en;
  const [wl, setWl] = useState([true, true]);
  const ref = useWejscie(0.5);
  useEffect(() => {
    const el = ref.current;
    if (!el?.dataset.faza) return undefined;
    setWl([false, false]);
    const zegary = [];
    const o = new IntersectionObserver(([w]) => {
      if (!w.isIntersecting) return;
      zegary.push(setTimeout(() => setWl([true, false]), 350), setTimeout(() => setWl([true, true]), 950));
      o.disconnect();
    }, { threshold: 0.5 });
    o.observe(el);
    return () => { o.disconnect(); zegary.forEach(clearTimeout); };
  }, [ref]);
  const ile = wl.filter(Boolean).length;
  return (
    <div className={`poz ${ton && `poz--${ton}`}`} ref={ref} style={{ '--g': ile }} data-bez-wejscia="">
      <div className="poz-prace" role="group" aria-label={t.grupa}>
        {t.prace.map((p, i) => <button key={p} type="button" aria-pressed={wl[i]} onClick={() => setWl(wl.map((v, j) => (j === i ? !v : v)))}><i aria-hidden="true" />{p}</button>)}
      </div>
      <div className="poz-lista" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => <span key={i} className="poz-inny" style={{ '--i': i }} data-nizej={i >= 4 - ile * 2 ? '' : undefined} />)}
        <span className="poz-ty"><b>{t.ty}</b></span>
      </div>
      <p className="poz-podpis">{t.przyklad}</p>
    </div>
  );
}
