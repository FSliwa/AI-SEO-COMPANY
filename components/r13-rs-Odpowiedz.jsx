'use client';

import { useState } from 'react';
import AnswerBox from './AnswerBox';
import useWejscie from './nowa/r13-useWejscie';
import '@/app/r13/uslugi.css';

// „Krótka odpowiedź” w 8 kolumnach, obok liczby z tego samego akapitu. Wskazana liczba zapala swoje miejsce
// w tekście. liczby = [[wartość tak jak stoi w tekście, podpis]]; brakujące w tekście są pomijane.
export default function Odpowiedz({ tekst, etykieta, liczby, pokaz }) {
  const [wskazana, setAkt] = useState(null);
  const ref = useWejscie(0.3);
  const trafienia = liczby
    .map(([v, podpis]) => ({ v, podpis, od: tekst.indexOf(v) }))
    .filter((x) => x.od >= 0)
    .slice(0, 3)
    .sort((a, b) => a.od - b.od);
  const koniec = tekst.search(/[.!?] (?=[A-ZŁŚŻŹĆÄÖÜ])/) + 1 || tekst.length;

  const wazna = trafienia.length > 1 ? liczby.find(([v]) => trafienia.some((x) => x.v === v))[0] : null;
  const akt = wskazana ?? trafienia.findIndex((x) => x.v === wazna);

  // Tekst tniemy na kawałki: granica pierwszego zdania i wyróżniane liczby. Słowa zostają te same.
  function kawalki(od, az) {
    const out = [];
    let p = od;
    trafienia.forEach((x, i) => {
      if (x.od < od || x.od >= az) return;
      out.push(tekst.slice(p, x.od));
      out.push(<span key={i} className="rs-zn" data-akt={akt === i ? '' : undefined}>{x.v}</span>);
      p = x.od + x.v.length;
    });
    out.push(tekst.slice(p, az));
    return out;
  }

  return (
    <div className={wazna ? 'rs-odp' : 'rs-odp rs-odp--sama'} ref={ref} data-bez-wejscia="">
      <AnswerBox etykieta={etykieta}>
        <p>
          <span className="rs-zdanie">{kawalki(0, koniec)}</span>
          {kawalki(koniec, tekst.length)}
        </p>
      </AnswerBox>
      {wazna && (
        <ul className="rs-liczby">
          {trafienia.map((x, i) => (
            <li key={x.v} className={x.v === wazna ? 'rs-wielka' : undefined}>
              <button type="button" aria-pressed={akt === i} aria-label={`${pokaz}: ${x.podpis}`} onClick={() => setAkt(i)} onPointerEnter={() => setAkt(i)} onFocus={() => setAkt(i)}>
                <strong aria-hidden="true" style={{ '--zn': x.v.length }}>{x.v}</strong>
                <span aria-hidden="true">{x.podpis}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
