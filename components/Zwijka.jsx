'use client';

import { useId, useState } from 'react';

// Wiersz rozwijany tylko na telefonie (24.12.2026, runda 6). Na komputerze to zwykły blok: nagłówek i treść.
// Treść jest zawsze w HTML; na telefonie chowa ją CSS (.zw w app/glowna.css), a przycisk pokazuje.
export default function Zwijka({ naglowek, className = '', children }) {
  const id = useId();
  const [otwarta, setOtwarta] = useState(false);
  return (
    <div className={`zw ${className}`.trim()} data-otwarta={otwarta ? '' : undefined}>
      <div className="zw-glowa">
        <span id={`${id}-n`}>{naglowek}</span>
        <button type="button" className="zw-przycisk" aria-labelledby={`${id}-n`} aria-expanded={otwarta} aria-controls={id} onClick={() => setOtwarta(!otwarta)}>
          <span aria-hidden="true" className="zw-znak" />
        </button>
      </div>
      <div id={id} className="zw-tresc">{children}</div>
    </div>
  );
}
