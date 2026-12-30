// Podgląd panelu w hero: okno zbudowane w HTML, cztery warstwy lekko chodzą za myszą (RuchStrony: data-wskaznik).
import Czesc from './Czesc';
import { daneCzesci } from './czesci';
import './panel.css';

export default function PanelPodglad({ lang }) {
  const d = daneCzesci(lang);
  return (
    <figure className="pp" data-wskaznik="" data-lastmod="pomin">
      <div className="pp-okno">
        <p className="pp-pasek-tytul"><b>{d.okno}</b><span>{d.firma}</span></p>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`pp-warstwa pp-warstwa--${i}`}><Czesc nr={i} d={d} /></div>
        ))}
      </div>
      <figcaption>{d.przyklad}</figcaption>
    </figure>
  );
}
