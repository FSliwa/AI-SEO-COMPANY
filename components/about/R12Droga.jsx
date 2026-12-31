// Metoda w trzech krokach: rysunek nad numerem, jedna linia kończąca się w trzeciej kropce (runda 12).
// Linia rysuje się raz po wejściu (RuchStrony, data-w-oknie), kropki zapalają się po kolei.
import Figura from '../Figura';
import './om.css';

export default function R12Droga({ kroki, etykieta, Tytul = 'h3' }) {
  return (
    <ol className="r12-droga" data-w-oknie="" data-bez-wejscia="">
      {kroki.map((k, i) => (
        <li key={k.tytul} className="z-figura" style={{ '--nr': i }}>
          <div className="r12-droga-rys"><Figura nazwa={k.figura} motyw="noc" /></div>
          <span className="r12-droga-nr"><span className="sr-only">{etykieta} </span>{i + 1}</span>
          <Tytul className="r12-droga-tytul">{k.tytul}</Tytul>
          <p>{k.tresc}</p>
        </li>
      ))}
    </ol>
  );
}
