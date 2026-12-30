// Zasady jako wiersze: duże hasło po lewej, tytuł i opis obok (klasy z components/Wiersze.css).
import '../Wiersze.css';
import './om.css';

export default function Zasady({ pozycje, Tytul = 'h3' }) {
  return (
    <ul className="wiersze wiersze--figury om-zasady">
      {pozycje.map((p) => (
        <li key={p.tytul} className="wiersz" data-w-oknie="">
          <div className="om-haslo">
            {p.haslo && <span className="om-haslo-duze">{p.haslo}</span>}
            <span className="om-haslo-opis">{p.etykieta}</span>
          </div>
          <Tytul className="wiersz-tytul">{p.tytul}</Tytul>
          <div className="wiersz-tresc"><p>{p.tresc}</p></div>
        </li>
      ))}
    </ul>
  );
}
