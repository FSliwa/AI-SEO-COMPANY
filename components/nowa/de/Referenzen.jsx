import './referenzen.css';
import Tytul from '../Tytul';
import ReferenzenKafle from './ReferenzenKafle';

const WSTEP = 'Alle Zahlen stammen aus der Google Search Console, der Messzeitraum steht bei jedem Projekt. Verkaufsdaten unserer Kunden veröffentlichen wir nicht, nur die Sichtbarkeit, die Sie selbst nachprüfen können.';

// Referenzen (DE): czarny nagłówek i pola-kafle od krawędzi do krawędzi. klienci = id z lib/de/referenzen.js.
export default function Referenzen({ id = 'portfolio', nad = 'Ergebnisse', tytul = 'Referenzen mit Messwerten', wstep = WSTEP, klienci }) {
  return (
    <section className="d-re" id={id} lang="de">
      <div className="d-re-glowa pole-czarne">
        <div className="szer">
          <Tytul nad={nad} wstep={wstep}>{tytul}</Tytul>
        </div>
      </div>
      <ReferenzenKafle klienci={klienci} />
    </section>
  );
}
