'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { wlaczWejscia } from '@/lib/wejscia';
import { dociagnijDoKotwicy, wlaczSkoki } from '@/lib/skok';

/** Wejścia sekcji przy przewijaniu na każdej podstronie. Zasady i role: lib/wejscia.js, style: app/wejscia.css. */
export default function Wejscia() {
  const sciezka = usePathname();

  useEffect(() => wlaczSkoki(), []);
  useEffect(() => dociagnijDoKotwicy(), []);

  useEffect(() => {
    let wylacz = () => {};
    // Dopiero gdy strona skończy pracę: liczenie ról nie może opóźniać pierwszego ekranu.
    const start = () => { wylacz = wlaczWejscia(document.querySelector('main')); };
    const id = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 200);
    return () => {
      if (window.requestIdleCallback) window.cancelIdleCallback(id); else clearTimeout(id);
      wylacz();
    };
  }, [sciezka]);

  return null;
}
