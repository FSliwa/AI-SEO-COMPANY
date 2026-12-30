'use client';

// Nawigacja na komputerze (30.12.2026, runda 9). Do tej pory na szerokim ekranie całe menu siedziało pod ≡,
// a jego miejsce zajmowały dwie plakietki techniczne. Teraz oferta, narzędzia, wyniki, cennik i wiedza są widoczne od razu.
// Ruch: tło pod pozycją przejeżdża do następnej (clip-path), a panel wychodzi spod niej i zmienia treść w kierunku
// ruchu myszy (nagranie 32, „origin-aware”). Przejścia, więc da się je przerwać.
// Linki paneli dochodzą dopiero po pierwszym użyciu: komplet linków dla robotów jest w menu pełnoekranowym (Header.jsx).
import { useEffect, useRef, useState } from 'react';
import NextLink from 'next/link';
import { Link } from '@/i18n/routing';
import Figura from './Figura';
import './NawKomputer.css';

function Pozycja({ l, onClick, className }) {
  const wspolne = { className, onClick, 'data-cta': l.cta };
  if (l.zewn) return <a href={l.zewn} {...wspolne}>{l.tekst}</a>;
  if (l.adres) return <NextLink href={l.adres} {...wspolne}>{l.tekst}</NextLink>;
  return <Link href={l.hash ? { pathname: l.href, hash: l.hash } : l.href} {...wspolne}>{l.tekst}</Link>;
}

export default function NawKomputer({ pozycje, etykieta }) {
  const [otwarta, setOtwarta] = useState(-1);
  const [uzyta, setUzyta] = useState(false);
  const [pod, setPod] = useState(null);
  const ref = useRef(null);
  const zegar = useRef(0);

  const zaznacz = (el) => {
    const r = ref.current?.querySelector('.nk-lista')?.getBoundingClientRect();
    if (!el || !r) { setPod(null); return; }
    const b = el.getBoundingClientRect();
    setPod({ l: Math.round(b.left - r.left), p: Math.round(r.right - b.right) });
  };
  const otworz = (i) => { setUzyta(true); setOtwarta(i); };
  const zamknij = () => { clearTimeout(zegar.current); setOtwarta(-1); setPod(null); };
  const najazd = (i, maPanel) => (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(zegar.current);
    zaznacz(e.currentTarget);
    zegar.current = setTimeout(() => (maPanel ? otworz(i) : setOtwarta(-1)), otwarta >= 0 ? 40 : 90);
  };
  const wyjazd = (e) => { if (e.pointerType === 'mouse') { clearTimeout(zegar.current); zegar.current = setTimeout(zamknij, 180); } };

  // Z klawiatury: Tab albo strzałka w dół z otwartej pozycji wchodzi do jej panelu, a nie do następnej pozycji.
  const doPanelu = (e, i) => {
    if (otwarta !== i || !((e.key === 'Tab' && !e.shiftKey) || e.key === 'ArrowDown')) return;
    const pierwszy = ref.current?.querySelector('.nk-karta[data-jest] a');
    if (!pierwszy) return;
    e.preventDefault();
    pierwszy.focus();
  };

  useEffect(() => {
    if (otwarta < 0) return undefined;
    const esc = (e) => { if (e.key === 'Escape') { const b = ref.current?.querySelectorAll('.nk-poz')[otwarta]; zamknij(); b?.focus(); } };
    const poza = (e) => { if (!ref.current?.contains(e.target)) zamknij(); };
    document.addEventListener('keydown', esc);
    document.addEventListener('pointerdown', poza);
    return () => { document.removeEventListener('keydown', esc); document.removeEventListener('pointerdown', poza); };
  }, [otwarta]);

  return (
    <nav className="nk" ref={ref} aria-label={etykieta} onPointerLeave={wyjazd} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) zamknij(); }}>
      <ul className="nk-lista">
        <li className="nk-tlo" aria-hidden="true" data-widoczne={pod ? '' : undefined} style={pod ? { '--l': `${pod.l}px`, '--p': `${pod.p}px` } : undefined} />
        {pozycje.map((p, i) => (
          <li key={p.id} onPointerEnter={najazd(i, Boolean(p.linki))}>
            {p.linki ? (
              <button type="button" className="nk-poz" aria-expanded={otwarta === i} aria-controls="nk-panel" onClick={(e) => { if (otwarta === i) zamknij(); else { zaznacz(e.currentTarget.parentElement); otworz(i); } }} onKeyDown={(e) => doPanelu(e, i)}>
                {p.tekst}
                <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3.5 3.5-3.5" /></svg>
              </button>
            ) : <Pozycja l={p} className="nk-poz" onClick={zamknij} />}
          </li>
        ))}
      </ul>
      <div id="nk-panel" className="nk-panel" data-otwarty={otwarta >= 0 ? '' : undefined} style={pod ? { '--x': `${pod.l + 60}px` } : undefined}>
        {uzyta && pozycje.map((p, i) => p.linki && (
          <div key={p.id} className="nk-karta" data-jest={otwarta === i ? '' : undefined} data-strona={i < otwarta ? 'przed' : 'za'} inert={otwarta !== i}>
            {p.linki.map((g) => (
              <div key={g.etykieta} className="nk-grupa">
                <p className="nk-grupa-nazwa">{g.etykieta}</p>
                <ul>{g.linki.map((l) => <li key={l.id}><Pozycja l={l} className="nk-link" onClick={zamknij} /></li>)}</ul>
              </div>
            ))}
            <Pozycja
              l={{ ...p.wyroznik, tekst: (<><span className="nk-wyr-figura" data-motyw={p.wyroznik.motyw}><Figura nazwa={p.wyroznik.figura} /></span><span className="nk-wyr-tekst">{p.wyroznik.tekst}</span></>) }}
              className="nk-wyroznik z-figura"
              onClick={zamknij}
            />
          </div>
        ))}
      </div>
    </nav>
  );
}
