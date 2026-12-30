// Wiersze (30.12.2026, runda 9): lista cech, wartości albo zasad jako duże wiersze zamiast siatki jednakowych pudełek.
// Tytuł po lewej, treść po prawej, opcjonalnie figura. Linia nad wierszem rysuje się przy wejściu w okno.
// pozycje = [{ tytul, tresc, figura? }]; Tytul = znacznik nagłówka (domyślnie h3).
import Figura from './Figura';
import './Wiersze.css';

export default function Wiersze({ pozycje, Tytul = 'h3', className = '' }) {
  const zFigura = pozycje.some((p) => p.figura);
  return (
    <ul className={`wiersze ${zFigura ? 'wiersze--figury' : ''} ${className}`.trim()}>
      {pozycje.map((p, i) => (
        <li key={i} className="wiersz" data-w-oknie="">
          {p.figura && <div className="karta-figura wiersz-figura"><Figura nazwa={p.figura} /></div>}
          <Tytul className="wiersz-tytul">{p.tytul}</Tytul>
          <div className="wiersz-tresc">{typeof p.tresc === 'string' ? <p>{p.tresc}</p> : p.tresc}</div>
        </li>
      ))}
    </ul>
  );
}
