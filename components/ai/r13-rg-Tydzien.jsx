'use client';
// Runda 13: „odpowiedzi zmieniają się z tygodnia na tydzień” jako przełącznik z przykładową odpowiedzią.
import { useState } from 'react';

const T = {
  pl: { tyg: ['W tym tygodniu', 'Tydzień później'], odp: [['Na Woli sprawdź firmę', 'Stolarnia Demo'], ['Na Woli sprawdź firmę', 'Pracownia Przykład']], nota: 'przykład' },
  en: { tyg: ['This week', 'A week later'], odp: [['In Wola, take a look at', 'Stolarnia Demo'], ['In Wola, take a look at', 'Example Workshop']], nota: 'example' },
  de: { tyg: ['Diese Woche', 'Eine Woche später'], odp: [['In Wola lohnt sich ein Blick auf', 'Stolarnia Demo'], ['In Wola lohnt sich ein Blick auf', 'Werkstatt Muster']], nota: 'Beispiel' },
};

export default function TydzienOdpowiedzi({ lang = 'pl' }) {
  const t = T[lang] || T.pl;
  const [w, ustaw] = useState(0);
  return (
    <div className="rg-ty" data-bez-wejscia="">
      <div className="rg-ty-taby" style={{ '--w': w }}>
        <i aria-hidden="true" />
        {t.tyg.map((n, i) => <button key={n} type="button" aria-pressed={w === i} onClick={() => ustaw(i)}>{n}</button>)}
      </div>
      <p className="rg-ty-odp" aria-live="polite">
        {t.odp[w][0]} <b key={w}>{t.odp[w][1]}</b><span className="rg-ty-kropka">.</span>
      </p>
      <p className="rg-ty-nota">{t.nota}</p>
    </div>
  );
}
