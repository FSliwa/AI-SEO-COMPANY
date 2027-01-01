'use client';

// Okno panelu: wynik miesiąca, historia zmian i akceptacje. „Akceptuję” naprawdę działa (na danych przykładowych):
// przycisk zmienia się w ptaszek, wpis przelatuje na górę historii, licznik spraw spada, a „Cofnij” to odwraca.
// Gdy okno wejdzie na ekran, raz odgrywa się scena (ok. 4,5 s): kursor klika „Akceptuję”, wpis trafia do historii, kropka
// przejeżdża po krzywej. Scena nie rusza fokusu i niczego nie ogłasza czytnikowi; dotyk, klik i klawisz ją przerywają.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { PODPISY, ZAPYTANIA, CEL } from '@/lib/nowa/panel';
import { sciezka, naKrzywej } from './krzywa';
import Ikona from './Ikony';

const RUCH = { duration: 280, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' };
const bezRuchu = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// „3 581 kliknięć z Google” i „Średnia pozycja 9,0”: liczba osobno, słowa bez zmian.
const odPoczatku = (s) => s.match(/^(\d[\d.,\s]*\d|\d)\s+(\D.*)$/).slice(1);
const odKonca = (s) => s.match(/^(.*?)\s+([\d.,]+)$/).slice(1);

const WARTOSCI = ZAPYTANIA.map((v) => v / CEL);
const KONIEC = ZAPYTANIA[ZAPYTANIA.length - 1] / CEL;

function Glowa({ it, children }) {
  return (
    <div className="np-glowa">
      <p><b>{it.oknoTytul}</b><span>{it.oknoPodtytul}</span></p>
      {children}
      <span className="np-plakietka">{it.oknoPlakietka}</span>
    </div>
  );
}

export default function PanelOkno({ lang, widoki, items, aria }) {
  const t = PODPISY[lang];
  const [sprawa, inna] = widoki.akceptacje;
  const [stan, setStan] = useState('czeka'); // czeka | ptaszek | zrobione
  const [podglad, setPodglad] = useState(false);
  const [komunikat, setKomunikat] = useState('');
  const karta = useRef(null);
  const wpis = useRef(null);
  const lista = useRef(null);
  const przycisk = useRef(null);
  const cofnij = useRef(null);
  const skad = useRef(null);
  const czas = useRef(0);
  const okno = useRef(null);
  const rysunek = useRef(null);
  const kropka = useRef(null);
  const reczne = useRef(false); // fokus i komunikat tylko po działaniu użytkownika
  const [kursor, setKursor] = useState(''); // '' | jedzie | klika
  const ile = stan === 'zrobione' ? 1 : 2;

  useEffect(() => () => clearTimeout(czas.current), []);

  useEffect(() => {
    const el = okno.current;
    if (bezRuchu()) { const od = setTimeout(() => setStan('zrobione'), 0); return () => clearTimeout(od); }
    if (!('IntersectionObserver' in window)) return undefined;
    const zegary = [];
    let klatka = 0;
    let gra = false;
    const przerwij = () => {
      if (!gra) return;
      gra = false;
      zegary.forEach(clearTimeout);
      cancelAnimationFrame(klatka);
      if (kropka.current) kropka.current.style.transform = '';
      setKursor('');
      setStan((s) => (s === 'ptaszek' ? 'zrobione' : s));
      sprzataj();
    };
    const sprzataj = () => ['pointerdown', 'keydown'].forEach((z) => window.removeEventListener(z, przerwij, true));
    const przejazd = () => {
      const k = kropka.current; const r = rysunek.current;
      if (!k || !r) return;
      const { width: w, height: h } = r.getBoundingClientRect();
      const t0 = performance.now();
      const krok = (teraz) => {
        const p = Math.min(1, (teraz - t0) / 1500);
        const e = p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
        k.style.transform = `translate(${(e - 1) * w}px, ${(KONIEC - naKrzywej(WARTOSCI, e)) * h}px)`;
        if (p < 1) { klatka = requestAnimationFrame(krok); return; }
        k.style.transform = '';
        k.animate([{ scale: 1 }, { scale: 1.9, offset: 0.4 }, { scale: 1 }], { duration: 700, easing: RUCH.easing });
        gra = false;
        sprzataj();
      };
      klatka = requestAnimationFrame(krok);
    };
    const scena = () => {
      gra = true;
      ['pointerdown', 'keydown'].forEach((z) => window.addEventListener(z, przerwij, true));
      const po = (ms, f) => zegary.push(setTimeout(f, ms));
      po(300, () => setKursor('jedzie'));
      po(1050, () => { setKursor('klika'); setStan((s) => (s === 'czeka' ? 'ptaszek' : s)); });
      po(1500, () => { skad.current = karta.current?.getBoundingClientRect(); setKursor(''); setStan('zrobione'); });
      po(2300, przejazd);
    };
    const prog = Math.min(0.6, (0.6 * window.innerHeight) / Math.max(1, el.offsetHeight));
    const o = new IntersectionObserver(([w]) => {
      if (!w.isIntersecting) return;
      o.disconnect();
      scena();
    }, { threshold: prog });
    o.observe(el);
    return () => { o.disconnect(); gra = true; przerwij(); };
  }, []);

  const akceptuj = () => {
    if (stan !== 'czeka') return;
    reczne.current = true;
    setStan('ptaszek');
    czas.current = setTimeout(() => {
      skad.current = karta.current?.getBoundingClientRect();
      setStan('zrobione');
      setKomunikat(t.ogloszenie(sprawa.tytul, 1));
    }, bezRuchu() ? 0 : 260);
  };
  const cofnijAkceptacje = () => {
    reczne.current = true;
    skad.current = wpis.current?.getBoundingClientRect();
    setStan('czeka');
    setKomunikat(t.cofnieto(2));
  };

  // Przelot wpisu (tylko transform): z miejsca, w którym był, na nowe. Pozostałe wpisy historii ustępują.
  const poprzedni = useRef(stan);
  useLayoutEffect(() => {
    const byl = poprzedni.current;
    poprzedni.current = stan;
    if (stan === 'ptaszek' || byl === stan) return;
    const wraca = stan === 'czeka';
    const cel = wraca ? karta.current : wpis.current;
    const ruch = reczne.current ? RUCH : { ...RUCH, duration: 700 };
    if (reczne.current) (wraca ? przycisk.current : cofnij.current)?.focus({ preventScroll: true });
    if (!cel || !skad.current || bezRuchu()) return;
    const na = cel.getBoundingClientRect();
    // Na telefonie karta stoi pod historią, a nie obok, i przelot szedłby po tekście innych wpisów. Wpis pojawia się wtedy na miejscu, gdy pozostałe już ustąpiły.
    const pion = Math.abs(skad.current.left - na.left) < na.width / 2;
    if (pion) cel.animate([{ opacity: 0, transform: 'translateY(-0.5rem)' }, { opacity: 1, transform: 'none' }], { ...RUCH, delay: 240, fill: 'backwards' });
    else cel.animate([{ transform: `translate(${skad.current.left - na.left}px, ${skad.current.top - na.top}px)` }, { transform: 'none' }], ruch);
    const pozostale = lista.current ? [...lista.current.children].filter((el) => el !== cel) : [];
    const skok = wraca ? skad.current.height : -na.height;
    pozostale.forEach((el) => el.animate([{ transform: `translateY(${skok}px)` }, { transform: 'none' }], { ...ruch, duration: 280 }));
  }, [stan]);

  const [przeglad, historia, akceptacje] = items;
  const [klikniecia, frazy] = widoki.przeglad.kafelki;
  const [liczba, coLiczy] = odPoczatku(widoki.przeglad.liczba);
  const [kl, klOpis] = odPoczatku(klikniecia.wartosc);
  const [fr, frOpis] = odPoczatku(frazy.wartosc);
  const [pozOpis, poz] = odKonca(frazy.opis);

  return (
    <div className="np-okno" role="group" aria-label={aria} data-lastmod="pomin" ref={okno} data-bez-wejscia="">
      <div className="np-belka">
        <Image unoptimized src="/marka/logo-na-ciemne.svg" alt="AI SEO COMPANY" width={148} height={36} />
        <span className="np-firma">{lang === 'de' ? 'Schreinerei Demo' : 'Stolarnia Demo'}</span>
        <span className="np-przyklad">{t.przyklad}</span>
        <span className="np-klikaj">{t.klikaj}</span>
      </div>

      <div className="np-strefy">
        <div className="np-strefa np-wynik">
          <Glowa it={przeglad} />
          <p className="np-zapytania"><b>{liczba}</b> <span>{coLiczy}</span></p>
          <p className="np-cel">{widoki.przeglad.cel}</p>
          <div className="np-wykres" aria-hidden="true">
            <span className="np-linia-celu"><i>{CEL}</i></span>
            <div className="np-rysunek" ref={rysunek} style={{ '--y': KONIEC }}>
              <div className="np-narasta">
                <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false">
                  <path d={sciezka(WARTOSCI)} />
                </svg>
                <i />
              </div>
              <span className="kropka np-start" />
              <span className="kropka np-koniec" ref={kropka} />
            </div>
          </div>
          <ul className="np-liczby">
            <li><b>{kl}</b> <span>{klOpis}</span> <span>{klikniecia.opis}</span></li>
            <li><b>{fr}</b> <span>{frOpis}</span></li>
            <li className="np-odwrotnie"><span>{pozOpis}</span> <b>{poz}</b></li>
          </ul>
        </div>

        <div className="np-strefa np-historia">
          <Glowa it={historia} />
          <ul className="np-dziennik" ref={lista}>
            {stan === 'zrobione' && (
              <li ref={wpis} className="np-nowy">
                <b>{sprawa.tytul}</b>
                <span><Ikona nazwa="ptaszek" />{t.dopisek}</span>
              </li>
            )}
            {widoki.zmiany.map((z) => (
              <li key={z.tytul}>
                <b>{z.tytul}</b>
                <span>{z.opis}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="np-strefa np-zgody">
          <Glowa it={akceptacje}>
            <span className="np-licznik" aria-hidden="true">{t.doDecyzji}: <b key={ile}>{ile}</b></span>
          </Glowa>
          <ul className="np-sprawy">
            <li>
              {stan === 'zrobione' ? (
                <p className="np-zrobione">
                  <span><Ikona nazwa="ptaszek" />{t.zrobione}</span>
                  <button ref={cofnij} type="button" className="np-cofnij" onClick={cofnijAkceptacje}>
                    {t.cofnij}<span className="ukryte">: {sprawa.tytul}</span>
                  </button>
                </p>
              ) : (
                <div ref={karta} className="np-sprawa">
                  <b>{sprawa.tytul}</b>
                  <span>{sprawa.opis}</span>
                  <button ref={przycisk} type="button" className={`np-tak${stan === 'ptaszek' ? ' np-tak--jest' : ''}`} onClick={akceptuj}>
                    <span>{sprawa.przycisk}</span>
                    <Ikona nazwa="ptaszek" />
                    <span className="ukryte">: {sprawa.tytul}</span>
                    {kursor && <svg className="np-kursor" data-krok={kursor} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 2.500 20 13l-7 1.200L9.300 21z" /></svg>}
                  </button>
                </div>
              )}
            </li>
            <li>
              <div className="np-sprawa">
                <b>{inna.tytul}</b>
                <span>{inna.opis}</span>
                <button type="button" className="np-zobacz" aria-expanded={podglad} aria-controls="np-zdjecia" onClick={() => setPodglad((p) => !p)}>
                  {inna.przycisk}<span className="ukryte">: {inna.tytul}</span>
                </button>
                <div id="np-zdjecia" className="np-zdjecia" hidden={!podglad} aria-hidden="true">
                  <Schody wariant="a" />
                  <Schody wariant="b" />
                  <Schody wariant="c" />
                </div>
              </div>
            </li>
          </ul>
          <p className="ukryte" role="status">{komunikat}</p>
        </div>
      </div>
    </div>
  );
}

// Przykładowe „zdjęcia” schodów: płaskie kształty w kolorach marki.
function Schody({ wariant }) {
  const barwy = { a: ['#111111', '#E1532C', '#FBE6DD'], b: ['#E1532C', '#111111', '#FFFFFF'], c: ['#FBE6DD', '#111111', '#E1532C'] }[wariant];
  return (
    <svg viewBox="0 0 100 76" focusable="false">
      <rect width="100" height="76" rx="12" fill={barwy[0]} />
      <path d="M8 76V62h17V50h17V38h17V26h17V14h16v62z" fill={barwy[1]} />
      <path d="M8 40 76 0" stroke={barwy[2]} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
