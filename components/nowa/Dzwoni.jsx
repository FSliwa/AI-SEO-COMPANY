'use client';

import { useEffect, useRef } from 'react';

// Gdy blok wejdzie w okno, dostaje klasę .dzwoni: słuchawka w środku dzwoni trzy razy (animacja w nowa.css).
export default function Dzwoni({ children, ...reszta }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const widz = new IntersectionObserver(([w]) => {
      if (!w.isIntersecting) return;
      el.classList.add('dzwoni');
      widz.disconnect();
    }, { threshold: 0.7 });
    widz.observe(el);
    return () => widz.disconnect();
  }, []);
  return <div ref={ref} {...reszta}>{children}</div>;
}
