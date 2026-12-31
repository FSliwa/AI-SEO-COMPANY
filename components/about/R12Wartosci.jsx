// Wartości jako harmonijka: pierwsza otwarta, wszystkie zdania w HTML (runda 12).
import './om.css';

export default function R12Wartosci({ pozycje }) {
  return (
    <div className="r12-wartosci">
      {pozycje.map((p, i) => (
        <details key={p.tytul} name="r12-wartosci" open={i === 0}>
          <summary><h3>{p.tytul}</h3><span aria-hidden="true" /></summary>
          <p>{p.tresc}</p>
        </details>
      ))}
    </div>
  );
}
