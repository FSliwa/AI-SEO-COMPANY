// Trzy czynniki jako trzy karty w kolorach pól; pod nimi pełny opis wybranej (runda 12).
// Same radia i CSS: działa bez JavaScriptu, a na telefonie to zwykła harmonijka. Cała treść jest w HTML.
import Figura from '@/components/Figura';
import './r12.css';

/** Pierwsze zdanie i reszta akapitu (słowa bez zmian). */
export function podziel(tekst) {
  const i = tekst.indexOf('. ');
  return i < 0 ? [tekst, ''] : [tekst.slice(0, i + 1), tekst.slice(i + 2)];
}

const MOTYWY = ['noc', 'pomarancz', 'brzoskwinia'];

/** pozycje = [{ figura, tytul, zdanie, reszta }] */
export default function R12Czynniki({ pozycje, lang, nazwa = 'r12-czynnik', motywy = MOTYWY }) {
  return (
    <div className="r12s-trzy" lang={lang} data-bez-wejscia="">
      {pozycje.map((p, i) => (
        <div className="r12-trzy-poz" key={i}>
          <input type="radio" name={nazwa} id={`${nazwa}-${i}`} className="r12-radio" defaultChecked={i === 0} aria-label={p.tytul} />
          <div className="r12s-karta z-figura" data-motyw={motywy[i % 3]}>
            <div className="r12-karta-rys" data-motyw={motywy[i % 3]}><Figura nazwa={p.figura} motyw={motywy[i % 3]} /></div>
            <h3>{p.tytul}</h3>
            <p>{p.zdanie}</p>
            <label htmlFor={`${nazwa}-${i}`} className="r12-karta-wybor"><span aria-hidden="true" /></label>
          </div>
          <div className="r12-panel">{p.reszta}</div>
        </div>
      ))}
    </div>
  );
}
