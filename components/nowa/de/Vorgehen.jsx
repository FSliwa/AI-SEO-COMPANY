import './vorgehen.css';
import Tytul from '../Tytul';
import { naKrzywej, sciezka } from '../krzywa';

// Wysokości kropek (0..1): po jednej na krok i szczyt przy prawej krawędzi. Proces, nie dane.
const WYSOKOSCI = { 3: [0.08, 0.3, 0.62, 1], 4: [0.08, 0.22, 0.44, 0.7, 1] };

// Vorgehen (DE): kroki na jednej rosnącej krzywej; na telefonie pionowo. kroki: [{ kicker, titel, text }].
export default function Vorgehen({ id = 'vorgehen', nad, tytul, wstep, kroki, dol, pole = 'czarne' }) {
  const n = kroki.length;
  const w = WYSOKOSCI[n] ?? Array.from({ length: n + 1 }, (_, i) => 0.08 + 0.92 * (i / n) ** 1.6);
  return (
    <section className={`d-vo pole-${pole}`} id={id} lang="de" style={{ '--n': n, '--od': w[0], '--do': w[n] }}>
      <div className="szer d-vo-glowa">
        <Tytul nad={nad} wstep={wstep}>{tytul}</Tytul>
      </div>
      <div className="d-vo-pas">
        <div className="d-vo-fala" aria-hidden="true">
          <span className="d-vo-lewo" />
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false"><path d={sciezka(w)} /></svg>
          <span className="d-vo-prawo" />
        </div>
        <ol className="d-vo-kroki">
          {kroki.map((k, i) => (
            <li key={k.titel} style={{ '--v': naKrzywej(w, i / n) }}>
              <span className="kropka d-vo-kropka" aria-hidden="true" />
              <p className="d-vo-kiedy">{k.kicker}</p>
              <h3>{k.titel}</h3>
              <p className="d-vo-tekst">{k.text}</p>
            </li>
          ))}
        </ol>
        {dol && <div className="szer d-vo-dol">{dol}</div>}
      </div>
    </section>
  );
}
