'use client';

// Porównanie pakietów na stronach DE: wybór przesuwa zaznaczenie, a kwota i zakres przenikają się w tym samym miejscu.
// pozycje = [{ id, nazwa, kwota, okres, dopisek, opis }]. Wszystkie panele zostają w HTML.
import { useState } from 'react';
import Opcje from './Opcje';
import './Cennik.css';

export default function WyborPakietu({ pozycje, opis, start = 0, lang = 'de' }) {
  const [wybor, setWybor] = useState(pozycje[start].id);
  return (
    <div className="cn-wybor" lang={lang}>
      <Opcje opis={opis} opcje={pozycje} wybor={wybor} onZmiana={setWybor} />
      <div className="cn-scena" aria-live="polite">
        {pozycje.map((p) => (
          <div key={p.id} className="cn-panel" data-aktywny={p.id === wybor ? '' : undefined} inert={p.id !== wybor}>
            <p className="cn-panel-nazwa">{p.nazwa}</p>
            <p className="cn-kwota">
              <span className="cn-liczba">{p.kwota}</span>{' '}
              <span className="cn-okres">{p.okres}</span>
            </p>
            {p.dopisek && <p className="cn-dopisek">{p.dopisek}</p>}
            <p className="cn-panel-opis">{p.opis}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
