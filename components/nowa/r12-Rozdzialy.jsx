import './r12-rozdzialy.css';
import Ikona from './Ikony';
import ScenariuszeMiejsce from './ScenariuszeMiejsce';

// Rozdziały długiego tekstu jako harmonijka: cała treść w HTML, pierwszy otwarty, obok tekstu jeden przedmiot.
export default function Rozdzialy({ nazwa, pozycje, className = '' }) {
  return (
    <div className={`r12-roz ${className}`}>
      {pozycje.map((p, i) => (
        <details key={p.id} className="r12-roz-w" name={nazwa} open={i === 0}>
          <summary className="r12-roz-glowa">
            <h3>{p.tytul}</h3>
            <span className="r12-roz-kolo"><Ikona nazwa="plus" /></span>
          </summary>
          <div className="r12-roz-tresc">
            <div className="r12-czytanie tekst-z-linkami">{p.tresc}</div>
            {p.obiekt}
          </div>
        </details>
      ))}
      <ScenariuszeMiejsce />
    </div>
  );
}
