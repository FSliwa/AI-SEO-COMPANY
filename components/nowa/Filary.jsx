// Cztery filary jako słupki wykresu: stykają się, rosną od lewej do prawej i wyrastają przy przewijaniu.
// Na telefonie to pasy od lewej krawędzi, każdy szerszy od poprzedniego. Teksty: lib/nowa/uslugaPozycjonowanie.js.
import './filary.css';
import { FILARY } from '@/lib/nowa/uslugaPozycjonowanie';
import Tytul from './Tytul';

const BARWY = ['brzoskwinia', 'pomarancz', 'czarne', 'pomarancz'];
// Zakres liczb nie łamie się na łączniku.
const razem = (t) => t.split(/(\d+-\d+)/).map((cz, i) => (i % 2 ? <span key={i} className="uf-razem">{cz}</span> : cz));

export default function Filary({ lang }) {
  const t = FILARY[lang] ?? FILARY.en;
  return (
    <section className="uf pole-biale">
      <div className="szer uf-gora">
        <Tytul nad={t.nad}>{t.tytul}</Tytul>
        <p className="wstep">{t.wstep}</p>
      </div>
      <ul className="uf-slupki">
        {t.pola.map((p, i) => (
          <li key={p.nazwa} className={`uf-slupek pole-${BARWY[i]}`} style={{ '--nr': i }}>
            <div className="uf-szczyt">
              <p className="uf-nazwa">{p.nazwa}</p>
              <p className="uf-etykieta">{p.etykieta}</p>
            </div>
            <div className="uf-spod">
              <h3>{p.h3}</h3>
              <p className="uf-opis">{razem(p.opis)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
