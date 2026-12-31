'use client';

// Przedmiot „przed i po” (runda 12): jeden rysunek z treści karty w dwóch stanach. Przy wejściu w okno raz
// przechodzi w stan „po”, potem czytelnik przełącza go sam. Same znaczniki techniczne (LCP, H1, 301), układ przykładowy.
import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import Ikona from '@/components/nowa/Ikony';
import './R12Przedmiot.css';

// Przykład ten sam co w RysunkiUslug: stolarnia wymyślona, podpis „przykład” stoi pod każdym rysunkiem.
const SLOWA = {
  pl: {
    naglowki: ['Nasze realizacje', 'Kuchnie na wymiar', 'Ile kosztuje kuchnia', 'Kuchnie z drewna'],
    tytul: 'Kuchnie na wymiar, Warszawa', opis: 'Projekt, pomiar i montaż', bogate: ['Cena', 'FAQ'],
    linki: ['Portal branżowy', 'Katalog spam', 'Farma linków', 'Izba rzemiosła', 'Blog bez treści'],
    pola: ['Imię', 'Telefon', 'Opis'], zapytania: ['Kuchnia', 'Szafa', 'Schody'],
    miejsca: ['Konkurent A', 'Konkurent B', 'Konkurent C', 'Twoja firma'], profil: ['Godziny', 'Usługi', 'Zdjęcia'],
    kody: ['/kontakt', '/oferta', '/cennik'], grupy: ['Cennik', 'Poradnik', 'Usługa'], frazy: ['koszt', 'jak wybrać', 'montaż', 'cena', 'czy warto', 'Warszawa'],
    uklad: ['Menu', 'Oferta', 'Cennik', 'Opinie', 'Kontakt', 'Zadzwoń'], droga: ['Usługa', 'Cena'], wtyczek: 'wtyczek', siec: ['Blog', 'Oferta', 'Cennik', 'Poradnik', 'Opinie', 'Kontakt'], strona: 'Usługa',
  },
  en: {
    naglowki: ['Our projects', 'Fitted kitchens', 'What a kitchen costs', 'Wooden kitchens'],
    tytul: 'Fitted kitchens in Warsaw', opis: 'Design, measuring, fitting', bogate: ['Price', 'FAQ'],
    linki: ['Trade portal', 'Spam directory', 'Link farm', 'Craft chamber', 'Empty blog'],
    pola: ['Name', 'Phone', 'Message'], zapytania: ['Kitchen', 'Wardrobe', 'Stairs'],
    miejsca: ['Competitor A', 'Competitor B', 'Competitor C', 'Your company'], profil: ['Hours', 'Services', 'Photos'],
    kody: ['/contact', '/services', '/pricing'], grupy: ['Pricing', 'Guide', 'Service'], frazy: ['cost', 'how to pick', 'fitting', 'price', 'worth it', 'Warsaw'],
    uklad: ['Menu', 'Services', 'Pricing', 'Reviews', 'Contact', 'Call'], droga: ['Service', 'Price'], wtyczek: 'plugins', siec: ['Blog', 'Services', 'Pricing', 'Guide', 'Reviews', 'Contact'], strona: 'Service',
  },
  de: {
    naglowki: ['Referenzen', 'Küchen nach Maß', 'Küchenpreise', 'Holzküchen'],
    tytul: 'Küchen nach Maß, Warschau', opis: 'Planung, Aufmaß, Montage', bogate: ['Preis', 'FAQ'],
    linki: ['Branchenportal', 'Spam-Katalog', 'Linkfarm', 'Handwerkskammer', 'Leerer Blog'],
    pola: ['Name', 'Telefon', 'Nachricht'], zapytania: ['Küche', 'Schrank', 'Treppe'],
    miejsca: ['Mitbewerber A', 'Mitbewerber B', 'Mitbewerber C', 'Ihre Firma'], profil: ['Zeiten', 'Leistungen', 'Fotos'],
    kody: ['/kontakt', '/leistungen', '/preise'], grupy: ['Preise', 'Ratgeber', 'Leistung'], frazy: ['Kosten', 'Auswahl', 'Montage', 'Preis', 'lohnt sich', 'Warschau'],
    uklad: ['Menü', 'Leistung', 'Preise', 'Stimmen', 'Kontakt', 'Anruf'], droga: ['Leistung', 'Preis'], wtyczek: 'Plugins', siec: ['Blog', 'Angebot', 'Preise', 'Ratgeber', 'Stimmen', 'Kontakt'], strona: 'Leistung',
  },
};

const NAPISY = { pl: ['Przed', 'Po', 'przykład'], de: ['Vorher', 'Nachher', 'Beispiel'], en: ['Before', 'After', 'example'] };

const ile = (n) => Array.from({ length: n }, (_, i) => i);
const s = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [`--${k}`, v]));

const RYSUNKI = {
  // k = znak dziesiętny języka strony (przecinek po polsku i niemiecku, kropka po angielsku), t = słowa w tym języku
  progi: (k) => [['LCP', `≤ 2${k}5 s`, 82], ['INP', '≤ 200 ms', 70], ['CLS', `≤ 0${k}1`, 90]].map(([n, p, x], i) => (
    <div className="zm-prog" key={n} style={s({ i, x })}>
      <b>{n}</b><span className="zm-tor"><i /><u /></span><em>{p}</em>
    </div>
  )),
  ttfb: (k) => (
    <div className="zm-ttfb">
      <b>TTFB</b>
      <span className="zm-os"><i /><u /></span>
      <em>≤ 0{k}8 s</em>
      <span className="zm-fale">{ile(3).map((i) => <i key={i} style={s({ i })} />)}</span>
    </div>
  ),
  crawl: () => (
    <div className="zm-lancuch">
      {['/a', '/a-1', '/a-2'].map((u, i) => (
        <div key={u} className="zm-skok" style={s({ i })}><span>{u}</span><b>{i === 2 ? '404' : '301'}</b></div>
      ))}
      <div className="zm-cel"><span>/a</span><b>200</b></div>
    </div>
  ),
  naglowki: (k, t) => (
    <div className="zm-drzewo">
      {[['H3', 0, 2, 0, 32], ['H1', 1, 0, 24, 0], ['H1', 2, 1, 0, 32], ['H2', 3, 3, 56, 64]].map(([n, y0, y1, x0, x1], i) => (
        <div key={i} className={`zm-galaz zm-galaz--${i === 2 ? 'h2' : n.toLowerCase()}`} style={s({ y0, y1, x0, x1, i })}>
          <b>{i === 2 ? <><span className="zm-a">H1</span><span className="zm-b">H2</span></> : i === 3 ? <><span className="zm-a">H2</span><span className="zm-b">H3</span></> : i === 0 ? <><span className="zm-a">H3</span><span className="zm-b">H2</span></> : n}</b><span className="zm-tekst">{t.naglowki[i]}</span>
        </div>
      ))}
    </div>
  ),
  schema: (k, t) => (
    <div className="zm-wynik">
      <span className="zm-adres">stolarnia-demo.test</span><span className="zm-tytul">{t.tytul}</span><span className="zm-linia">{t.opis}</span>
      <div className="zm-bogate"><span className="zm-gwiazdki">{ile(5).map((i) => <i key={i} style={s({ i })} />)}</span>{t.bogate.map((x) => <b key={x}>{x}</b>)}</div>
      <em>JSON-LD</em>
    </div>
  ),
  spam: (k, t) => (
    <div className="zm-lista">
      {[0, 1, 1, 0, 1].map((zly, i) => (
        <div key={i} className={`zm-wiersz${zly ? ' zm-zly' : ''}`} style={s({ i })}><span className="zm-tekst">{t.linki[i]}</span><b>{zly ? '!' : '✓'}</b></div>
      ))}
    </div>
  ),
  kanon: () => (
    <div className="zm-kanon">
      <div className="zm-adresik">/oferta</div>
      <div className="zm-adresik zm-kopia">/oferta?sort=1</div>
      <span className="zm-luk" />
      <code>rel=&quot;canonical&quot;</code>
    </div>
  ),
  kontrast: () => (
    <div className="zm-kontrast"><b>Aa</b><div><i /><i /><span /></div><em>WCAG 2.2 AA</em></div>
  ),
  sciezka: (k, t) => (
    <div className="zm-sciezka">
      {ile(9).map((i) => <i key={i} className="zm-szum" style={s({ i, x: [6, 40, 72, 16, 58, 80, 4, 34, 66][i], y: [8, 2, 12, 40, 38, 48, 72, 66, 76][i] })} />)}
      <div className="zm-droga">{t.droga.map((x, i) => <span key={x} style={s({ i })}>{x}</span>)}<b><Ikona nazwa="sluchawka" /></b></div>
    </div>
  ),
  wtyczki: (k, t) => (
    <div className="zm-wtyczki">
      {ile(8).map((i) => <i key={i} style={s({ i, k: (i % 4) - 1.5, w: i < 4 ? -1 : 1 })} />)}
      <b><span>0</span><small>{t.wtyczek}</small></b>
    </div>
  ),
  zapytania: (k, t) => (
    <div className="zm-formy">
      <div className="zm-formularz">{t.pola.map((x) => <i key={x}>{x}</i>)}<span>→</span></div>
      <div className="zm-zgloszenia">{t.zapytania.map((x, i) => <div key={x} style={s({ i })}><b /><span>{x}</span></div>)}</div>
    </div>
  ),
  opinie: () => (
    <div className="zm-lista zm-opinie">
      {ile(3).map((i) => (
        <div key={i} className="zm-opinia" style={s({ i })}>
          <b /><span className="zm-gwiazdki">{ile(5).map((j) => <i key={j} />)}</span><em>↩</em>
        </div>
      ))}
    </div>
  ),
  konkurencja: (k, t) => (
    <div className="zm-ranking">
      {[[0, 1, 0], [1, 2, 0], [2, 3, 0], [3, 0, 1]].map(([y0, y1, my], i) => (
        <div key={i} className={my ? 'zm-my' : ''} style={s({ y0, y1 })}><b /><span className="zm-tekst">{t.miejsca[i]}</span></div>
      ))}
    </div>
  ),
  profil: (k, t) => (
    <div className="zm-profil">
      <div className="zm-mapka"><i /><i /><b /></div>
      <div className="zm-pola">{t.profil.map((x, i) => <span key={x} style={s({ i })}>{x}</span>)}<em><Ikona nazwa="sluchawka" /></em></div>
    </div>
  ),
  linki: (k, t) => (
    <div className="zm-siec">
      {[[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]].map(([x, y], i) => <span key={i} style={s({ x, y, i })}>{t.siec[i]}</span>)}
      <b>{t.strona}</b>
    </div>
  ),
  lokalne: () => (
    <div className="zm-lokalne">
      {['Śródmieście', 'Wola', 'Mokotów', 'Ursynów', 'Wilanów', 'Białołęka', 'Praga'].map((n, i) => <span key={n} style={s({ i })}>{n}</span>)}
      <code>LocalBusiness</code>
    </div>
  ),
  uklad: (k, t) => (
    <div className="zm-uklad">{ile(6).map((i) => <i key={i} style={s({ i, r: [-9, 7, -5, 11, -8, 6][i], x: [14, -18, 22, -10, 16, -20][i], y: [10, -6, 18, -16, -8, 12][i] })}>{t.uklad[i]}</i>)}</div>
  ),
  kody: (k, t) => (
    <div className="zm-lista zm-kody">
      {['404', '301', '500'].map((kod, i) => (
        <div key={kod} className="zm-wiersz" style={s({ i })}><span className="zm-tekst">{t.kody[i]}</span><b><span className="zm-a">{kod}</span><span className="zm-b">200</span></b></div>
      ))}
    </div>
  ),
  intencje: (k, t) => (
    <div className="zm-intencje">
      {ile(6).map((i) => <i key={i} style={s({ i, dx: [70, -30, -150, 90, 10, -100][i], dy: [8, 40, 60, -90, 20, -50][i], x1: (i % 3) * 34, y1: Math.floor(i / 3) * 23 + 24 })}>{t.frazy[i]}</i>)}
      {t.grupy.map((x, i) => <b key={x} style={s({ i })}>{x}</b>)}
    </div>
  ),
  headless: (k, t) => (
    <div className="zm-headless">
      <div className="zm-strona"><span>Next.js</span><span>{t.tytul.split(',')[0].split(' in ')[0]}</span></div>
      <span className="zm-drut"><u /></span>
      <div className="zm-baza"><i /><i>CMS</i><i /></div>
      <b>✓</b>
      <code>Headless</code>
    </div>
  ),
  warstwy: () => (
    <div className="zm-warstwy">{['Google', 'Schema.org', 'LCP'].map((n, i) => <div key={n} style={s({ i })}>{n}</div>)}</div>
  ),
};

export default function R12Przedmiot({ rodzaj, aktywny = true }) {
  const jezyk = useLocale();
  const [przed, po, przyklad] = NAPISY[jezyk] || NAPISY.en;
  const [stan, setStan] = useState(false);
  const ref = useRef(null);
  const ruszyl = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !aktywny || ruszyl.current) return undefined;
    let zegar;
    const o = new IntersectionObserver(([w]) => {
      clearTimeout(zegar);
      if (w.isIntersecting) zegar = setTimeout(() => { ruszyl.current = true; setStan(true); o.disconnect(); }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 800);
    }, { threshold: 0.7 });
    o.observe(el);
    return () => { clearTimeout(zegar); o.disconnect(); };
  }, [aktywny]);

  const ustaw = (v) => { ruszyl.current = true; setStan(v); };
  const rysuj = RYSUNKI[rodzaj];
  if (!rysuj) return null;

  return (
    <div className="zm" data-po={stan ? '' : undefined} ref={ref} data-bez-wejscia="">
      <div className={`zm-scena zm-scena--${rodzaj}`} aria-hidden="true" onClick={() => ustaw(!stan)}>{rysuj(jezyk === 'en' ? '.' : ',', SLOWA[jezyk] || SLOWA.en)}</div>
      <div className="zm-dol">
        <div className="zm-wybor" role="group">
          <button type="button" aria-pressed={!stan} onClick={() => ustaw(false)}>{przed}</button>
          <button type="button" aria-pressed={stan} onClick={() => ustaw(true)}>{po}</button>
        </div>
        <span className="zm-przyklad">{przyklad}</span>
      </div>
    </div>
  );
}
