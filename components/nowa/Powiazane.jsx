import './powiazane.css';
import { useId } from 'react';
import { Link } from './Lacze';
import Ikona from './Ikony';

/* Powiązane strony: wielkie odnośniki jeden pod drugim, najechany wiersz staje się pomarańczowym polem.
   - pozycje: [{ href, nazwa, opis }]; href to klucz PL z i18n/routing.js (Link tłumaczy go na EN).
   - id: kotwica nagłówka (np. 'powiazane-uslugi' / 'related-services'). */
export default function Powiazane({ tytul, nad, pozycje, id }) {
  const wlasne = useId();
  const nagl = id ?? `pw${wlasne}`;
  if (!pozycje?.length) return null;
  return (
    <section className="pw pole-biale" aria-labelledby={nagl}>
      <div className="szer">
        <div className="tytul pw-gora">
          {nad && <p className="tytul-nad">{nad}</p>}
          <h2 className="tytul-h" id={nagl}>{tytul}</h2>
        </div>
      </div>
      <ul className="pw-lista">
        {pozycje.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="pw-link">
              <span className="szer pw-wiersz">
                <span className="pw-nazwa">{p.nazwa}</span>
                <span className="pw-opis">{p.opis}</span>
                <span className="pw-kolo"><Ikona nazwa="strzalka" /></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
