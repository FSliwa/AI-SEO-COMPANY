'use client';

// Podpis nowej strony: krzywa z baneru, ale z prawdziwych danych. Kształt to kliknięcia klienta z Google
// dzień po dniu od pierwszego dnia danych (lib/nowa/odZera.js). Kropkę można przesuwać myszą, palcem i strzałkami;
// na końcu krzywej dzwoni „nowy klient”. Wybór klienta przekształca krzywą.
import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { OD_ZERA, OD_ZERA_KONIEC } from '@/lib/nowa/odZera';
import { HERO_NOWE } from '@/lib/nowa/hero';
import { probkuj, sciezka, naKrzywej } from './krzywa';
import Ikona from './Ikony';

const DZIEN = 86400000;
const dzienOd = (start, i) => new Date(Date.parse(`${start}T12:00:00Z`) + i * DZIEN);
const ksztalt = (k) => { const o = k.suma28[k.suma28.length - 1]; return probkuj(k.suma28).map((v) => v / o); };

function odmiana(n, [a, b, c], lang) {
  if (n === 1) return a;
  if (lang !== 'pl') return c;
  const j = n % 10; const d = n % 100;
  return j >= 2 && j <= 4 && (d < 12 || d > 14) ? b : c;
}

export default function KrzywaHero({ lang }) {
  const t = HERO_NOWE[lang];
  const [nr, setNr] = useState(0);
  const klient = OD_ZERA[nr];
  const ostatni = klient.suma28.length - 1;
  const [dzien, setDzien] = useState(ostatni);
  const [zmiana, setZmiana] = useState(false); // ruch tylko po wyborze klienta, nigdy przy wczytaniu
  const [ruszane, setRuszane] = useState(false); // po pierwszym ruchu karta nie wjeżdża już od nowa z boku
  const cel = useMemo(() => ksztalt(klient), [klient]);
  const pole = useRef(null);
  const rysunek = useRef(cel);
  const naKoncu = dzien >= ostatni;
  const wartosc = klient.suma28[Math.min(dzien, ostatni)];
  const data = (d, zRokiem) => `${d.getUTCDate()}${lang === 'de' ? '.' : ''} ${t.miesiace[d.getUTCMonth()]}${zRokiem ? ` ${d.getUTCFullYear()}` : ''}`;
  const start = dzienOd(klient.start, 0);
  const koniec = new Date(`${OD_ZERA_KONIEC}T12:00:00Z`);

  // Zmiana klienta: krzywa przechodzi z jednego kształtu w drugi.
  useEffect(() => {
    const el = pole.current;
    const z = rysunek.current;
    if (!el || z === cel) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { rysunek.current = cel; el.setAttribute('d', sciezka(cel)); return undefined; }
    const t0 = performance.now();
    let id = 0;
    const krok = (teraz) => {
      const p = Math.min(1, (teraz - t0) / 640);
      const e = 1 - (1 - p) ** 3;
      const w = cel.map((v, i) => z[i] + (v - z[i]) * e);
      rysunek.current = p < 1 ? w : cel;
      el.setAttribute('d', sciezka(w));
      if (p < 1) id = requestAnimationFrame(krok);
    };
    id = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(id);
  }, [cel]);

  const wybierz = (i) => { setNr(i); setDzien(OD_ZERA[i].suma28.length - 1); setZmiana(true); setRuszane(true); };
  const zMyszy = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    setRuszane(true);
    setDzien(Math.round(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * ostatni));
  };
  const tx = dzien / ostatni;

  return (
    <div className="nh-pas" data-ruszane={ruszane ? '' : undefined} style={{ '--x': tx, '--y': naKrzywej(cel, tx) }}>
      <div className="nh-podstawa" aria-hidden="true" />
      {/* Krzywa i pole za nią odsłaniają się jednym ruchem od lewej, więc mają wspólną maskę. */}
      <div className="nh-fala" aria-hidden="true">
        <svg className="nh-krzywa" viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false">
          <path ref={pole} d={sciezka(cel)} suppressHydrationWarning />
        </svg>
        <div className="nh-szczyt" />
      </div>
      <div className="nh-wykres" onPointerMove={zMyszy} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setDzien(ostatni); }}>
        <span className="kropka nh-start" aria-hidden="true" />
        <span className="nh-punkt" aria-hidden="true">
          <span className="kropka" />
          {!ruszane && <span className="nh-podpowiedz">{t.podpowiedz}</span>}
          {!naKoncu && <span className="nh-dymek"><b>{wartosc}</b> {data(dzienOd(klient.start, dzien), false)}</span>}
        </span>
        <input
          type="range" min="0" max={ostatni} value={dzien} onChange={(e) => { setRuszane(true); setDzien(Number(e.target.value)); }}
          aria-label={`${t.suwak}, ${klient.nazwa}`}
          aria-valuetext={`${data(dzienOd(klient.start, dzien), true)}: ${wartosc} ${odmiana(wartosc, t.klik, lang)} ${t.wMiesiac}`}
        />
      </div>

      <p className={`polaczenie nh-polaczenie${naKoncu ? ' dzwoni' : ''}`} key={`${klient.id}-${naKoncu}`}>
        <span><span className="polaczenie-maly">{t.dzwoni}</span><span className="polaczenie-duzy">{t.ktos}</span></span>
        <span className="kolo"><Ikona nazwa="sluchawka" /></span>
      </p>

      {/* Wynik stoi na polu, do którego doszła krzywa: nazwa, od zera do dziś i wybór klienta. */}
      <div className="nh-wynik">
        <div>
          <p className={zmiana ? 'nh-klient nh-wjazd' : 'nh-klient'} key={klient.id}>{klient.nazwa}, {t.miesiace[start.getUTCMonth()]}-{t.miesiace[koniec.getUTCMonth()]} {koniec.getUTCFullYear()}</p>
          <p className="nh-liczba"><span>0</span> <Ikona nazwa="strzalka" /><span className="ukryte">-&gt;</span> <span key={`w-${klient.id}`} className={zmiana ? 'nh-wjazd' : undefined}>{wartosc}</span></p>
        </div>
        <ul className="nh-klienci" aria-label={t.klienci}>
          {OD_ZERA.map((k, i) => (
            <li key={k.id}>
              <button type="button" aria-pressed={i === nr} onClick={() => wybierz(i)}>
                <Image unoptimized src={k.logo} alt={k.nazwa} width={120} height={120} />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="nh-dane szer">
        <p className="pasek nh-pasek">{t.pasek}</p>
        <p className="przypis nh-zrodlo">{t.zrodlo(data(start, false), data(koniec, true))}</p>
      </div>
    </div>
  );
}
