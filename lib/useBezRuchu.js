'use client';

import { useSyncExternalStore } from 'react';

// Ustawienie „ogranicz ruch” (jak w lib/ruch.js) jako hook zgodny z hydratacją: serwer i pierwszy render w przeglądarce dają false,
// prawdziwa wartość wchodzi zaraz potem. useReducedMotion z framer-motion i odczyt matchMedia w useState
// dawały od razu true, więc HTML z serwera się nie zgadzał (React #418 na / , /de, /en i /o-nas).
const ZAPYTANIE = '(prefers-reduced-motion: reduce)';
const sluchajRuchu = (cb) => {
  const mq = window.matchMedia(ZAPYTANIE);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
export function useBezRuchu() {
  return useSyncExternalStore(sluchajRuchu, () => window.matchMedia(ZAPYTANIE).matches, () => false);
}
