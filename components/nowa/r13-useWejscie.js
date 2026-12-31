import { useEffect, useRef } from 'react';

// Jednorazowe wejście rysunku. Gdy leży pod ekranem, dostaje data-faza="czeka", a po wejściu w okno "gra".
// Bez JS, przy „ogranicz ruch” i gdy rysunek od razu widać, atrybutu nie ma, więc stoi stan końcowy.
export default function useWejscie(prog = 0.4) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return undefined;
    el.dataset.faza = 'czeka';
    const o = new IntersectionObserver(([w]) => {
      if (!w.isIntersecting) return;
      el.dataset.faza = 'gra';
      o.disconnect();
    }, { threshold: prog });
    o.observe(el);
    return () => o.disconnect();
  }, [prog]);
  return ref;
}
