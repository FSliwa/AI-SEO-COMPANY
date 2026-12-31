// Zasady jako kafle: dwa duże i trzy mniejsze, hasło jako główny element (runda 12).
import './om.css';

const MOTYWY = ['noc', 'pomarancz', 'brzoskwinia', 'papier', 'brzoskwinia'];

export default function Zasady({ pozycje, Tytul = 'h3' }) {
  return (
    <ul className="r12-zasady">
      {pozycje.map((p, i) => (
        <li key={p.tytul} className="r12s-kafel" data-motyw={MOTYWY[i % 5]}>
          <p className="r12s-haslo">
            {p.haslo && <span className="r12-haslo-duze">{p.haslo}</span>}
            <span className="r12-haslo-opis">{p.etykieta}</span>
          </p>
          <div>
            <Tytul className="r12-kafel-tytul">{p.tytul}</Tytul>
            <p className="r12-kafel-tresc">{p.tresc}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
