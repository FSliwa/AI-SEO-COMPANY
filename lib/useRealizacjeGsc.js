'use client';

// Jedno źródło liczb klientów dla kafli pod hero, „Dlaczego my” i „Wybrane realizacje” (24.12.2026).
// Start: dane wkompilowane (lib/startGsc.js, ten sam HTML na serwerze i w przeglądarce), potem
// /api/realizacje-gsc. Zapytanie jest wspólne dla całej strony, więc wszystkie sekcje pokazują to samo okno.
import { useEffect, useState } from 'react';
import { START_GSC } from './startGsc';

let zapytanie = null;

// API pomija klienta, gdy Google nie odda dla niego danych. Taki klient zostaje na danych startowych,
// żeby jeden brak nie wywrócił strony.
function scal(d) {
  const serie = { ...START_GSC.serie };
  const metryki = { ...START_GSC.metryki };
  for (const id of Object.keys(START_GSC.metryki)) {
    if (d.metryki[id] && d.serie[id]?.length) {
      serie[id] = d.serie[id];
      metryki[id] = d.metryki[id];
    }
  }
  return { serie, metryki, wygenerowano: d.wygenerowano };
}

function pobierz() {
  if (!zapytanie) {
    zapytanie = fetch('/api/realizacje-gsc')
      .then((r) => r.json())
      // Gdy API oddaje plik zapasowy starszy niż dane wkompilowane, zostają dane wkompilowane.
      .then((d) => (d?.ok && d.serie && d.metryki && d.wygenerowano >= START_GSC.wygenerowano
        ? scal(d)
        : null))
      .catch(() => { zapytanie = null; return null; });
  }
  return zapytanie;
}

export function useRealizacjeGsc() {
  const [gsc, setGsc] = useState(START_GSC);
  useEffect(() => {
    let aktywny = true;
    pobierz().then((d) => { if (aktywny && d) setGsc(d); });
    return () => { aktywny = false; };
  }, []);
  return gsc;
}
