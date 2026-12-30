'use client';

import { useId, useState } from 'react';

const NAZWA = { pl: 'Zakres pakietu', en: 'What is included', de: 'Leistungsumfang' };

// Lista zakresu pakietu (PL/EN: Pricing.jsx, DE: Preise w UslugiBausteine.jsx). Na telefonie rozwija ją wiersz pod
// przyciskiem (24.12.2026, runda 6: trzy pełne listy zajmowały 4,6 ekranu i nie dało się porównać cen).
// Na komputerze lista jest cała, a punkty są zawsze w HTML.
export default function ZakresPakietu({ lang = 'pl', children }) {
  const id = useId();
  const [otwarte, setOtwarte] = useState(false);
  return (
    <>
      <button type="button" className="pricing-wiecej" aria-expanded={otwarte} aria-controls={id} onClick={() => setOtwarte(!otwarte)}>
        {NAZWA[lang] ?? NAZWA.en}
        <span aria-hidden="true">{otwarte ? '−' : '+'}</span>
      </button>
      <ul id={id} className="pricing-features" lang={lang} data-otwarte={otwarte ? '' : undefined}>{children}</ul>
    </>
  );
}
