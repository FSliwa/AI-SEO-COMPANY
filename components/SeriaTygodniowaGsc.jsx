// Wykres tygodni z Google Search Console (kliknięcia i wyświetlenia), wydzielony 24.12.2026
// z components/BranzaSeoClient.jsx, żeby strony porównań i usług nie ciągnęły całego lib/branzeSeo.js.
// Bez hooków: działa w komponencie serwerowym i klienckim. seria = [[od, do, kliknięcia, wyświetlenia], …].
// Runda 9: słupek = tydzień, ostatni w kolorze akcji, liczba nad słupkiem. W szerokim miejscu słupki stoją
// pionowo na całą szerokość, w wąskim leżą wierszami (zapytania kontenerowe w SeriaTygodniowaGsc.css).
import './SeriaTygodniowaGsc.css';

const ETYKIETY = {
  pl: { tydzien: 'T', wysw: 'wyśw.', wyswPelne: 'wyświetleń', opis: (n) => `Tygodniowa seria Google Search Console dla ${n}` },
  en: { tydzien: 'W', wysw: 'impr.', wyswPelne: 'impressions', opis: (n) => `Weekly Google Search Console series for ${n}` },
  de: { tydzien: 'W', wysw: 'Impr.', wyswPelne: 'Impressionen', opis: (n) => `Wöchentlicher Google-Search-Console-Verlauf für ${n} (Kundenprojekt in Polen)` },
};
const TYSIACE = { pl: ' ', en: ',', de: '.' };

function krotkiZakresDat(odIso, doIso, jezyk) {
  const [, m1, d1] = odIso.split('-');
  const [, m2, d2] = doIso.split('-');
  return jezyk === 'en' ? `${m1}/${d1}-${m2}/${d2}` : `${d1}.${m1}-${d2}.${m2}`;
}

export default function SeriaTygodniowaGsc({ seria, en, jezyk = en ? 'en' : 'pl', klientNazwa }) {
  const t = ETYKIETY[jezyk];
  const maxKlik = Math.max(...seria.map((p) => p[2]), 1);
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, TYSIACE[jezyk]);

  return (
    <div role="region" aria-label={t.opis(klientNazwa)} className="seria-slupki" data-w-oknie="">
      <ol style={{ '--n': seria.length }}>
        {seria.map(([od, doDaty, klik, wysw], idx) => {
          const [a, b] = krotkiZakresDat(od, doDaty, jezyk).split('-');
          return (
            <li key={od} style={{ '--h': Math.max(klik / maxKlik, 0.02), '--i': idx }} title={`${od} - ${doDaty}: ${fmt(wysw)} ${t.wyswPelne}`}>
              <span className="seria-nr">{`${t.tydzien}${idx + 1}`}</span>{' '}
              <span className="seria-daty"><span>{a}-</span><span>{b}</span></span>{' '}
              <span className="seria-tor" aria-hidden="true"><i /></span>
              <strong className="seria-klik">{klik}</strong>{' '}
              <span className="seria-wysw">{fmt(wysw)} {t.wysw}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
