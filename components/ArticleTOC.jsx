'use client';

import { useState, useCallback, useEffect, useId, useRef, useSyncExternalStore } from 'react';
import { useLocale } from 'next-intl';
import { zachowaniePrzewijania } from '@/lib/ruch';

// Na telefonie rozwinięty spis miał 809 px, czyli cały ekran samych linków przed treścią.
// Do 640 px startuje zwinięty; dopóki użytkownik nie kliknie, stan trzyma CSS (data-wybor w
// app/wyglad.css), więc nic nie skacze przed hydratacją. Linki zostają w HTML.
const TELEFON = '(max-width: 640px)';

export default function ArticleTOC({ items = [], zwinietyDo = TELEFON }) {
  // Derived here rather than passed in: every call site rendered <ArticleTOC items={...} />
  // with no locale, which pinned the heading to Polish on English articles.
  const lang = useLocale();
  const [activeId, setActiveId] = useState('');
  const [wybor, setWybor] = useState(null);
  const sluchaj = useCallback((cb) => { const m = window.matchMedia(zwinietyDo); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb); }, [zwinietyDo]);
  const telefon = useSyncExternalStore(sluchaj, () => window.matchMedia(zwinietyDo).matches, () => false);
  const isOpen = wybor ?? !telefon;
  // id z useId, nie stala: dwa spisy na jednej stronie nie zderza sie w aria-controls.
  const listaId = useId();

  // Bieżący rozdział (runda 9): ostatni nagłówek, który minął jedną trzecią okna. Liczone z położenia,
  // a nie z przecięć, więc zaznaczenie nie gubi się przy szybkim przewijaniu i w długich rozdziałach.
  useEffect(() => {
    let ramka = 0;
    const policz = () => {
      ramka = 0;
      const prog = window.innerHeight * 0.33;
      let biezacy = '';
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= prog) biezacy = id;
      }
      setActiveId(biezacy);
    };
    const zlec = () => { if (!ramka) ramka = requestAnimationFrame(policz); };
    zlec();
    window.addEventListener('scroll', zlec, { passive: true });
    window.addEventListener('resize', zlec);
    return () => { cancelAnimationFrame(ramka); window.removeEventListener('scroll', zlec); window.removeEventListener('resize', zlec); };
  }, [items]);

  // Zaznaczenie przesuwa się pod bieżącą pozycję (jeden element, translate + wysokość).
  const listaRef = useRef(null);
  const znacznikRef = useRef(null);
  useEffect(() => {
    const lista = listaRef.current;
    const znacznik = znacznikRef.current;
    if (!lista || !znacznik) return;
    const link = lista.querySelector('.toc-link[aria-current]');
    if (!link || !isOpen) { znacznik.style.opacity = '0'; return; }
    znacznik.style.opacity = '1';
    znacznik.style.height = `${link.offsetHeight}px`;
    znacznik.style.translate = `0 ${link.offsetTop}px`;
    // W przyklejonym spisie (szeroki ekran) długa lista przewija się sama, tak żeby bieżąca pozycja była widać.
    const nav = lista.closest('.toc');
    if (nav && nav.scrollHeight > nav.clientHeight) {
      const r = link.getBoundingClientRect();
      const n = nav.getBoundingClientRect();
      if (r.top < n.top || r.bottom > n.bottom) nav.scrollTop += r.top - n.top - n.height / 2;
    }
  }, [activeId, isOpen]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: zachowaniePrzewijania(), block: 'start' });
      setActiveId(id);
    }
  };

  // Dostepnosc spisu (05.10.2026). Pomiar na /blog/audyt-techniczny-seo przy
  // 390 i 1440 px: <nav> bez nazwy, przycisk bez aria-expanded i aria-controls,
  // a po zwinieciu wszystkie 10 linkow zostawalo w kolejnosci Tab - pierwszy
  // Tab trafial na niewidoczny link (opacity 0, wysokosc 0) i fokus znikal z
  // ekranu na 11 nacisniec. Nazwa nawigacji jest w jezyku strony, stan
  // przycisku ogloszony, a zwinieta lista dostaje inert (nizej).
  const tocLabel = lang === 'de' ? 'Inhaltsverzeichnis' : lang === 'en' ? 'Table of contents' : 'Spis treści';
  return (
    <nav aria-label={tocLabel} className="toc">
      <button
        type="button"
        className="toc-przycisk"
        aria-expanded={isOpen}
        aria-controls={listaId}
        onClick={() => setWybor(!isOpen)}
      >
        <span className="toc-etykieta">{tocLabel}</span>
        <svg
          className="toc-strzalka"
          aria-hidden="true"
          width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* Rozwijanie przez wiersz siatki 0fr -> 1fr, nie przez max-height.
          Sztywne 600 px ucinalo koniec dluzszego spisu na telefonie: przy
          320 px ostatnie pozycje ("Najczesciej zadawane pytania", "Zrodla")
          byly przyciete i nieosiagalne. Wiersz 1fr ma zawsze wysokosc tresci.
          inert przy zwinietej liscie (05.10.2026): wysokosc 0 i opacity 0
          chowaly linki tylko wizualnie, Tab dalej w nie wchodzil. inert wyjmuje
          je z kolejnosci Tab i z drzewa dostepnosci; React 19 renderuje
          inert="" tylko dla true, wiec rozwiniety spis (stan z SSR) go nie ma. */}
      <div
        id={listaId}
        className="toc-lista"
        data-wybor={wybor === null ? 'brak' : undefined}
        inert={!isOpen}
        style={{
          display: 'grid',
          gridTemplateRows: isOpen ? '1fr' : '0fr',
          transition: 'grid-template-rows var(--r-d-wej) var(--r-ease), opacity var(--r-d-std) var(--r-ease)',
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div style={{ overflow: 'hidden', minHeight: 0 }}>
        <ol className="toc-pozycje" ref={listaRef}>
          <li ref={znacznikRef} className="toc-znacznik" aria-hidden="true" role="presentation" />
          {items.map(({ id, title, label }) => (
            <li key={id}>
              {/* Prawdziwa kotwica, nie <button>: bez href crawler nie widzial
                  powiazania pozycji spisu z sekcja, a bez JavaScriptu spis byl
                  martwy. Plynne przewijanie zostaje w onClick; adres w pasku
                  aktualizuje sie bez skoku przez replaceState. */}
              <a
                href={`#${id}`}
                onClick={(e) => { e.preventDefault(); scrollTo(id); history.replaceState(null, '', `#${id}`); }}
                className="toc-link"
                aria-current={activeId === id ? 'location' : undefined}
              >
                {title || label}
              </a>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </nav>
  );
}
