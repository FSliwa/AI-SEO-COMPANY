'use client';

// Checklista przejęcia: grupy jako karty z licznikiem, jeden pasek postępu na całość (runda 12).
// Na telefonie grupy się zwijają (pierwsza otwarta), na komputerze wszystkie są rozwinięte. Treść zawsze w HTML.
import { useState, useSyncExternalStore } from 'react';
import './r12.css';

const SZEROKO = '(min-width: 900px)';
const sluchaj = (f) => { const m = window.matchMedia(SZEROKO); m.addEventListener('change', f); return () => m.removeEventListener('change', f); };

export default function R12Checklista({ grupy, lang }) {
  const razem = grupy.reduce((s, g) => s + g.items.length, 0);
  const szeroko = useSyncExternalStore(sluchaj, () => window.matchMedia(SZEROKO).matches, () => false);
  const [odhaczone, setOdhaczone] = useState(() => new Set());
  const [otwarte, setOtwarte] = useState(() => new Set([0]));
  const przelacz = (zbior, ustaw, k) => {
    const n = new Set(zbior);
    if (n.has(k)) n.delete(k); else n.add(k);
    ustaw(n);
  };
  const podpis = lang === 'en' ? 'ticked' : 'odhaczone';
  return (
    <div className="r12-cl" data-bez-wejscia="">
      <div className="r12-cl-postep">
        <p aria-live="polite"><strong>{odhaczone.size}</strong> <span>/ {razem} {podpis}</span></p>
        <div className="r12-cl-tor" aria-hidden="true"><i style={{ scale: `${odhaczone.size / razem} 1` }} /></div>
      </div>
      <div className="r12-cl-grupy">
        {grupy.map((g, gi) => {
          const ile = g.items.filter((i) => odhaczone.has(i)).length;
          return (
            <div key={g.title} className="r12s-grupa" data-otwarta={otwarte.has(gi) ? '' : undefined} data-pelna={ile === g.items.length ? '' : undefined}>
              <div className="r12-grupa-glowa">
                <h3>{szeroko ? g.title : <button type="button" aria-expanded={otwarte.has(gi)} onClick={() => przelacz(otwarte, setOtwarte, gi)}>{g.title}</button>}</h3>
                <span className="r12-grupa-licznik" aria-hidden="true">{ile}/{g.items.length}</span>
              </div>
              <div className="r12s-zwin">
                <ul>
                  {g.items.map((i) => (
                    <li key={i}>
                      <label>
                        <input type="checkbox" checked={odhaczone.has(i)} onChange={() => przelacz(odhaczone, setOdhaczone, i)} />
                        <svg className="r12-ptaszek" viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" rx="6" /><path d="m6.5 12.5 3.8 3.8 7.4-8.2" pathLength="1" /></svg>
                        <span>{i}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
