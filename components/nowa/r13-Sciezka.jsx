'use client';

import { useEffect, useState } from 'react';
import Ikona from './Ikony';
import useWejscie from './r13-useWejscie';
import './r13-sciezka.css';

// Droga klienta: długo szuka, zanim się odezwie. Kula staje na kolejnych etapach, a pod nią wysuwa się tekst przygotowany
// na ten etap; na końcu dzwoni telefon. Etap wybiera mysz, palec albo klawiatura.
const T = {
  pl: { grupa: 'Etap drogi klienta', etapy: ['Pyta', 'Porównuje', 'Wybiera', 'Dzwoni'] },
  en: { grupa: 'Stage of the buyer journey', etapy: ['Asks', 'Compares', 'Chooses', 'Calls'] },
  de: { grupa: 'Phase des Kundenwegs', etapy: ['Fragt', 'Vergleicht', 'Wählt', 'Ruft an'] },
};
const ZNAKI = ['lupa', 'makieta', 'ptaszek', 'sluchawka'];

export default function Sciezka({ lang = 'pl', ton = '' }) {
  const t = T[lang] ?? T.en;
  const [etap, setEtap] = useState(3);
  const ref = useWejscie(0.5);
  // Wejście: kula rusza z pierwszego etapu i przechodzi całą drogę raz.
  useEffect(() => {
    const el = ref.current;
    if (!el?.dataset.faza) return undefined;
    setEtap(0);
    const zegary = [];
    const o = new IntersectionObserver(([w]) => {
      if (!w.isIntersecting) return;
      [1, 2, 3].forEach((n) => zegary.push(setTimeout(() => setEtap(n), n * 420)));
      o.disconnect();
    }, { threshold: 0.5 });
    o.observe(el);
    return () => { o.disconnect(); zegary.forEach(clearTimeout); };
  }, [ref]);
  return (
    <div className={`dk ${ton && `dk--${ton}`}`} ref={ref} style={{ '--e': etap }} data-koniec={etap === 3 ? '' : undefined} role="group" aria-label={t.grupa} data-bez-wejscia="">
      <div className="dk-pole" aria-hidden="true">
        {ZNAKI.map((z, i) => <span key={z} className="dk-slup" data-jest={i <= etap ? '' : undefined} data-tu={i === etap ? '' : undefined} style={{ '--i': i }}><Ikona nazwa={z} /></span>)}
        <span className="dk-kula" />
      </div>
      <div className="dk-etapy">
        {t.etapy.map((e, i) => <button key={e} type="button" aria-pressed={etap === i} onClick={() => setEtap(i)} onPointerEnter={(z) => { if (z.pointerType === 'mouse') setEtap(i); }}>{e}</button>)}
      </div>
    </div>
  );
}
