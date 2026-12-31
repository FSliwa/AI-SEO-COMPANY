// Zespół: osoby z rolą i jednym zdaniem o pracy w projekcie klienta, pod nimi droga tekstu. Dane i zgody: lib/zespol.js.
import Image from 'next/image';
import { zespol } from '@/lib/zespol';
import './om.css';

const MOTYWY = ['noc', 'brzoskwinia', 'pomarancz', 'papier'];

export default function ZespolOsoby({ lang }) {
  const { osoby, droga } = zespol(lang);
  return (
    <>
      <ul className="om-zespol">
        {osoby.map((o, i) => (
          <li key={o.id} className={`om-osoba om-osoba--${MOTYWY[i % 4]}`}>
            {o.zdjecie
              ? <Image className="om-osoba-foto" src={o.zdjecie} alt={o.imie} width={320} height={320} />
              : <span className="om-osoba-foto" aria-hidden="true">{o.inicjaly}</span>}
            <div>
              <h3>{o.imie}</h3>
              <p className="om-osoba-rola">{o.rola}</p>
              <p>{o.opis}</p>
            </div>
          </li>
        ))}
      </ul>
      {droga && (
        <div className="om-droga-tekstu">
          <h3>{droga.tytul}</h3>
          <ol>
            {droga.kroki.map((k, i) => (
              <li key={k.co}><b aria-hidden="true">{i + 1}</b><span>{k.co} <small>{k.kto}</small></span></li>
            ))}
          </ol>
        </div>
      )}
    </>
  );
}
