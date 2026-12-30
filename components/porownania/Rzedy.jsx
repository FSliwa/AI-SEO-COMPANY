// Lista porównań i poradników jako duże wiersze (runda 9) zamiast siatki jednakowych kart. Cały wiersz jest
// polem dotyku (link z tytułu rozciągnięty przez ::after). Wygląd: .rzedy w app/r7-tresc.css.
export default function Rzedy({ pozycje }) {
  return (
    <ul className="rzedy">
      {pozycje.map((p) => (
        <li key={p.klucz} id={p.id} className="rzad">
          <h3 className="rzad-tytul" lang={p.lang}>{p.tytul}</h3>
          <p className="rzad-opis" lang={p.lang}>{p.opis}</p>
          <p className="rzad-meta">{p.meta}</p>
          {p.znak && <p className="rzad-znak" aria-hidden="true"><span>{p.znak.split(' ')[0]}</span> {p.znak.split(' ').slice(1).join(' ')}</p>}
          <span className="rzad-strzalka" aria-hidden="true">→</span>
        </li>
      ))}
    </ul>
  );
}
