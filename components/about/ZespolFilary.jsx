// Zespół: jeden duży i dwa mniejsze pola w różnych barwach, bez karuzeli (30.12.2026, runda 9).
// osoby = [{ nazwa, rola, cel, lead, tresc, obraz?, figura?, dodatek? }]
import Image from 'next/image';
import Figura from '../Figura';
import './om.css';

const MOTYWY = ['noc', 'brzoskwinia', 'pomarancz'];

export default function ZespolFilary({ osoby }) {
  return (
    <ul className="om-zespol">
      {osoby.map((o, i) => (
        <li key={o.nazwa} className={`om-filar om-filar--${MOTYWY[i % 3]}`} data-motyw={MOTYWY[i % 3]} data-w-oknie="">
          <div className="om-filar-obraz">
            {o.obraz
              ? <Image src={o.obraz} alt={o.alt} fill sizes="(min-width: 900px) 50vw, 100vw" />
              : <Figura nazwa={o.figura} motyw={MOTYWY[i % 3]} />}
          </div>
          <div className="om-filar-tekst">
            {o.dodatek && <p className="om-filar-dodatek">{o.dodatek}</p>}
            <h3>{o.nazwa}</h3>
            <p className="om-filar-rola">{o.rola}</p>
            <p className="om-filar-opis">{o.lead && <strong>{o.lead} </strong>}{o.tresc}</p>
            <p className="om-filar-cel">{o.cel}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
