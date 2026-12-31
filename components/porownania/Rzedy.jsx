import { POROWNANIA_DE } from '@/lib/porownania.de';
// Lista porównań i poradników jako duże wiersze (runda 9) zamiast siatki jednakowych kart. Cały wiersz jest
// polem dotyku (link z tytułu rozciągnięty przez ::after). Wygląd: .rzedy w app/r7-tresc.css.
//
// Pozycja z porównaniem jest kaflem (`strony` z nazw kolumn tabeli). Nazw nie powtarzamy nad tytułem, bo tytuł
// już je podaje (31.12.2026). Niemiecki hub nie podaje `strony`, więc bierzemy je z danych DE po kluczu.

export const stronyPorownania = (columns = []) => columns.slice(1, 4)
  .map((c) => String(c.label).replace(/\s*\(.*\)\s*$/, '').replace(/\s+-\s.*$/, ''));

const stronyDe = (p) => {
  const d = p.lang === 'de' && POROWNANIA_DE.find((x) => x.slug === p.klucz);
  return d && d.columns?.length > 2 ? stronyPorownania(d.columns) : null;
};

export default function Rzedy({ pozycje }) {
  return (
    <ul className="rzedy">
      {pozycje.map((p) => {
        const strony = p.strony ?? stronyDe(p);
        return (
          <li key={p.klucz} id={p.id} className={strony ? 'rzad r12-kafel' : 'rzad'}>
            <h3 className="rzad-tytul" lang={p.lang}>{p.tytul}</h3>
            <p className="rzad-opis" lang={p.lang}>{p.opis}</p>
            <p className="rzad-meta">{p.meta}</p>
            {p.znak && <p className="rzad-znak" aria-hidden="true"><span>{p.znak.split(' ')[0]}</span> {p.znak.split(' ').slice(1).join(' ')}</p>}
            <span className="rzad-strzalka" aria-hidden="true">→</span>
          </li>
        );
      })}
    </ul>
  );
}
