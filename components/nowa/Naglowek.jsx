'use client';

// Nagłówek nowej strony: czarny pas na całą szerokość. Od 1180 px pozycje z polami rozwijanymi pod pasem,
// niżej menu na cały ekran w <dialog>. Logika linków: useMenu.js (ta sama co w stopce).
import { useEffect, useRef, useState } from 'react';
import NextLink from 'next/link';
import { Link } from './Lacze';
import { homeHash } from '@/lib/anchors';
import { tr } from '@/lib/shellDe';
import useMenu, { TELEFON, MAIL } from './useMenu';
import Guzik from './Guzik';
import Ikona from './Ikony';
import './naglowek.css';
import './zgody.css';

function Pozycja({ l, className, onClick, current, children, ...reszta }) {
  const wspolne = { className, onClick, 'data-cta': l.cta, 'aria-current': current ? 'page' : undefined, ...reszta };
  const tresc = children ?? l.tekst;
  if (l.zewn) return <a href={l.zewn} {...wspolne}>{tresc}</a>;
  if (l.adres) return <NextLink href={l.adres} prefetch={false} {...wspolne}>{tresc}</NextLink>;
  return <Link href={l.hash ? { pathname: l.href, hash: l.hash } : l.href} prefetch={false} {...wspolne}>{tresc}</Link>;
}

function Jezyki({ m }) {
  return (
    <div className="ng-jezyki" role="group" aria-label={tr(m.lang, 'Język strony', 'Site language')}>
      {m.jezyki.map((j) => (
        <NextLink key={j.kod} href={j.href} hrefLang={j.kod} lang={j.kod} prefetch={false} title={j.nazwa} aria-current={j.aktywny ? 'true' : undefined} onClick={() => m.onLangClick(j.kod)}>
          {j.kod.toUpperCase()}
        </NextLink>
      ))}
    </div>
  );
}

// Logo główne z brandbooka 1.0 (31.12.2026, str. 6, 9 i 20): na czarnym biały pasek, ta sama wersja na telefonie, od 100 px szerokości.
// Zastępuje znak bez napisu. Kształtu nie rysujemy od nowa: pliki robi ~/Projekty/ai-seo-prace/logo-strona/pliki.py z plików brandbooka.
function Logo({ lang, onClick }) {
  return (
    <Link href="/" className="ng-logo" onClick={onClick} title={tr(lang, 'Strona główna AI SEO COMPANY', 'AI SEO COMPANY homepage')}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/marka/logo-na-ciemne.svg" alt="AI SEO COMPANY" width={165} height={40} />
    </Link>
  );
}

// Komputer: otwieranie najechaniem (z małym opóźnieniem), klikiem i z klawiatury. Panel stoi w <li> zaraz po
// przycisku, więc Tab z otwartej pozycji sam wchodzi do panelu, a po ostatnim linku idzie do następnej pozycji.
function NawKomputer({ m }) {
  const [stan, setStan] = useState({ i: -1, bezRuchu: false });
  const ref = useRef(null);
  const zegar = useRef(0);
  const przypieta = useRef(false);
  const otwarta = stan.i;
  const [uzyta, setUzyta] = useState(false);

  const stop = () => window.clearTimeout(zegar.current);
  const otworz = (i) => { setUzyta(true); setStan((s) => ({ i, bezRuchu: s.i >= 0 && s.i !== i })); };
  const zamknij = () => { stop(); przypieta.current = false; setStan({ i: -1, bezRuchu: false }); };
  const poChwili = (fn, ms) => { stop(); zegar.current = window.setTimeout(fn, ms); };

  useEffect(() => () => window.clearTimeout(zegar.current), []);
  useEffect(() => {
    if (otwarta < 0) return undefined;
    const esc = (e) => {
      if (e.key !== 'Escape') return;
      const b = ref.current?.querySelector('[aria-expanded="true"]');
      if (ref.current?.contains(document.activeElement)) b?.focus();
      zamknij();
    };
    const poza = (e) => { if (!ref.current?.contains(e.target)) zamknij(); };
    document.addEventListener('keydown', esc);
    document.addEventListener('pointerdown', poza);
    return () => { document.removeEventListener('keydown', esc); document.removeEventListener('pointerdown', poza); };
  }, [otwarta]);

  return (
    <nav
      className="ng-nav" ref={ref} aria-label={m.x('Główna', 'Main', 'Haupt')} data-bez-ruchu={stan.bezRuchu ? '' : undefined}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') poChwili(zamknij, 240); }}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') stop(); }}
    >
      <ul>
        {m.pozycjeNaw.map((p, i) => (
          <li
            key={p.id}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') poChwili(() => (p.linki ? otworz(i) : zamknij()), p.linki ? (otwarta >= 0 ? 60 : 90) : 180); }}
            onBlur={(e) => { if (otwarta === i && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) zamknij(); }}
          >
            {p.linki ? (
              <>
                <button
                  type="button" className="ng-poz" aria-expanded={otwarta === i} aria-controls={`ng-${p.id}`}
                  onClick={() => { if (otwarta === i && przypieta.current) zamknij(); else { stop(); otworz(i); przypieta.current = true; } }}
                >
                  <span>{p.tekst}</span>
                  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4 4 4 4-4" /></svg>
                </button>
                <div id={`ng-${p.id}`} className="ng-panel pole-czarne" data-otwarty={otwarta === i ? '' : undefined} inert={uzyta && otwarta !== i}>
                  <div className="ng-panel-srodek do-krawedzi">
                    <div className="ng-grupy">
                      {p.linki.map((g) => (
                        <div key={g.id} className={`ng-grupa${g.linki.length > 4 ? ' ng-grupa--szeroka' : ''}${g.linki.length > 7 ? ' ng-grupa--pelna' : ''}`}>
                          <p className="ng-grupa-nazwa">{g.etykieta}</p>
                          <ul>
                            {g.linki.map((l) => (
                              <li key={l.id}><Pozycja l={l} className="ng-link" onClick={zamknij} current={!l.hash && m.jestAktualna(l.href)} /></li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      {m.pl && p.id === 'n-wiedza' && (
                        <p className="ng-demo"><a href={m.demo} className="odnosnik" data-cta="header_panel_demo">Demo panelu klienta</a></p>
                      )}
                    </div>
                    <Pozycja l={p.wyroznik} className="ng-wyroznik pole-pomarancz" onClick={zamknij}>
                      <span className="ng-wyroznik-tekst">{p.wyroznik.tekst}</span>
                      <span className="ng-wyroznik-kolo"><Ikona nazwa="strzalka" /></span>
                    </Pozycja>
                  </div>
                </div>
              </>
            ) : <Pozycja l={p} className="ng-poz" onClick={zamknij} current={m.jestAktualna(p.href)} />}
          </li>
        ))}
      </ul>
    </nav>
  );
}

// Tło pod otwartym menu stoi, a miejsce po pasku przewijania zostaje, żeby treść nie skoczyła w bok.
const zablokuj = () => {
  const h = document.documentElement;
  const pasek = window.innerWidth - h.clientWidth;
  h.style.overflow = 'hidden';
  if (pasek > 0) h.style.paddingRight = `${pasek}px`;
};
const odblokuj = () => { document.documentElement.style.overflow = ''; document.documentElement.style.paddingRight = ''; };

// Telefon i tablet: natywny modalny <dialog> (pułapka fokusu i Escape z przeglądarki).
function MenuTelefonu({ m, dialog }) {
  const zamknij = () => dialog.current?.close();
  const poZamknieciu = odblokuj;

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 73.75em)');
    const ustaw = () => { if (mq.matches) dialog.current?.close(); };
    mq.addEventListener('change', ustaw);
    return () => { mq.removeEventListener('change', ustaw); odblokuj(); };
  }, [dialog]);

  const wycena = (e) => { zamknij(); odblokuj(); m.goToContact(e); };

  return (
    <dialog data-lastmod="pomin" ref={dialog} id="menu-nowe" className="nm pole-czarne" aria-label="Menu" onClose={poZamknieciu}>
      <div className="nm-gora">
        <Logo lang={m.lang} onClick={zamknij} />
        <a href={`tel:${TELEFON}`} className="ng-sluchawka" aria-label={m.x('Zadzwoń', 'Call us', 'Anrufen')} data-cta="menu"><Ikona nazwa="sluchawka" /></a>
        <button type="button" className="ng-menu nm-zamknij" onClick={zamknij} onBlur={(e) => e.currentTarget.removeAttribute('data-dotyk')} aria-label={tr(m.lang, 'Zamknij menu', 'Close menu')}>
          <Ikona nazwa="x" />
        </button>
      </div>

      <nav className="nm-tresc" aria-label={tr(m.lang, 'Menu główne', 'Main menu')}>
        {m.grupyTelefonu.map((g, i) => (
          <details key={g.id} className="nm-grupa" open={i === 0 || g.id === m.grupaAktualna}>
            <summary>{g.etykieta}</summary>
            <ul>
              {g.linki.map((l) => (
                <li key={l.id} data-id={l.id}><Pozycja l={l} className="nm-link" onClick={zamknij} current={!l.hash && m.jestAktualna(l.href)} /></li>
              ))}
            </ul>
          </details>
        ))}
      </nav>

      <div className="nm-dol">
        <div className="nm-wiersz">
          <Jezyki m={m} />
          <a href={m.logowanie} className="ng-login" onClick={zamknij}>{m.x('Zaloguj się', 'Log in', 'Login')}</a>
        </div>
        <Guzik as={Link} href={homeHash('kontakt', m.lang)} jasny className="nm-cta" data-cta="menu" onClick={wycena}>{m.tekstCta}</Guzik>
        <div className="nm-wiersz nm-kontakt">
          <a href={`tel:${TELEFON}`} data-cta="menu">{m.lang === 'pl' ? '518 815 055' : '+48 518 815 055'}</a>
          <a href={`mailto:${MAIL}`} data-cta="menu">{MAIL}</a>
        </div>
      </div>
    </dialog>
  );
}

export default function Naglowek() {
  const m = useMenu();
  const dialog = useRef(null);
  const zamknijRef = () => dialog.current?.querySelector('.nm-zamknij');
  const otworz = (e) => {
    const d = dialog.current;
    if (!d || d.open) return;
    zablokuj();
    d.showModal();
    const b = zamknijRef();
    // Safari na iPhonie rysuje obwódkę także po dotknięciu, bo fokus ustawia kod. Zostaje tylko dla klawiatury.
    b?.toggleAttribute('data-dotyk', e.detail > 0);
    b?.focus();
  };

  return (
    <>
      <header data-lastmod="pomin" className="ng pole-czarne">
        <div className="ng-pas szer">
          <Logo lang={m.lang} />
          <NawKomputer m={m} />
          <div className="ng-prawo">
            <Jezyki m={m} />
            <a href={m.logowanie} className="ng-login" aria-label={m.x('Zaloguj się do panelu klienta', 'Log in to the client portal', 'Login im Kundenportal')}>{m.x('Zaloguj się', 'Log in', 'Login')}</a>
            <Guzik href={m.kontakt.href} onClick={m.kontakt.onClick} jasny className="ng-cta" data-cta="header">{m.tekstCta}</Guzik>
          </div>
          <div className="ng-tel">
            <a href={`tel:${TELEFON}`} className="ng-sluchawka" aria-label={m.x('Zadzwoń', 'Call us', 'Anrufen')} data-cta="header"><Ikona nazwa="sluchawka" /></a>
            <button type="button" className="ng-menu" onClick={otworz} aria-haspopup="dialog" aria-controls="menu-nowe">
              <span>Menu</span>
              <span className="ng-kreski" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <MenuTelefonu m={m} dialog={dialog} />
    </>
  );
}
