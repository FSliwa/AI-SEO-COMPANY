'use client';

import useWejscie from './nowa/r13-useWejscie';
import '@/app/r13/uslugi.css';

// Rysunek do „TOP 3”: trzy miejsca i linia, pod którą jest reszta. Czytelnik sam wybiera miejsce dla paska
// firmy (radio, więc działa myszą, dotykiem i strzałkami); przy wejściu pasek raz wjeżdża spod linii.
// Pozycje są przykładem rysunkowym, nie wynikiem.
const NAZWY = {
  pl: { grupa: 'Wybierz miejsce swojej firmy (przykład)', ty: 'Twoja firma', inna: 'Inna firma', pod: 'poza trójką', miejsce: 'Miejsce', podpis: 'Przykład. Kliknij miejsce, żeby przesunąć swój pasek.' },
  en: { grupa: 'Pick a place for your company (example)', ty: 'Your company', inna: 'Another company', pod: 'below the top three', miejsce: 'Place', podpis: 'Example. Click a place to move your bar.' },
};

export default function Tablica({ en }) {
  const ref = useWejscie(0.45);
  const t = NAZWY[en ? 'en' : 'pl'];
  return (
    <div className="rs-tablica" ref={ref} data-bez-wejscia="">
      <fieldset className="rs-miejsca" onChange={() => { delete ref.current.dataset.faza; }}>
        <legend className="rs-sr">{t.grupa}</legend>
        {[1, 2, 3, 4].map((n) => (
          <label key={n} className={`rs-miejsce rs-miejsce--${n}`}>
            <input type="radio" name="rs-miejsce" className="rs-sr" defaultChecked={n === 2} aria-label={`${t.miejsce} ${n}`} />
            <span aria-hidden="true">{n}</span>
          </label>
        ))}
        <p className="rs-linia" aria-hidden="true">{t.pod}</p>
        <div className="rs-paski" aria-hidden="true">
          {[0, 1, 2].map((i) => <span key={i} className={`rs-pasek rs-pasek--inny rs-pasek--i${i}`}>{t.inna}</span>)}
          <span className="rs-pasek rs-pasek--firma">{t.ty}</span>
        </div>
      </fieldset>
      <p className="rs-podpis">{t.podpis}</p>
    </div>
  );
}
