import './arbeitsweise.css';
import { HOME_VORTEILE } from '@/lib/de/home';
import Tytul from '../Tytul';

// Arbeitsweise (DE): przyklejony nagłówek po lewej, pięć zasad jako duże zdania pod grubymi liniami.
export default function Arbeitsweise() {
  return (
    <section className="d-ar pole-biale sekcja" id="arbeitsweise" lang="de">
      <div className="szer d-ar-uklad">
        <div className="d-ar-bok">
          <div className="d-ar-przyklejone">
            <Tytul
              nad="Arbeitsweise"
              wstep="Wir bauen Lösungen auf Analysedaten und auf dem Wissen darüber, wie Kunden Kaufentscheidungen treffen. Als KI SEO Agentur aus Warschau führen wir SEO, Analytik und Content in einem Team, sodass nichts losgelöst vom Rest optimiert wird."
            >
              Warum <span className="d-ar-nw">AI SEO COMPANY</span>
            </Tytul>
          </div>
        </div>
        <ul className="d-ar-lista">
          {HOME_VORTEILE.map((z) => <li key={z}>{z}</li>)}
        </ul>
      </div>
    </section>
  );
}
