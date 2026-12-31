// Wiersze (30.12.2026, runda 12): lista cech, wartości albo zasad jako płaskie zaokrąglone pola z jednym przedmiotem
// (figurą) na polu. Układ zależy od liczby pozycji i szerokości miejsca (container query), a kolory pól od tła sekcji.
// pozycje = [{ tytul, tresc, figura? }]; Tytul = znacznik nagłówka (domyślnie h3).
import Figura from './Figura';
import './Wiersze.css';

export default function Wiersze({ pozycje, Tytul = 'h3', className = '' }) {
  const zFigura = pozycje.some((p) => p.figura);
  return (
    <div className="wiersze-miejsce">
    <ul className={`wiersze wiersze--pola ${zFigura ? 'wiersze--figury' : ''} ${className}`.trim()} data-ile={Math.min(pozycje.length, 7)}>
      {pozycje.map((p, i) => (
        <li key={i} className="wiersz" data-w-oknie="">
          {p.figura && <div className="karta-figura wiersz-figura"><Figura nazwa={p.figura} /></div>}
          <Tytul className={`wiersz-tytul${String(p.tytul).length > 50 ? ' h-dlugi' : ''}`}>{p.tytul}</Tytul>
          <div className="wiersz-tresc">{typeof p.tresc === 'string' ? <p>{p.tresc}</p> : p.tresc}</div>
        </li>
      ))}
    </ul>
    </div>
  );
}
