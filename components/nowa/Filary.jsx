'use client';

// Cztery filary jako słupki wykresu. Jeden jest rozsunięty i pokazuje, co robi: karty leżą na sobie, a wybór przesuwa
// następne w prawo, więc nic nie skacze. Mysz, palec i klawiatura. Telefon: pasy na całą szerokość, każdy ze swoim rysunkiem.
// Teksty: lib/nowa/uslugaPozycjonowanie.js.
import { useState } from 'react';
import './filary.css';
import { FILARY } from '@/lib/nowa/uslugaPozycjonowanie';
import useWejscie from './r13-useWejscie';
import Ikona from './Ikony';
import Tytul from './Tytul';

const BARWY = ['brzoskwinia', 'pomarancz', 'czarne', 'bialy'];
// Zakres liczb nie łamie się na łączniku.
const razem = (t) => t.split(/(\d+-\d+)/).map((cz, i) => (i % 2 ? <span key={i} className="uf-razem">{cz}</span> : cz));

const FRAZY = { pl: ['schody na wymiar cena', 'schody na wymiar Warszawa', 'jak myć schody'], en: ['custom stairs price', 'custom stairs near me', 'how to clean stairs'] };

// Zapytania: dwa z zamiarem zakupu wysuwają się do przodu, poradnikowe zostaje z tyłu.
const Zapytania = ({ lang }) => (
  <div className="uf-frazy">{FRAZY[lang].map((f, i) => <span key={f} style={{ '--i': i }}><Ikona nazwa="lupa" />{f}</span>)}</div>
);
// Podium: firma (słuchawka) wchodzi na pierwszy stopień.
const Podium = () => (
  <div className="uf-podium"><span style={{ '--i': 1 }}>2</span><span style={{ '--i': 2 }}>1<i><Ikona nazwa="sluchawka" /></i></span><span style={{ '--i': 0 }}>3</span></div>
);
const WEZLY = [[80, 50], [300, 28], [520, 50], [80, 190], [300, 212], [520, 190]];
const Klaster = () => (
  <svg viewBox="0 0 600 240" className="uf-klaster">
    {WEZLY.map(([x, y]) => <path key={`${x}${y}`} d={`M300 120 ${x} ${y}`} />)}
    {WEZLY.map(([x, y], i) => <circle key={`${x}-${y}`} cx={x} cy={y} r="26" style={{ '--i': i, '--dx': `${300 - x}px`, '--dy': `${120 - y}px` }} />)}
    <circle className="uf-srodek" cx="300" cy="120" r="54" />
  </svg>
);
const Linki = () => (
  <svg viewBox="0 0 600 240" className="uf-linki">
    {[40, 120, 200].map((y, i) => (
      <g key={y} style={{ '--i': i }}><path d={`M70 ${y}C250 ${y} 300 120 460 120`} /><rect x="0" y={y - 30} width="140" height="60" rx="18" /></g>
    ))}
    <circle cx="488" cy="120" r="78" />
    <path className="uf-ptaszek" d="m454 122 24 24 46-50" />
  </svg>
);
const RYSUNKI = [Zapytania, Podium, Klaster, Linki];

export default function Filary({ lang }) {
  const t = FILARY[lang] ?? FILARY.en;
  const [czynny, setCzynny] = useState(0);
  const ref = useWejscie(0.35);
  return (
    <section className="uf pole-biale">
      <div className="szer uf-gora">
        <Tytul nad={t.nad} wstep={t.wstep}>{t.tytul}</Tytul>
      </div>
      <ul className="uf-slupki" ref={ref} data-bez-wejscia="">
        {t.pola.map((p, i) => {
          const Rysunek = RYSUNKI[i];
          const wybierz = () => setCzynny(i);
          return (
            <li
              key={p.nazwa} className={`uf-slupek pole-${BARWY[i]}`} style={{ '--nr': i }} data-czynny={i === czynny ? '' : undefined} data-za={i > czynny ? '' : undefined}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') wybierz(); }} onClick={wybierz}
            >
              <div className="uf-szczyt">
                <p className="uf-nazwa"><button type="button" aria-pressed={i === czynny} onFocus={wybierz}>{p.nazwa}</button></p>
                <p className="uf-etykieta">{p.etykieta}</p>
              </div>
              <div className="uf-spod">
                <div className="uf-obraz" aria-hidden="true"><Rysunek lang={lang === 'pl' ? 'pl' : 'en'} /></div>
                <h3>{p.h3}</h3>
                <p className="uf-opis">{razem(p.opis)}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
