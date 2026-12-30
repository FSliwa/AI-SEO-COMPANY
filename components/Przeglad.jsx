'use client';

// Przegląd funkcji (30.12.2026, runda 9): lista tytułów po lewej, jeden duży kadr po prawej. Kliknięty tytuł rozwija opis,
// a kadr odsłania się w kierunku ruchu po liście. Zastępuje siatkę kilkunastu jednakowych kart ze zrzutami.
// Na telefonie to lista rozwijana, a kadr stoi pod opisem. Wszystkie opisy są w HTML.
// pozycje = [{ id, tytul, tresc, kadr }]; kadr = gotowy element (Image, figura, zrzut).
import { useRef, useState } from 'react';
import './Przeglad.css';

export default function Przeglad({ pozycje, Tytul = 'h3', nazwa }) {
  const [wybrana, setWybrana] = useState(0);
  const [poprzednia, setPoprzednia] = useState(0);
  const lista = useRef(null);
  const wybierz = (i) => { if (i === wybrana) return; setPoprzednia(wybrana); setWybrana(i); };
  // Strzałki góra i dół przechodzą po liście jak w menu.
  const klawisz = (e) => {
    const krok = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!krok) return;
    e.preventDefault();
    const n = (wybrana + krok + pozycje.length) % pozycje.length;
    wybierz(n);
    lista.current?.querySelectorAll('.przeglad-przycisk')[n]?.focus({ preventScroll: true });
  };
  return (
    <div className="przeglad" role="group" aria-label={nazwa}>
      <div className="przeglad-lista" ref={lista} onKeyDown={klawisz}>
        {pozycje.map((p, i) => (
          <div key={p.id ?? i} className="przeglad-poz" data-wybrana={i === wybrana ? '' : undefined}>
            <Tytul className="przeglad-tytul">
              <button type="button" className="przeglad-przycisk" aria-expanded={i === wybrana} onClick={() => wybierz(i)}>{p.tytul}</button>
            </Tytul>
            <div className="przeglad-zwin">
              <div className="przeglad-srodek" inert={i !== wybrana}>
                <div className="przeglad-opis">{typeof p.tresc === 'string' ? <p>{p.tresc}</p> : p.tresc}</div>
              </div>
            </div>
            <div className="przeglad-kadr" data-stan={i === wybrana ? 'jest' : i === poprzednia ? 'byl' : undefined} data-od={wybrana >= poprzednia ? 'dol' : 'gora'} aria-hidden={i !== wybrana}>{p.kadr}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
