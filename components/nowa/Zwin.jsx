'use client';

import { useEffect, useRef } from 'react';

// <details> otwarte w HTML (roboty, brak JS, komputer), zwijane przy starcie poniżej podanej szerokości.
export default function Zwin({ do: granica = 999, children, ...reszta }) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia(`(max-width: ${(granica + 0.98) / 16}em)`).matches) ref.current?.removeAttribute('open');
  }, [granica]);
  return <details ref={ref} open {...reszta}>{children}</details>;
}
