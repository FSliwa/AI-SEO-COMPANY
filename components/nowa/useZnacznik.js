import { useLayoutEffect } from 'react';

// Znacznik pod wybraną zakładką: zapisuje na kontenerze jej lewą krawędź i szerokość (--zl, --zw), a CSS go przesuwa.
export default function useZnacznik(ref, wybor) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const licz = () => {
      const a = el.querySelector('[aria-selected="true"]');
      if (!a) return;
      el.style.setProperty('--zl', `${a.offsetLeft}px`);
      el.style.setProperty('--zw', a.offsetWidth);
    };
    licz();
    const o = new ResizeObserver(licz);
    o.observe(el);
    return () => o.disconnect();
  }, [ref, wybor]);
}
