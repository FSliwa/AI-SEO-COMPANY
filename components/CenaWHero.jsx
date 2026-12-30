// Cena w pierwszych ekranach strony usługi: duże kwoty na liniach, bez ramek i pól.
// Kwoty wyłącznie z lib/narzedziaLiczby.js (CENY), bez nowych liczb. Bez hooków.
import { CENY, cena } from '@/lib/narzedziaLiczby';
import './cennik/Cennik.css';

const T = {
  pl: { od: 'od', netto: 'netto', mies: 'netto / mies.' },
  en: { od: 'from', netto: 'net', mies: 'net / month' },
};

/** pozycje: [{ klucz: 'audytSeo', nazwa: 'Audyt SEO' }]; jedna pozycja = duża kwota, więcej = lista. */
export default function CenaWHero({ pozycje, locale = 'pl' }) {
  const t = T[locale] ?? T.pl;
  return (
    <ul className={pozycje.length > 1 ? 'cena-hero cn-ceny cena-hero--lista' : 'cena-hero cn-ceny cn-ceny--jedna'}>
      {pozycje.map(({ klucz, nazwa }) => (
        <li key={klucz} className="cena-hero-poz">
          <span className="cena-hero-nazwa">{nazwa}</span>{' '}
          <span className="cena-hero-kwota">
            {CENY[klucz].od && <small>{t.od} </small>}{cena(klucz, locale)}
          </span>{' '}
          <span className="cena-hero-netto">{CENY[klucz].miesiecznie ? t.mies : t.netto}</span>
        </li>
      ))}
    </ul>
  );
}
