'use client';

// Wiersz rozwijający blok formularza albo karty (25.12.2026, runda 7; wzór: components/ZakresPakietu.jsx).
// Treść jest zawsze w HTML: pola w środku wysyłają się z formularzem także wtedy, gdy blok jest zwinięty
// (chowa go tylko CSS, display: none nie usuwa pól z FormData). Kiedy blok się zwija, decyduje wariant
// (reguły w app/r7-narzedzia.css):
//   zawsze   zwinięty na każdej szerokości,
//   telefon  zwinięty do 699 px, wyżej zwykły blok bez przycisku,
//   pola     zwinięty do 640 px, wyżej dzieci są komórkami siatki formularza (display: contents).
// Wpisanie czegokolwiek do zwiniętego bloku (np. autouzupełnianie przeglądarki) rozwija go, żeby żadna
// wartość nie poszła z formularzem bez wiedzy użytkownika.
//   <Rozwin etykieta="Ustawienia audytu">…</Rozwin>
//   <Rozwin wariant="pola" etykieta="…" otwarte={wiecej} onZmiana={setWiecej}>…</Rozwin>
import { useId, useState } from 'react';

export default function Rozwin({ etykieta, wariant = 'zawsze', otwarte, onZmiana, className = '', children }) {
  const id = useId();
  const [wlasne, setWlasne] = useState(false);
  const sterowany = otwarte !== undefined;
  const stan = sterowany ? Boolean(otwarte) : wlasne;
  const ustaw = (v) => {
    if (!sterowany) setWlasne(v);
    onZmiana?.(v);
  };
  return (
    <div className={`narz-rozwin narz-rozwin--${wariant}${className ? ` ${className}` : ''}`} data-otwarte={stan ? '' : undefined}>
      <button type="button" className="narz-rozwin-przycisk" aria-expanded={stan} aria-controls={id} onClick={() => ustaw(!stan)}>
        <span>{etykieta}</span>
        <span aria-hidden="true" className="narz-rozwin-znak" />
      </button>
      <div id={id} className="narz-rozwin-tresc" onInput={stan ? undefined : () => ustaw(true)}>{children}</div>
    </div>
  );
}
