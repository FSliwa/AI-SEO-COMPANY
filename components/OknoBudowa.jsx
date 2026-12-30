// Scena „okno się składa” (30.12.2026, runda 9): okno przykładowej strony składa się z bloków podczas przewijania,
// najpierw jako szara makieta, potem pomarańczowa linia przejeżdża i zostawia gotowy projekt. Obok idą kroki.
// Czysty CSS (animation-timeline: view()), bez JS. Bez wsparcia przeglądarki i przy ograniczonym ruchu widać od razu
// gotowe okno. Rysunek jest ozdobą (aria-hidden), podpis „przykład układu” jest tekstem.
import './OknoBudowa.css';

// [rola, x, y, szerokość, wysokość] w procentach płótna.
const BLOKI = [
  ['logo', 4, 5, 15, 5],
  ['menu', 50, 6, 8, 3],
  ['menu', 61, 6, 8, 3],
  ['menu', 72, 6, 8, 3],
  ['akcja', 83, 3.5, 13, 8],
  ['tytul', 4, 19, 45, 8],
  ['tytul', 4, 29, 35, 8],
  ['wiersz', 4, 42, 40, 3],
  ['wiersz', 4, 48, 31, 3],
  ['akcja', 4, 56, 20, 9],
  ['obraz', 54, 17, 42, 48],
  ['kafel1', 4, 71, 44, 24],
  ['kafel2', 51, 71, 21.5, 24],
  ['kafel3', 74.5, 71, 21.5, 24],
];

const Warstwa = ({ klasa }) => (
  <div className={`ob-warstwa ${klasa}`}>
    {BLOKI.map(([rola, x, y, w, h], i) => (
      <span key={i} className={`ob-blok ob-blok--${rola}`} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, '--i': i }} />
    ))}
  </div>
);

export default function OknoBudowa({ kroki, podpis, Tytul = 'h3', lang }) {
  return (
    <div className="ob" lang={lang} style={{ '--ile': kroki.length }}>
      <ol className="ob-kroki">
        {kroki.map((k, i) => (
          <li key={i} className="ob-krok">
            <Tytul className="ob-tytul">{k.tytul}</Tytul>
            <div className="ob-tresc">{k.tresc}</div>
          </li>
        ))}
      </ol>
      <figure className="ob-scena">
        <div className="ob-lepka">
          <div className="ob-okno" aria-hidden="true">
            <div className="ob-pasek"><i /><i /><i /><b /></div>
            <div className="ob-plotno">
              <Warstwa klasa="ob-makieta" />
              <Warstwa klasa="ob-gotowe" />
              <div className="ob-ciecie"><span /></div>
            </div>
          </div>
          <figcaption>{podpis}</figcaption>
        </div>
      </figure>
    </div>
  );
}
