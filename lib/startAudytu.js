'use client';

// Adres wpisany w pasku na stronie głównej trafia do darmowego audytu i od razu go uruchamia (24.12.2026).
// Idzie przez sessionStorage, a nie przez ?url=: sam link z parametrem nadal tylko wypełnia pole, więc
// cudzy odnośnik nie zużyje dziennego limitu audytów.
import { useEffect, useRef } from 'react';
import { zachowaniePrzewijania } from './ruch';

const KLUCZ = 'aisc-audyt-adres';
const WAZNE_MS = 60 * 1000;

export function przekazAdresAudytu(adres) {
  try {
    sessionStorage.setItem(KLUCZ, JSON.stringify({ adres, kiedy: Date.now() }));
    return true;
  } catch {
    return false;
  }
}

function odbierzAdresAudytu() {
  try {
    const z = sessionStorage.getItem(KLUCZ);
    sessionStorage.removeItem(KLUCZ);
    const d = z ? JSON.parse(z) : null;
    return d && typeof d.adres === 'string' && Date.now() - d.kiedy < WAZNE_MS ? d.adres : null;
  } catch {
    return null;
  }
}

/** Wypełnia pole przekazanym adresem i wysyła formularz, gdy pole już go zawiera. */
export function useStartAudytu({ adres, ustawAdres, formularz }) {
  const czeka = useRef(null);
  useEffect(() => {
    const a = odbierzAdresAudytu();
    if (!a) return;
    czeka.current = a;
    ustawAdres(a);
    // Tylko raz, po wejściu na stronę narzędzia.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!czeka.current || adres !== czeka.current) return;
    czeka.current = null;
    formularz.current?.requestSubmit();
    // Kroki audytu są pod przyciskiem, czyli poniżej pierwszego ekranu: pokazujemy je od razu.
    setTimeout(() => {
      const kroki = formularz.current?.querySelector('.narz-postep');
      if (!kroki) return;
      kroki.scrollIntoView({ behavior: zachowaniePrzewijania(), block: 'center' });
      // Fokus na krokach: klawiatura i czytnik ekranu wiedzą, że audyt ruszył.
      kroki.tabIndex = -1;
      kroki.focus({ preventScroll: true });
    }, 150);
  }, [adres, formularz]);
}
