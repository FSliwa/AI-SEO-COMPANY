'use client';

import { useState } from 'react';
import Figura from './Figura';
import useWejscie from './nowa/r13-useWejscie';
import { OD_ZERA, OD_ZERA_KONIEC } from '@/lib/nowa/odZera';
import '@/app/r13/tresc.css';

// Cztery zasady i jedna scena. Te same 20 elementów jest kolejno: trzema najnowszymi wpisami,
// wykresem tydzień po tygodniu, pięcioma kategoriami z liczbą wpisów i kropkami na krzywej.
const N = 20;
const KLIENT = OD_ZERA.find((k) => k.id === 'madamethai');
const TYG = Array.from({ length: N }, (_, i) => {
  const cofka = 7 * (N - 1 - i);
  const d = new Date(`${OD_ZERA_KONIEC}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - cofka);
  return { v: KLIENT.suma28[KLIENT.suma28.length - 1 - cofka], d };
});
const SZCZYT = Math.max(...TYG.map((t) => t.v));

const n = (x) => `${+x.toFixed(2)}%`;
const ksztalt = (l, t, w, h, r = 1.2) => `inset(${n(t)} ${n(100 - l - w)} ${n(100 - t - h)} ${n(l)} round ${r}cqi)`;
const punkt = (i) => ({ x: 7 + (i * 86) / (N - 1), y: 91 - (TYG[i].v / SZCZYT) * 52 });

function element(i, stan, kategorie) {
  if (stan === 0) {
    if (i < 3) return ksztalt(5, 5 + i * 31, 90, 28, 3.4);
    return ksztalt(50, 19 + (i % 3) * 31, 0, 0, 0);
  }
  if (stan === 1) {
    const h = (TYG[i].v / SZCZYT) * 56;
    return ksztalt(6 + i * 4.45, 93 - h, 3.4, h, 1.1);
  }
  if (stan === 2) {
    const max = Math.max(...kategorie.map((k) => k.liczba));
    const k = Math.min(i, kategorie.length - 1);
    const w = (kategorie[k].liczba / max) * 76;
    if (i < kategorie.length) return ksztalt(6, 12 + k * 18.4, w, 8.6, 2);
    return ksztalt(6 + w, 16.3 + k * 18.4, 0, 0, 0);
  }
  const p = punkt(i);
  const d = i === N - 1 ? 6.4 : 2;
  return ksztalt(p.x - d / 2, p.y - d / 2, d, d, 5);
}

export default function Misja({ karty, wpisy, kategorie, en }) {
  const [stan, setStan] = useState(0);
  const [tydz, setTydz] = useState(N - 1);
  const ref = useWejscie(0.3);
  const jez = en ? 'en-GB' : 'pl-PL';
  const t = TYG[tydz];

  const czytnik = (
    <input
      className="rt-czytnik" type="range" min="0" max={N - 1} value={tydz} tabIndex={stan === 1 || stan === 3 ? 0 : -1}
      aria-label={en ? 'Week' : 'Tydzień'} aria-valuetext={`${t.d.toLocaleDateString(jez, { day: 'numeric', month: 'long', timeZone: 'UTC' })}: ${t.v}`}
      disabled={!(stan === 1 || stan === 3)} onChange={(e) => setTydz(+e.target.value)}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        setTydz(Math.max(0, Math.min(N - 1, Math.round(((e.clientX - r.left) / r.width) * (N - 1)))));
      }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') setTydz(N - 1); }}
    />
  );

  return (
    <div className="rt-misja" data-bez-wejscia="">
      <div className="rt-zasady">
        {karty.map((k, i) => (
          <details key={k.id} name="misja" className="rt-zasada" open={i === 0 || undefined} onToggle={(e) => { if (e.currentTarget.open) { setStan(i); setTydz(N - 1); } }}>
            <summary>
              <span className="rt-etykieta">{en ? k.tagEn : k.tagPl}</span>
              <h3>{en ? k.titleEn : k.titlePl}</h3>
            </summary>
            <div className="rt-zasada-tekst"><p>{en ? k.textEn : k.textPl}</p></div>
          </details>
        ))}
      </div>

      <div className="rt-scena" data-stan={stan} ref={ref}>
        <div className="rt-obraz" aria-hidden="true">
          {Array.from({ length: N }, (_, i) => (
            <span
              key={i} className="rt-el" style={{ clipPath: element(i, stan, kategorie), '--i': i }}
              data-ostatni={i === N - 1 ? '' : undefined} data-teraz={(stan === 1 || stan === 3) && i === tydz ? '' : undefined}
            />
          ))}

          <div className="rt-warstwa rt-w0">
            {wpisy.map((w, i) => (
              <div className="rt-karta" key={w.slug} style={{ top: `${5 + i * 31}%`, '--i': i }}>
                <span className="rt-karta-rys" data-motyw={w.motyw}><Figura nazwa={w.figura} /></span>
                <span className="rt-karta-opis"><b>{w.tytul}</b><small>{w.data}</small></span>
              </div>
            ))}
          </div>

          <div className="rt-warstwa rt-w2">
            {kategorie.map((k, i) => (
              <div className="rt-kat" key={k.id} style={{ top: `${5.4 + i * 18.4}%`, '--i': i, '--w': `${(k.liczba / Math.max(...kategorie.map((x) => x.liczba))) * 76}%` }}>
                <span>{k.etykieta}</span>
                <b>{k.liczba}</b>
              </div>
            ))}
          </div>

          <div className="rt-warstwa rt-w13">
            <p className="rt-odczyt">
              <b>{t.v}</b>
              <span>{en ? 'clicks from Google in the 28 days to ' : 'kliknięć z Google w 28 dni do '}{t.d.toLocaleDateString(jez, { day: 'numeric', month: 'long', timeZone: 'UTC' })}</span>
              <small>{KLIENT.nazwa}, Google Search Console</small>
            </p>
          </div>

          <div className="rt-warstwa rt-w3">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points={TYG.map((_, i) => `${punkt(i).x.toFixed(2)},${punkt(i).y.toFixed(2)}`).join(' ')} /></svg>
            <span className="rt-dzwoni">
              {en ? 'A new client is calling' : 'Dzwoni nowy klient'}
              <small>{en ? 'example' : 'przykład'}</small>
            </span>
          </div>
        </div>
        {czytnik}
      </div>
    </div>
  );
}
