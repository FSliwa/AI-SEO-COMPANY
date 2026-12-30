// Widok rozłożony: przy przewijaniu cztery warstwy przeglądu rozsuwają się na podpisane części i wracają do całości.
// Sterowanie samym CSS (view-timeline); bez wsparcia albo przy ograniczonym ruchu stoi złożony, z podpisami obok.
import Czesc from './Czesc';
import { daneCzesci } from './czesci';
import './panel.css';

export default function Rozlozony({ lang }) {
  const d = daneCzesci(lang);
  return (
    <section className="rz" aria-label={d.tytul} data-lastmod="pomin">
      <div className="rz-lepka">
        <div className="container rz-uklad">
          <div className="rz-tekst">
            <p className="rz-tytul">{d.tytul}</p>
            <p className="rz-opis">{d.opis}</p>
            <p className="rz-przyklad">{d.przyklad}</p>
          </div>
          <ul className="rz-stos">
            {[0, 1, 2, 3].map((i) => (
              <li key={i} className="rz-warstwa" style={{ '--i': i }}>
                <span className="rz-etykieta">{d.etykiety[i]}</span>
                <div className={`rz-plat pp-warstwa pp-warstwa--${i}`}><Czesc nr={i} d={d} /></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
