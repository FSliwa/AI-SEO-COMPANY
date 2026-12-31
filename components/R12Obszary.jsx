// Obszary i standardy (runda 12): trzy kolumny z dużym przedmiotem nad tytułem, zamiast wierszy z małą ikonką.
// pozycje = [{ tytul, tresc, rodzaj }]; Tytul = znacznik nagłówka.
import R12Przedmiot from './service/R12Przedmiot';
import './R12Obszary.css';

export default function R12Obszary({ pozycje, Tytul = 'h3' }) {
  return (
    <ul className="obsz">
      {pozycje.map((p, i) => (
        <li key={i} className="obsz-poz">
          <div className="obsz-przedmiot"><R12Przedmiot rodzaj={p.rodzaj} /></div>
          <div className="obsz-tekst">
            <Tytul className="obsz-tytul">{p.tytul}</Tytul>
            <div className="obsz-tresc">{p.tresc}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
