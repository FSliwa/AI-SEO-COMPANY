// Mocny moment raportów (30.12.2026, runda 9): każde cytowanie z przeglądu AI to jeden punkt, a te z domen
// z klasycznego TOP 10 zapalają się na pomarańczowo. Liczby wyłącznie z POMIAR_AIO (lib/porownania.js).
// Bez hooków; ruch z data-w-oknie (RuchStrony), bez niego i przy ograniczonym ruchu rysunek jest gotowy.
import './ai.css';

const dzien = (d) => { const [r, m, x] = d.split('-').map(Number); return `${x}.${String(m).padStart(2, '0')}.${r}`; };
const T = {
  pl: (p) => ['cytowań pochodziło z domen obecnych w klasycznym TOP 10', `Każdy punkt to jedno cytowanie w przeglądzie AI Google, razem ${p.cytowan}. Pomarańczowych jest ${p.wTop10}. Pomiar z ${dzien(p.daty[0])}.`],
  en: (p) => ['of citations came from domains in the classic TOP 10', `Each dot is one citation in Google AI Overviews, ${p.cytowan} in total. ${p.wTop10} of them are orange. Measured ${dzien(p.daty[0])}.`],
  de: (p) => ['der Zitate stammten aus Domains der klassischen Top 10', `Jeder Punkt ist ein Zitat in den Google AI Overviews, insgesamt ${p.cytowan}. ${p.wTop10} davon sind orange. Messung vom ${dzien(p.daty[0])}.`],
};

export default function Cytowania({ pomiar, lang = 'pl' }) {
  const [haslo, opis] = (T[lang] || T.pl)(pomiar);
  return (
    <div className="ai-cytowania w-ciemne" data-w-oknie="">
      <div className="ai-szer ai-cytowania-siatka">
        <div>
          <p className="ai-cytowania-liczba">{pomiar.procent}%</p>
          <p className="ai-cytowania-haslo">{haslo}</p>
          <p className="ai-cytowania-opis">{opis}</p>
        </div>
        <div className="ai-punkty" aria-hidden="true">
          {Array.from({ length: pomiar.cytowan }, (_, i) => (
            <i key={i} className={i < pomiar.wTop10 ? 'ai-punkt-top' : undefined} style={{ '--i': i % 24 }} />
          ))}
        </div>
      </div>
    </div>
  );
}
