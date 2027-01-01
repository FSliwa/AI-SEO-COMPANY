'use client';

// Wybór klienta i wykres na całą szerokość ekranu: 13 tygodni z Search Console. Kropkę przesuwa mysz,
// palec i klawiatura (input range jak w KrzywaHero). Zmiana klienta albo miary przekształca krzywą.
// Teksty wszystkich klientów są w HTML od razu (nieaktywne z hidden).
import { useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { useRealizacjeGsc } from '@/lib/useRealizacjeGsc';
import { hash } from '@/lib/anchors';
import { dokladnie } from '@/lib/formatGsc';
import { teksty, KLIENCI, ZRZUTY, dane, dzien, jednostka } from '@/lib/nowa/portfolio';
import { OD_ZERA, OD_ZERA_KONIEC } from '@/lib/nowa/odZera';
import { probkuj, sciezka, naKrzywej } from './krzywa';
import useZnacznik from './useZnacznik';
import Ikona from './Ikony';

const TYGODNI = 13;
const SZCZYT = 0.8; // najwyższy tydzień; wyżej zostaje miejsce na dymek przy kropce

/** Kliknięcia z 28 dni: ta sama liczba i data co w hero (lib/nowa/odZera.js). Bez danych klienta: null. */
function naMiesiac(seria, lang) {
  const suma = OD_ZERA.find((o) => o.id === seria)?.suma28.at(-1);
  if (!suma) return null;
  const pl = lang === 'pl';
  const do_ = dzien(OD_ZERA_KONIEC, lang, true);
  return pl ? `Na miesiąc: ${dokladnie(suma, 'pl')} (28\u00A0dni do\u00A0${do_})` : `Per month: ${dokladnie(suma, 'en')} (28\u00A0days to\u00A0${do_})`;
}

// „18,5 tys.” / „22.8K”: cyfry wielkie, jednostka mniejsza.
const Wielka = ({ w }) => {
  const [, cyfry, reszta] = w.match(/^([\d.,]+(?:\u00A0\d{3})*)(.*)$/) ?? [null, w, ''];
  return <>{cyfry}{reszta && <small>{reszta}</small>}</>;
};

export default function PortfolioWykres({ lang }) {
  const t = teksty(lang);
  const gsc = useRealizacjeGsc();
  const [nr, setNr] = useState(0);
  const [miara, setMiara] = useState('klik');
  const [wskazany, setWskazany] = useState(null);
  const baza = `pf${useId().replace(/\W/g, '')}`;
  const zakladki = useRef([]);
  const pasek = useRef(null);
  const [zmiana, setZmiana] = useState(false); // ruch dopiero po pierwszym wyborze, nie przy wczytaniu
  useZnacznik(pasek, nr);
  const pole = useRef(null);
  const linia = useRef(null);
  const klient = KLIENCI[nr];
  const kolumna = miara === 'wysw' ? 3 : 2;
  const seria = gsc.serie[klient.seria];
  const cel = useMemo(() => {
    const w = seria.map((s) => s[kolumna]);
    const max = Math.max(1, ...w);
    return probkuj(w, TYGODNI - 1).map((v) => (v / max) * SZCZYT);
  }, [seria, kolumna]);
  const rysunek = useRef(cel);

  const ostatni = seria.length - 1;
  const tydzien = wskazany ?? ostatni;
  const tx = tydzien / ostatni;
  const [od, doo] = seria[tydzien];
  const wartosc = seria[tydzien][kolumna];
  const opisTygodnia = `${dzien(od, lang)}-${dzien(doo, lang)}: ${dokladnie(wartosc, lang)} ${jednostka(wartosc, miara, lang)}`;

  // Kształt rysujemy z bieżącego stanu przejścia, więc kropka i pola po bokach idą razem z krzywą.
  const rysuj = (w) => {
    linia.current.setAttribute('d', sciezka(w));
    const s = pole.current.style;
    s.setProperty('--y0', w[0]);
    s.setProperty('--yk', w[w.length - 1]);
    s.setProperty('--y', naKrzywej(w, Number(s.getPropertyValue('--x'))));
  };

  useLayoutEffect(() => {
    const z = rysunek.current;
    if (z === cel) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { rysunek.current = cel; rysuj(cel); return undefined; }
    rysuj(z);
    const t0 = performance.now();
    let id = 0;
    const krok = (teraz) => {
      const p = Math.min(1, Math.max(0, (teraz - t0) / 640));
      const e = 1 - (1 - p) ** 3;
      const w = p < 1 ? cel.map((v, i) => z[i] + (v - z[i]) * e) : cel;
      rysunek.current = w;
      rysuj(w);
      if (p < 1) id = requestAnimationFrame(krok);
    };
    id = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(id);
  }, [cel]);

  const wybierz = (i) => { setNr(i); setWskazany(null); setZmiana(true); };
  const klawisze = (e, i) => {
    const n = KLIENCI.length;
    const j = { ArrowRight: (i + 1) % n, ArrowDown: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, ArrowUp: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (j === undefined) return;
    e.preventDefault();
    wybierz(j);
    zakladki.current[j]?.focus();
  };
  const zMyszy = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    setWskazany(Math.round(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * ostatni));
  };

  return (
    <div className="pf-blok">
      <div className="szer">
        <p className="pf-etykieta">{t.realizacje}</p>
        <div className="pf-zakladki" role="tablist" aria-label={t.realizacje} ref={pasek}>
          <span className="pf-znacznik" aria-hidden="true" />
          {KLIENCI.map((k, i) => (
            <button
              key={k.id}
              ref={(el) => { zakladki.current[i] = el; }}
              type="button"
              role="tab"
              id={`${baza}-z-${k.id}`}
              aria-selected={i === nr}
              aria-controls={`${baza}-p-${k.id}`}
              tabIndex={i === nr ? 0 : -1}
              onClick={(e) => { wybierz(i); e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }}
              onKeyDown={(e) => klawisze(e, i)}
              onPointerEnter={() => { const z = ZRZUTY[k.zrzut]; new window.Image().src = (lang === 'en' && z.srcEn) || z.src; }}
            >
              {k.nazwa}
            </button>
          ))}
        </div>
      </div>

      {/* Bez JavaScriptu zakładki nie działają, więc wtedy widać wszystkich klientów pod sobą. */}
      <noscript>
        <style>{'.pf-scena{display:block}.pf-scena .pf-panel{display:block;margin-bottom:48px}.pf-zakladki,.pf-pole,.pf-podstawa,.pf-miary{display:none}.pf-baza{background:#E1532C;padding-inline:20px}.pf-okno{max-width:640px}'}</style>
      </noscript>

      <div className="pf-scena" data-zmiana={zmiana ? '' : undefined}>
        {/* Jeden przełącznik dla wszystkich klientów: stoi w miejscu i w kolejności Tab jest przed wykresem. */}
        <div className="pf-przelacznik szer">
          <div className="pf-miary" role="group" aria-label={t.miaryOpis} data-miara={miara}>
            {['wysw', 'klik'].map((m) => (
              <button key={m} type="button" aria-pressed={miara === m} onClick={() => { setMiara(m); setWskazany(null); }}>
                {t.miary[m]}
              </button>
            ))}
          </div>
        </div>
        <div
          className="pf-pole"
          ref={pole}
          style={{ '--x': tx, '--y': naKrzywej(cel, tx), '--y0': cel[0], '--yk': cel[cel.length - 1] }}
        >
          <span className="pf-przed" aria-hidden="true" />
          <span className="pf-po" aria-hidden="true" />
          <div className="pf-wykres" onPointerMove={zMyszy} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setWskazany(null); }}>
            <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path ref={linia} d={sciezka(cel)} suppressHydrationWarning />
            </svg>
            <span className="pf-punkt" aria-hidden="true">
              <span className="kropka" />
              <span className="pf-dymek">{opisTygodnia}</span>
            </span>
            <input
              type="range" min="0" max={ostatni} value={tydzien} onChange={(e) => setWskazany(Number(e.target.value))}
              aria-label={`${t.suwak}, ${klient.nazwa}, ${t.miary[miara]}`}
              aria-valuetext={opisTygodnia}
            />
          </div>
        </div>
        <div className="pf-podstawa" aria-hidden="true" />

        {KLIENCI.map((k, i) => {
          const d = dane(gsc.metryki[k.seria], gsc.wygenerowano, lang);
          const tk = k[lang === 'pl' ? 'pl' : 'en'];
          const z = ZRZUTY[k.zrzut];
          return (
            <div key={k.id} className="pf-panel szer" role="tabpanel" id={`${baza}-p-${k.id}`} aria-labelledby={`${baza}-z-${k.id}`} hidden={i !== nr}>
              <div className="pf-gora">
                <div className="pf-glowa">
                  <p className="pf-kat"><span>{tk.kat} · {k.nazwa}</span> <span>{tk.tag}</span></p>
                  <h3><span className="ukryte">{k.nazwa}: </span>{t.widocznosc}</h3>
                  <p className="pf-opis">{tk.opis(d.kl, d.wy, d.dni, d.slowoKl)}</p>
                </div>
                <figure className="pf-okno">
                  <div className="pf-okno-pasek" aria-hidden="true"><i /><i /><i /><span>{k.domena}</span></div>
                  <Image unoptimized src={(lang === 'en' && z.srcEn) || z.src} alt={lang === 'pl' ? z.alt : z.altEn} width={z.w} height={z.h} />
                </figure>
              </div>
              <div className="pf-baza">
                {/* Jedna główna liczba na polu krzywej, pozostałe miary po rozwinięciu. */}
                <div className="pf-liczby">
                  <p className="pf-glowna"><b><Wielka w={d.kl} /></b> <span>{d.podpisKl}</span></p>
                  {naMiesiac(k.seria, lang) && <p className="pf-miesiac">{naMiesiac(k.seria, lang)}</p>}
                  <details className="reszta pf-inne">
                    <summary>{t.inne}</summary>
                    <p><b><Wielka w={d.wy} /></b> {d.podpisWy}</p>
                    {k.id === 'staniax' && <p><strong>{t.podpis[0]}</strong> {t.podpis[1]}</p>}
                  </details>
                </div>
                {/* Miejsce na opinię: pokazuje się dopiero, gdy klient ma w danych prawdziwy cytat, imię, nazwisko i zgodę. */}
                {k.opinia?.zgoda && (
                  <figure className="pf-opinia"><blockquote>{k.opinia.cytat}</blockquote><figcaption>{k.opinia.osoba}, {k.nazwa}</figcaption></figure>
                )}
                <div className="pf-zrodlo">
                  <p>{d.okres}</p>
                  <p>{d.zrodlo}</p>
                  {lang === 'pl' ? (
                    // Zwykłe <a>: pełne przejście respektuje scroll-margin-top nagłówka artykułu.
                    <a className="odnosnik" href={`/blog/wyniki-wdrozen-seo-2026#${k.id}`} data-cta="portfolio_client_results">{t.cta}<Ikona nazwa="strzalka" /></a>
                  ) : (
                    <a className="odnosnik" href={hash('kontakt', lang)} data-cta="portfolio_client">{t.cta}<Ikona nazwa="strzalka" /></a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
