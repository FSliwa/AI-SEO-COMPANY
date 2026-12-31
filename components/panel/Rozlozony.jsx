// Cztery warstwy przeglądu w jednym oknie (runda 12): wybrana jest pełna, reszta przygasa.
// Zwykłe radia i CSS, bez JavaScriptu; strzałki na klawiaturze działają same.
import Czesc from './Czesc';
import { daneCzesci } from './czesci';
import './panel.css';

export default function Rozlozony({ lang }) {
  const d = daneCzesci(lang);
  return (
    <section className="rz r12-rz" aria-label={d.tytul} data-lastmod="pomin" data-bez-wejscia="">
      <div className="container">
        <div className="r12-rz-uklad">
        <div className="r12-rz-tekst">
          <p className="r12-rz-tytul">{d.tytul}</p>
          <p className="r12-rz-opis">{d.opis}</p>
          <p className="r12-rz-przyklad">{d.przyklad}</p>
        </div>
        <ul className="r12-rz-stos" data-w-oknie="">
          {[0, 1, 2, 3].map((i) => (
            <li key={i} className="r12-rz-warstwa" style={{ '--i': i }}>
              <input type="radio" name="r12-warstwa" id={`r12-warstwa-${i}`} className="r12-rz-radio" defaultChecked={i === 0} />
              <label htmlFor={`r12-warstwa-${i}`} className="r12-rz-etykieta">{d.etykiety[i]}</label>
              <label htmlFor={`r12-warstwa-${i}`} className={`r12-rz-plat pp-warstwa pp-warstwa--${i}`}><Czesc nr={i} d={d} /></label>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
