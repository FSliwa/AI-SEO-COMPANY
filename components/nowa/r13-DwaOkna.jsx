'use client';

import useWejscie from './r13-useWejscie';
import Ikona from './Ikony';
import './r13-dwa-okna.css';

// Rozdział o AI: ta sama firma wypływa w wynikach Google i w odpowiedzi czatu, bo stoją na tych samych trzech rzeczach.
// Firma jest wymyślona i podpisana, ta sama co w polach usług na stronie głównej.
const T = {
  pl: { firma: 'Stolarnia Demo', adres: 'stolarnia-demo.test', fraza: 'stolarz na Woli', pytanie: 'Polecisz dobrego stolarza na Woli?', odp: ['Na Woli sprawdź firmę ', '.'], spod: ['Strona', 'Treści', 'Linki'], podpis: 'Przykład. Firma jest wymyślona.' },
  de: { firma: 'Tischlerei Demo', adres: 'tischlerei-demo.test', fraza: 'Tischler Köln', pytanie: 'Welchen Tischler in Köln empfiehlst du?', odp: ['In Köln empfehle ich ', '.'], spod: ['Website', 'Inhalte', 'Links'], podpis: 'Beispiel. Das Unternehmen ist erfunden.' },
};

export default function DwaOkna({ lang = 'pl' }) {
  const t = T[lang];
  const ref = useWejscie(0.5);
  return (
    <div className="do2" ref={ref} aria-hidden="true">
      <div className="do2-okna">
        <div className="do2-okno">
          <p className="do2-pytanie"><Ikona nazwa="lupa" />{t.fraza}</p>
          <p className="do2-firma"><b>{t.firma}</b><small>{t.adres}</small></p>
        </div>
        <div className="do2-okno do2-okno--czat">
          <p className="do2-pytanie">{t.pytanie}</p>
          <p className="do2-odp">{t.odp[0]}<mark>{t.firma}</mark>{t.odp[1]}</p>
        </div>
      </div>
      <div className="do2-spod">{t.spod.map((s) => <span key={s}>{s}</span>)}</div>
      <p className="do2-podpis">{t.podpis}</p>
    </div>
  );
}
