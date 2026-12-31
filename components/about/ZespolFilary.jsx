// Zespół: cztery równe pola, po jednym na dziedzinę. Najpierw kto i czym się zajmuje, potem co robi w projekcie klienta.
// osoby = [{ nazwa, rola, cel, lead?, tresc, zadania, figura }], naglowek = podpis nad listą zadań.
import Figura from '../Figura';
import './om.css';

const MOTYWY = ['noc', 'brzoskwinia', 'pomarancz', 'papier'];

export default function ZespolFilary({ osoby, naglowek }) {
  return (
    <ul className="om-zespol">
      {osoby.map((o, i) => (
        <li key={o.nazwa} className={`om-dzial om-dzial--${MOTYWY[i % 4]}`} data-motyw={MOTYWY[i % 4]} data-w-oknie="">
          <div className="om-dzial-glowa">
            <div>
              <h3>{o.nazwa}</h3>
              <p className="om-dzial-rola">{o.rola.replaceAll(' • ', '\u00a0• ')}</p>
            </div>
            <Figura nazwa={o.figura} motyw={MOTYWY[i % 4]} />
          </div>
          <p className="om-dzial-opis">{o.lead && <strong>{o.lead} </strong>}{o.tresc}</p>
          <div className="om-dzial-zadania">
            <p>{naglowek}</p>
            <ul>{o.zadania.map((z) => <li key={z}>{z}</li>)}</ul>
          </div>
          <p className="om-dzial-cel">{o.cel}</p>
        </li>
      ))}
    </ul>
  );
}
