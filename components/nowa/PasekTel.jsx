'use client';

// Telefon (<768 px): po pierwszym ekranie na dole karta „połączenie przychodzące”: „Wyceń projekt” i słuchawka.
// Chowa się nad formularzem kontaktu i stopką, a przy banerze zgody robi to CSS (naglowek.css).
// Teksty i data-cta z components/PasekCtaMobile.jsx.
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';
import { hash, sectionId } from '@/lib/anchors';
import { TELEFON } from './useMenu';
import Ikona from './Ikony';
import './naglowek.css';

export default function PasekTel() {
  const lang = useLocale();
  const sciezka = usePathname();
  const [poEkranie, setPoEkranie] = useState(false);
  const [nadKontaktem, setNadKontaktem] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('hero');
    const sprawdz = () => setPoEkranie(hero ? hero.getBoundingClientRect().bottom < 80 : window.scrollY > window.innerHeight * 0.6);
    sprawdz();
    window.addEventListener('scroll', sprawdz, { passive: true });
    window.addEventListener('resize', sprawdz);

    const cele = [document.getElementById(sectionId('kontakt', lang)), document.querySelector('footer.st')].filter(Boolean);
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
  const widoczny = poEkranie && !nadKontaktem;

  return (
    <div className="pt" data-widoczny={widoczny ? '' : undefined} inert={!widoczny}>
      <a href={hash('kontakt', lang)} className="pt-wycena" data-cta="sticky_mobile_quote">
        {t('Wyceń projekt', 'Get a quote', 'Angebot anfragen')}
        <Ikona nazwa="strzalka" />
      </a>
      <a href={`tel:${TELEFON}`} className="pt-tel" data-cta="sticky_mobile_call" aria-label={t('Zadzwoń', 'Call us', 'Anrufen')}>
        <Ikona nazwa="sluchawka" />
      </a>
    </div>
  );
}
