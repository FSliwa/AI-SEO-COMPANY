'use client';

// Runda 13: trzy pakiety obok siebie (dane z tabeli „Leistungen und Preise”). Kropki, kartki i ogniwa to policzalne
// Keywords, Inhalte i Links; zakładka przesuwa pomarańczowy słup na wybrany pakiet. Ceny widać zawsze.
import { useRef, useState } from 'react';
import useZnacznik from '@/components/nowa/useZnacznik';
import useWejscie from '@/components/nowa/r13-useWejscie';
import '@/app/r13/cennik.css';

const MIARY = [['Keywords', 20, 50, 'kropka'], ['Inhalte', 2, 4, 'kartka'], ['Links', 2, 4, 'ogniwo']];

export default function PaketeDe({ pakete }) {
  const [wybor, setWybor] = useState(1);
  const ref = useRef(null);
  const wejscie = useWejscie(0.3);
  useZnacznik(ref, wybor);
  const klawisz = (e) => {
    const krok = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!krok) return;
    e.preventDefault();
    const n = (wybor + krok + pakete.length) % pakete.length;
    setWybor(n);
    ref.current.querySelectorAll('[role="tab"]')[n].focus();
  };
  return (
    <div className="rc-de" ref={wejscie} data-bez-wejscia="">
      <div className="rc-de-pole" ref={ref} data-wybor={wybor}>
        <span className="rc-de-slup" aria-hidden="true" />
        <div className="rc-de-karty" role="tablist" aria-label="Paket wählen" onKeyDown={klawisz}>
          {pakete.map((p, i) => (
            <button
              key={p.name} type="button" role="tab" id={`rc-de-t${i}`} aria-controls={`rc-de-p${i}`}
              aria-selected={wybor === i} tabIndex={wybor === i ? 0 : -1} onClick={() => setWybor(i)}
            >
              <span className="rc-de-name">{p.name}</span>{' '}
              <span className="rc-de-preis">{p.preis}</span>{' '}
              <span className="rc-de-netto">netto / Monat</span>
            </button>
          ))}
        </div>
        <div className="rc-de-miary" aria-hidden="true">
          {MIARY.map(([nazwa, a, b, znak]) => (
            <div key={nazwa} className={`rc-de-miara rc-de-miara--${znak}`}>
              <span className="rc-de-nazwa">{nazwa}</span>
              {[a, b].map((ile, k) => (
                <div key={k} className="rc-de-slupek" data-k={k} onClick={() => setWybor(k)}>
                  <strong>{ile}</strong>
                  <i>{Array.from({ length: ile }, (_, n) => <b key={n} style={{ '--i': n }} />)}</i>
                </div>
              ))}
            </div>
          ))}
          <div className="rc-de-strona" data-k="2" onClick={() => setWybor(2)}>
            <svg viewBox="0 0 120 104" focusable="false">
              <rect className="rc-de-okno" x="2" y="2" width="116" height="100" rx="14" />
              <path className="rc-de-belka" d="M2 26V16A14 14 0 0 1 16 2h88a14 14 0 0 1 14 14v10z" />
              <path className="rc-de-plus" d="M60 44v40M40 64h40" />
            </svg>
            <span>neue Website</span>
            <span>vollständige SEO-Betreuung</span>
          </div>
        </div>
        <div className="rc-de-umfang">
          {pakete.map((p, i) => (
            <p key={p.name} id={`rc-de-p${i}`} role="tabpanel" aria-labelledby={`rc-de-t${i}`} data-akt={wybor === i ? '' : undefined}>
              <b>{p.name}:</b> {p.umfang}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
