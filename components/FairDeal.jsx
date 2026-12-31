'use client';

import { useLocale } from 'next-intl';
import { klasaH2 } from '@/lib/klasaH1';
import { Link } from '../i18n/routing';
import Wiersze from './Wiersze';
import { ZASADY_UMOWY as fairRules, ZASADY_TOP3 as top3Rules } from '../lib/umowa';
import './cennik/Cennik.css';

// Warunki współpracy i zasady celu TOP 3 w jednym miejscu (decyzje D2 i plan przewagi
// z 28.10.2026). Kotwice #uczciwa-umowa i #cel-top-3 są linkowane z FAQ cennika,
// pozycjonowania i SEO lokalnego, więc nie zmieniać ich bez poprawienia tych linków.
// 30.12.2026 (runda 9): zasady umowy jako trzy wiersze z figurami (po dwie zasady), cel TOP 3 na pomarańczowym tle.
const FIGURY_UMOWY = ['umowa', 'lista', 'zapytania'];

/** Sześć zasad w trzech wierszach: umowa i wypowiedzenie, co zostaje u klienta, czyje są konta i raporty. */
export function Zasady({ id, etykieta, tytul, reguly, dopisek, lang }) {
  const pozycje = FIGURY_UMOWY.map((figura, i) => ({ figura, tytul: reguly[i * 2], tresc: reguly[i * 2 + 1] }));
  return (
    <section id={id} className="cn-sekcja cn-umowa" lang={lang}>
      <div className="container">
        <div className="section-header">
          {etykieta && <div className="section-tag">{etykieta}</div>}
          <h2 className={klasaH2(tytul)}>{tytul}</h2>
        </div>
        <Wiersze pozycje={pozycje} Tytul="p" className="cn-zasady" />
        {dopisek && <p className="cn-dopisek-umowa">{dopisek}</p>}
      </div>
    </section>
  );
}

export function CelTop3({ id, etykieta, tytul, reguly, lang }) {
  const zero = lang === 'en' ? '€0' : lang === 'de' ? '0 €' : '0 zł';
  const [start, cel, pomiar, gratis, ...wyjatki] = reguly;
  return (
    <section id={id} className="cn-sekcja cn-top3 r12-top3" lang={lang}>
      <div className="container">
        <div className="r12-top3-glowa">
          {etykieta && <div className="section-tag">{etykieta}</div>}
          <h2 className={klasaH2(tytul)}>{tytul}</h2>
        </div>
        <ul className="r12-os" data-w-oknie="" data-bez-wejscia="">
          {[['Start', start], ['TOP 3', cel], [zero, gratis]].map(([znak, zdanie], i) => (
            <li key={znak} style={{ '--nr': i }}>
              <span className="r12-os-znak" aria-hidden="true">{znak}</span>
              <span className="r12-os-kropka" aria-hidden="true" />
              <p>{zdanie}</p>
            </li>
          ))}
        </ul>
        <div className="r12-top3-dol">
          <p className="r12-top3-pomiar">{pomiar}</p>
          <ul className="r12-top3-wyjatki">
            {wyjatki.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function FairDeal() {
  const lang = useLocale() === 'en' ? 'en' : 'pl';
  return (
    <>
      <Zasady
        id="uczciwa-umowa"
        tytul={lang === 'pl' ? 'Uczciwa umowa: sześć zasad' : 'A fair contract: six rules'}
        reguly={fairRules[lang]}
        dopisek={lang === 'pl' && (
          <>Odchodzisz od innej agencji? <Link href="/zmiana-agencji-seo">Poradnik i checklista: jak zmienić agencję SEO bez kar i utraty pozycji</Link>.</>
        )}
      />
      <CelTop3 id="cel-top-3" lang={lang} tytul={lang === 'pl' ? 'Cel TOP 3: jak go liczymy' : 'The TOP 3 goal: how we measure it'} reguly={top3Rules[lang]} />
    </>
  );
}
