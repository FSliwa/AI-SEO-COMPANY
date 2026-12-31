// Mały wykres tygodni: słupek = tydzień. Wskazany (mysz, dotyk, klawiatura) pokazuje daty i kliknięcia.
import './R12Slupki.css';

const dzien = (iso, en) => { const [, m, d] = iso.split('-'); return en ? `${m}/${d}` : `${d}.${m}`; };

export default function R12Slupki({ seria, en = false, opis, className = '' }) {
  const max = Math.max(...seria.map((p) => p[2]), 1);
  return (
    <ol className={`r12-slupki ${className}`.trim()} aria-label={opis}>
      {seria.map(([od, do_, klik], i) => (
        <li key={od} tabIndex={0} style={{ '--h': Math.max(klik / max, 0.04), '--i': i, '--x': i / (seria.length - 1) }}>
          <i aria-hidden="true" />
          <span>
            <b>{klik}</b> {en ? 'clicks' : 'kliknięć'} <small>{dzien(od, en)} - {dzien(do_, en)}</small>
          </span>
        </li>
      ))}
    </ol>
  );
}
