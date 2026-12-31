'use client';

// Po pierwszym ekranie na dole karta „połączenie przychodzące”: „Wyceń projekt” i słuchawka. Telefon: cała szerokość,
// tablet: prawy dolny róg. Od 1180 px karty nie ma, bo przycisk stoi w nagłówku (naglowek.css).
// Chowa się nad cennikiem i tabelami cen (nie zasłania cen, pakiety mają własne przyciski), formularzem kontaktu i stopką, a przy banerze zgody robi to CSS (naglowek.css).
// Teksty i data-cta z components/PasekCtaMobile.jsx.
import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { usePathname } from '@/i18n/routing';
import { hash, sectionId, bezFormularza } from '@/lib/anchors';
import { TELEFON } from './useMenu';
import Ikona from './Ikony';
import './naglowek.css';

export default function PasekTel() {
  const lang = useLocale();
  const sciezka = usePathname();
  const [poEkranie, setPoEkranie] = useState(false);
  const [nadKontaktem, setNadKontaktem] = useState(false);
  const [naNaglowku, setNaNaglowku] = useState(false);
  const karta = useRef(null);

  // Karta nie wchodzi na nagłówki: gdy tekst H1-H3 trafia pod jej miejsce, chowa się.
  // offsetTop i offsetLeft dają stałe miejsce karty, także gdy jest schowana przesunięciem.
  useEffect(() => {
    let klatka = 0;
    const licz = () => {
      klatka = 0;
      const el = karta.current;
      if (!el || !el.offsetWidth) return;
      const l = el.offsetLeft;
      const g = el.offsetTop - 8;
      const p = l + el.offsetWidth;
      const d = g + el.offsetHeight + 16;
      const zakres = document.createRange();
      setNaNaglowku([...document.querySelectorAll('main h1, main h2, main h3')].some((h) => {
        const b = h.getBoundingClientRect();
        if (b.width < 2 || b.bottom <= g || b.top >= d) return false;
        zakres.selectNodeContents(h);
        return [...zakres.getClientRects()].some((r) => r.right > l && r.left < p && r.bottom > g && r.top < d);
      }));
    };
    const popros = () => { if (!klatka) klatka = requestAnimationFrame(licz); };
    popros();
    // Obrazy i pisma doczytują się bez przewijania i przesuwają nagłówki.
    const ro = new ResizeObserver(popros);
    ro.observe(document.body);
    window.addEventListener('scroll', popros, { passive: true });
    window.addEventListener('resize', popros);
    return () => {
      cancelAnimationFrame(klatka);
      ro.disconnect();
      window.removeEventListener('scroll', popros);
      window.removeEventListener('resize', popros);
    };
  }, [sciezka]);

  useEffect(() => {
    const hero = document.getElementById('hero');
    const sprawdz = () => setPoEkranie(hero ? hero.getBoundingClientRect().bottom < 80 : window.scrollY > window.innerHeight * 0.6);
    sprawdz();
    window.addEventListener('scroll', sprawdz, { passive: true });
    window.addEventListener('resize', sprawdz);

    const cele = [document.getElementById(sectionId('kontakt', lang)), ...document.querySelectorAll('.nc, .cn-dobor, .rc-paczka, .rc-tabela, .rc-de'), document.querySelector('footer.st')].filter(Boolean);
    const widoczne = new Set();
    const o = new IntersectionObserver((wpisy) => {
      for (const w of wpisy) {
        if (w.isIntersecting) widoczne.add(w.target);
        else widoczne.delete(w.target);
      }
      setNadKontaktem(widoczne.size > 0);
    });
    cele.forEach((c) => o.observe(c));
    return () => {
      window.removeEventListener('scroll', sprawdz);
      window.removeEventListener('resize', sprawdz);
      o.disconnect();
    };
  }, [lang, sciezka]);

  const t = (pl, en, de) => (lang === 'de' ? de : lang === 'en' ? en : pl);
  const widoczny = poEkranie && !nadKontaktem && !naNaglowku;
  // Strony prawne nie mają formularza: przycisk prowadzi do formularza na stronie głównej.
  const cel = bezFormularza(sciezka) ? (lang === 'pl' ? '/#kontakt' : lang === 'de' ? '/de#kontakt' : '/en#contact') : hash('kontakt', lang);

  return (
    <div data-lastmod="pomin" ref={karta} className="pt" data-widoczny={widoczny ? '' : undefined} inert={!widoczny}>
      <a href={cel} className="pt-wycena" data-cta="sticky_mobile_quote">
        {t('Wyceń projekt', 'Get Proposal', 'Angebot anfragen')}
        <Ikona nazwa="strzalka" />
      </a>
      <a href={`tel:${TELEFON}`} className="pt-tel" data-cta="sticky_mobile_call" aria-label={t('Zadzwoń', 'Call us', 'Anrufen')}>
        <Ikona nazwa="sluchawka" />
      </a>
    </div>
  );
}
