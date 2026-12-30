'use client';

// Okno panelu: wynik miesiąca, historia zmian i akceptacje. „Akceptuję” naprawdę działa (na danych przykładowych):
// przycisk zmienia się w ptaszek, wpis przelatuje na górę historii, licznik spraw spada, a „Cofnij” to odwraca.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { PODPISY, ZAPYTANIA, CEL } from '@/lib/nowa/panel';
import { sciezka } from './krzywa';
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
  const ile = stan === 'zrobione' ? 1 : 2;

  useEffect(() => () => clearTimeout(czas.current), []);

  const akceptuj = () => {
    if (stan !== 'czeka') return;
    setStan('ptaszek');
    czas.current = setTimeout(() => {
      skad.current = karta.current?.getBoundingClientRect();
      setStan('zrobione');
      setKomunikat(t.ogloszenie(sprawa.tytul, 1));
    }, bezRuchu() ? 0 : 260);
  };
  const cofnijAkceptacje = () => {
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
    (wraca ? przycisk.current : cofnij.current)?.focus({ preventScroll: true });
    if (!cel || !skad.current || bezRuchu()) return;
    const na = cel.getBoundingClientRect();
    cel.animate([{ transform: `translate(${skad.current.left - na.left}px, ${skad.current.top - na.top}px)` }, { transform: 'none' }], RUCH);
    const pozostale = lista.current ? [...lista.current.children].filter((el) => el !== cel) : [];
    const skok = wraca ? skad.current.height : -na.height;
    pozostale.forEach((el) => el.animate([{ transform: `translateY(${skok}px)` }, { transform: 'none' }], RUCH));
  }, [stan]);

  const [przeglad, historia, akceptacje] = items;
  const [klikniecia, frazy] = widoki.przeglad.kafelki;
  const [liczba, coLiczy] = odPoczatku(widoki.przeglad.liczba);
  const [kl, klOpis] = odPoczatku(klikniecia.wartosc);
  const [fr, frOpis] = odPoczatku(frazy.wartosc);
  const [pozOpis, poz] = odKonca(frazy.opis);

  return (
    <div className="np-okno" role="group" aria-label={aria} data-lastmod="pomin">
      <div className="np-belka">
        <Image unoptimized src="/nowa/logo-z-napisem-na-ciemne.svg" alt="AI SEO COMPANY" width={162} height={50} />
        <span className="np-firma">{lang === 'de' ? 'Schreinerei Demo' : 'Stolarnia Demo'}</span>
        <span className="np-przyklad">{t.przyklad}</span>
      </div>

      <div className="np-strefy">
        <div className="np-strefa np-wynik">
          <Glowa it={przeglad} />
          <p className="np-zapytania"><b>{liczba}</b> <span>{coLiczy}</span></p>
          <p className="np-cel">{widoki.przeglad.cel}</p>
          <div className="np-wykres" aria-hidden="true">
            <span className="np-linia-celu"><i>{CEL}</i></span>
            <div className="np-rysunek" style={{ '--y': KONIEC }}>
              <div className="np-narasta">
                <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false">
                  <path d={sciezka(WARTOSCI)} />
                </svg>
                <i />
              </div>
              <span className="kropka np-start" />
              <span className="kropka np-koniec" />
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
