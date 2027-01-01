'use client';

// Lista scenariuszy (runda 12): po lewej tytuły, po prawej stały panel z przedmiotem „przed i po” wybranego.
// Poniżej 900 px ta sama treść działa jak akordeon. Wszystkie opisy są w HTML, pierwszy jest otwarty.
import { useId, useState, useSyncExternalStore } from 'react';
import R12Przedmiot from './R12Przedmiot';
import { rodzajPrzedmiotu } from './R12Rodzaj';
import './Scenariusze.css';

const nic = () => () => {};

// pozycje = [{ klucz, tytul (węzeł), szukaj (tekst), tag, tresc (węzeł) }]
export default function R12Scenariusze({ pozycje }) {
  const [otwarty, setOtwarty] = useState(0);
  const id = useId();
  // inert dopiero w przeglądarce: w HTML z serwera (i bez JS) żaden opis nie jest wyłączony.
  const zywy = useSyncExternalStore(nic, () => true, () => false);

  // Telefon (akordeon): zwinięcie wiersza wyżej nie może wypchnąć wybranego nagłówka poza ekran.
  const wybierz = (i) => {
    setOtwarty(i);
    if (window.matchMedia('(min-width: 56.25em)').matches) return;
    setTimeout(() => {
      const g = document.getElementById(`${id}g${i}`)?.closest('.sc-glowa');
      if (g && g.getBoundingClientRect().top < 72) g.scrollIntoView({ block: 'start' });
    }, 520);
  };

  const klawisz = (e) => {
    const k = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!k) return;
    e.preventDefault();
    const n = (otwarty + k + pozycje.length) % pozycje.length;
    setOtwarty(n);
    document.getElementById(`${id}g${n}`)?.focus();
  };

  return (
    <div className="sc" style={{ '--ile': pozycje.length }} data-bez-wejscia="">
      {pozycje.map((p, i) => {
        const jest = otwarty === i;
        return (
          <article key={p.klucz} className="sc-poz" data-otwarty={jest ? '' : undefined}>
            {/* Rodzaj stoi obok nagłówka, nie w nim; klik w całe pole obsługuje przycisk (::after). */}
            <div className="sc-glowa" style={{ gridRow: i + 1 }}>
              <h3>
                <button type="button" id={`${id}g${i}`} aria-expanded={jest} aria-controls={`${id}p${i}`} onClick={() => wybierz(i)} onKeyDown={klawisz}>
                  <span className="sc-tytul">{p.tytul}</span>
                </button>
              </h3>
              {p.tag && <p className="sc-tag">{p.tag}</p>}
            </div>
            <div className="sc-zwin" id={`${id}p${i}`}>
              <div className="sc-srodek" inert={zywy && !jest}>
                <div className="sc-panel">
                  <R12Przedmiot rodzaj={rodzajPrzedmiotu(p.szukaj)} aktywny={jest} />
                  <div className="sc-opis">{p.tresc}</div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
