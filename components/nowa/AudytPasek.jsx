'use client';

// Gigantyczny pasek wyszukiwarki od lewej krawędzi ekranu: pole darmowego audytu.
// Logika startu przeniesiona 1:1 z components/Results.jsx. Bez JS formularz wysyła GET ?url=.
import { useEffect, useRef } from 'react';
import { przekazAdresAudytu } from '@/lib/startAudytu';
import { track } from '@/lib/track';
import Ikona from './Ikony';

export default function AudytPasek({ href, cta, poleNazwa, polePrzyklad }) {
  const wyslane = useRef(false);
  useEffect(() => {
    // Powrót przyciskiem „wstecz” przywraca stronę z pamięci: pasek ma znów działać.
    const odblokuj = () => { wyslane.current = false; };
    window.addEventListener('pageshow', odblokuj);
    return () => window.removeEventListener('pageshow', odblokuj);
  }, []);
  const sprawdz = (e) => {
    if (wyslane.current) {
      e.preventDefault();
      return;
    }
    const pole = e.currentTarget.elements.url;
    const adres = pole.value.trim();
    if (!adres) {
      e.preventDefault();
      pole.value = '';
      pole.reportValidity();
      return;
    }
    wyslane.current = true;
    track('cta_click', { cta_location: 'results_free_audit', cta_text: cta, page_path: window.location.pathname, link_url: href });
    if (!przekazAdresAudytu(adres)) return;
    e.preventDefault();
    window.location.assign(href);
  };

  return (
    <form className="na-form" action={href} method="get" onSubmit={sprawdz}>
      <div className="na-pasek">
        <span className="na-pole">
          <label htmlFor="results-audyt-url">{poleNazwa}</label>
          <input
            id="results-audyt-url"
            name="url"
            type="text"
            required
            maxLength={300}
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            spellCheck={false}
            placeholder={polePrzyklad}
          />
        </span>
        <button type="submit" id="results-audyt-start" className="na-start"><Ikona nazwa="strzalka" /></button>
      </div>
      {/* Widoczna nazwa przycisku: klik w napis też uruchamia audyt. */}
      <label className="na-nazwa" htmlFor="results-audyt-start">{cta}</label>
    </form>
  );
}
