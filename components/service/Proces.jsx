// Proces krok po kroku (30.12.2026, runda 9): jedna pomarańczowa linia z czarnymi punktami, taka jak w grafice „89”.
// Linia rysuje się razem z przewijaniem (Proces.css, animation-timeline), a kroki stoją przy niej bez pudełek.
// kroki = [{ tytul, tresc }], kolejność ma znaczenie, dlatego tylko tu zostają numery.
import './Proces.css';

export default function Proces({ kroki, etykieta = 'Krok', Tytul = 'h3' }) {
  return (
    <ol className="proces" style={{ '--ile': kroki.length }}>
      {kroki.map((k, i) => (
        <li key={i} className="proces-krok" style={{ '--nr': i }}>
          <span className="proces-punkt" aria-hidden="true" />
          <span className="proces-nr"><span className="sr-only">{etykieta} </span>{i + 1}</span>
          <Tytul className="proces-tytul">{k.tytul}</Tytul>
          <div className="proces-tresc">{k.tresc}</div>
        </li>
      ))}
    </ol>
  );
}
