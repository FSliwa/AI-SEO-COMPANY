// Sześć pytań przed umową: dwie kolumny z dużymi numerami (kolejność to kolejność przechodzenia przez demo).
// pytania = [[pytanie, odpowiedź]].
export default function Pytania({ pytania }) {
  return (
    <ol className="pyt">
      {pytania.map(([p, o]) => (
        <li key={p} data-w-oknie="">
          <strong>{p}</strong>{' '}
          <span>{o}</span>
        </li>
      ))}
    </ol>
  );
}
