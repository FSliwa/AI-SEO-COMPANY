'use client';

import { useId, useState } from 'react';
import { useLocale } from 'next-intl';
import { Reveal } from './ScrollReveal';
import Dwuton from './Dwuton';
import { Link } from '../i18n/routing';
import { panelDemoUrl } from '@/lib/panel';
import { PANEL_WARSTWY } from '@/lib/panelShowcaseDane';

// Ikony kart perlowych po prawej (20x20 pod pojemnik 42x42) - kolejnosc jak w `items`.
const IKONY_KART = [
  <svg key="a" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3v18h18" /><path d="M7 15l4-4 3 3 6-7" /><path d="M16 7h4v4" /></svg>,
  <svg key="b" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></svg>,
  <svg key="c" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M8.5 12.5l2.5 2.5 5-5.5" /></svg>,
];

// Ikony paskow okien Apple Liquid Glass (15x15 pod pojemnik 28x28).
const IKONY_OKIEN = [
  <svg key="w0" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3v18h18" /><path d="M7 15l4-4 3 3 6-7" /></svg>,
  <svg key="w1" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></svg>,
  <svg key="w2" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M8.5 12.5l2.5 2.5 4.5-5" /></svg>,
];

export default function PanelShowcase({ locale: propLocale }) {
  const ctxLocale = useLocale();
  const rawLocale = propLocale || ctxLocale;
  const lang = rawLocale === 'de' ? 'de' : rawLocale === 'en' ? 'en' : 'pl';
  const t = PANEL_WARSTWY[lang];

  const uid = useId().replace(/:/g, '');
  const [aktywna, setAktywna] = useState(0);

  const renderujCialoOkna = (indeks) => {
    if (indeks === 0) {
      const p = t.widoki.przeglad;
      return (
        <div className="panel-lg-cialo">
          <div className="panel-lg-metryka-karta">
            <div className="panel-lg-metryka-gora">
              <div className="panel-lg-metryka-lewa">
                <span className="panel-lg-liczba">{p.liczba}</span>
                <span className="panel-lg-cel">{p.cel}</span>
              </div>
              <div className="panel-lg-wykres">
                <svg width="168" height="44" viewBox="0 0 168 44" fill="none" aria-hidden="true">
                  <path
                    d="M6 36 C42 34, 76 27, 114 19 C136 14, 150 10, 162 7 L162 40 L6 40 Z"
                    fill="#FBE6DD"
                    fillOpacity="0.88"
                  />
                  <path
                    d="M6 36 C42 34, 76 27, 114 19 C136 14, 150 10, 162 7"
                    stroke="#E1532C"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <circle cx="162" cy="7" r="4" fill="#E1532C" />
                </svg>
              </div>
            </div>
          </div>

          <div className="panel-lg-submetryki">
            {p.kafelki.map((k) => (
              <div key={k.wartosc} className="panel-lg-subkarta">
                <span className="panel-lg-subkarta-wartosc">{k.wartosc}</span>
                <span className="panel-lg-subkarta-opis">{k.opis}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (indeks === 1) {
      return (
        <div className="panel-lg-cialo">
          {t.widoki.zmiany.map((z) => (
            <div key={z.tytul} className="panel-lg-wiersz">
              <span className="panel-lg-wiersz-tytul">{z.tytul}</span>
              <span className="panel-lg-wiersz-opis">{z.opis}</span>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="panel-lg-cialo">
        {t.widoki.akceptacje.map((a) => (
          <div key={a.tytul} className={`panel-lg-akceptacja${a.glowny ? ' is-primary' : ''}`}>
            <div className="panel-lg-akceptacja-tekst">
              <span className="panel-lg-wiersz-tytul">{a.tytul}</span>
              <span className="panel-lg-wiersz-opis">{a.opis}</span>
            </div>
            <span className={`panel-lg-akceptacja-btn${a.glowny ? ' is-primary' : ''}`}>
              {a.przycisk}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <section className="panel-showcase cursor-light w-ciemne" id={t.idSekcji}>
      <div className="container pk-uklad">
        <Reveal className="section-header pk-tekst">
          <div className="section-tag">
            <span className="asterisk">✳</span> {t.tag}
            <span aria-hidden="true" data-lastmod="pomin">{t.tagSufiks}</span>
          </div>
          <h2><Dwuton tekst={t.h2} /></h2>
          <p>{t.lead}</p>
          <div className="pk-akcje">
            <a href={panelDemoUrl(lang)} className="w-przycisk w-przycisk--glowny" data-cta="home_panel_demo">
              <span>{t.ctaDemo}</span> <span aria-hidden="true">→</span>
            </a>
            <Link href="/panel-klienta" className="w-przycisk w-przycisk--obrys" data-cta="home_panel_page">
              {t.ctaStrona}
            </Link>
          </div>
          <p className="pk-zaufanie">{t.zaufanie}</p>
        </Reveal>

        {/* 24.12.2026 (runda 6): jedno płaskie, czytelne okno zamiast pochylonego stosu z tekstem 10 px i dwoma
            dymkami, które go zasłaniały. Trzy karty niżej przełączają okno, więc temat pada raz, nie trzy razy. */}
        <div className="pk-okno sklada" data-w-oknie="" id={`${uid}-okno`} role="group" aria-label={t.ariaStos} data-lastmod="pomin">
          {/* Wszystkie trzy widoki są w HTML, widać tylko wybrany. */}
          {t.items.map((it, i) => (
            <div key={it.nr} className="pk-widok" hidden={i !== aktywna}>
              <div className="pk-okno-nagl">
                <span className="pk-okno-ikona">{IKONY_OKIEN[i]}</span>
                <div className="pk-okno-info">
                  <span className="pk-okno-tytul">{it.oknoTytul}</span>
                  <span className="pk-okno-podtytul">{it.oknoPodtytul}</span>
                </div>
                <span className="pk-okno-plakietka">{it.oknoPlakietka}</span>
              </div>
              <div className="pk-okno-tresc">{renderujCialoOkna(i)}</div>
            </div>
          ))}
        </div>

        <div className="pk-zakladki">
          {t.items.map((it, i) => (
            <div key={it.nr} className="pk-zakladka" data-aktywna={aktywna === i ? '' : undefined}>
              <span className="pk-zakladka-ikona">{IKONY_KART[i]}</span>
              <span className="pk-zakladka-kicker" aria-hidden="true" data-lastmod="pomin">{it.kartaTag}</span>
              {/* Przycisk obejmuje całą kartę przez ::after, a nagłówek h3 zostaje w strukturze strony. */}
              <h3>
                <button type="button" aria-pressed={aktywna === i} aria-controls={`${uid}-okno`} onClick={() => setAktywna(i)}>
                  {it.title}
                </button>
              </h3>
              <p>{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
