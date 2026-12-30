'use client';

import { useLocale } from 'next-intl';
import { Link } from '../i18n/routing';
import Wiersze from './Wiersze';
import Figura from './Figura';
import './cennik/Cennik.css';

// Warunki współpracy i zasady celu TOP 3 w jednym miejscu (decyzje D2 i plan przewagi
// z 28.10.2026). Kotwice #uczciwa-umowa i #cel-top-3 są linkowane z FAQ cennika,
// pozycjonowania i SEO lokalnego, więc nie zmieniać ich bez poprawienia tych linków.
// 30.12.2026 (runda 9): zasady umowy jako trzy wiersze z figurami (po dwie zasady), cel TOP 3 na pomarańczowym tle.
const fairRules = {
  pl: [
    'Umowa miesięczna w SEO Standard i SEO Premium. Booster Pack z nową stroną: minimum 3 miesiące.',
    'Wypowiedzenie wysyłasz e-mailem albo składasz przyciskiem w panelu. Nie pobieramy opłat aktywacyjnych ani opłat za wyjście.',
    'Treści, które dla Ciebie napiszemy, przechodzą na Ciebie po opłaceniu faktury.',
    'Linki zdobyte w czasie współpracy zostają po jej zakończeniu.',
    'Search Console, Analytics, wizytówka Google, konto reklamowe i domena są na Twoich kontach. My dostajemy tylko dostęp.',
    'Raporty PDF z panelu klienta pobierasz w każdej chwili i zostają u Ciebie.',
  ],
  en: [
    'Monthly contract for SEO Standard and SEO Premium. Booster Pack with a new website: minimum 3 months.',
    'You cancel by email or with a button in the client portal. We charge no activation fees and no exit fees.',
    'Content we write for you becomes yours once the invoice is paid.',
    'Links earned during the engagement stay after it ends.',
    'Search Console, Analytics, your Google Business Profile, ad account and domain stay in your accounts. We only get access.',
    'You can download the PDF reports from the client portal at any time, and they stay with you.',
  ],
};

const top3Rules = {
  pl: [
    'Frazy lokalne uzgadniamy na starcie i wpisujemy do umowy.',
    'Cel: TOP 3 w Google dla tych fraz w 2-3 miesiące od startu prac.',
    'Pozycję mierzymy osobno dla każdej uzgodnionej frazy: w Google Search Console (średnia pozycja frazy w tygodniu rozliczeniowym, cel osiągnięty przy średniej ≤ 3) i w wynikach Map dla adresu firmy. Postęp widzisz co tydzień w panelu klienta.',
    'Jeśli po 3 miesiącach cel nie jest osiągnięty, kolejny miesiąc pracujemy za 0 zł.',
    'Wyjątki: nowa domena bez historii (dotyczy to zwykle nowych stron z Booster Pack), ręczna kara Google i zmiany na stronie wprowadzone bez nas.',
    'Nie gwarantujemy pozycji nr 1: o kolejności wyników decyduje Google.',
  ],
  en: [
    'We agree the local keywords at the start and put them in the contract.',
    'Goal: a Google TOP 3 for those keywords within 2-3 months of starting work.',
    'We measure position separately for each agreed keyword: in Google Search Console (the keyword\'s average position in the billing week, goal met at an average of 3 or better) and in Maps results for your business address. You see progress weekly in the client portal.',
    'If we miss the goal after 3 months, the next month is on us.',
    'Exceptions: a new domain with no history (this usually applies to new Booster Pack websites), a Google manual action, and changes to the site made without us.',
    'We do not guarantee the #1 position: Google decides the order of results.',
  ],
};

const FIGURY_UMOWY = ['umowa', 'lista', 'zapytania'];

/** Sześć zasad w trzech wierszach: umowa i wypowiedzenie, co zostaje u klienta, czyje są konta i raporty. */
export function Zasady({ id, etykieta, tytul, reguly, dopisek, lang }) {
  const pozycje = FIGURY_UMOWY.map((figura, i) => ({ figura, tytul: reguly[i * 2], tresc: reguly[i * 2 + 1] }));
  return (
    <section id={id} className="cn-sekcja cn-umowa" lang={lang}>
      <div className="container">
        <div className="section-header">
          {etykieta && <div className="section-tag">{etykieta}</div>}
          <h2>{tytul}</h2>
        </div>
        <Wiersze pozycje={pozycje} Tytul="p" className="cn-zasady" />
        {dopisek && <p className="cn-dopisek-umowa">{dopisek}</p>}
      </div>
    </section>
  );
}

export function CelTop3({ id, etykieta, tytul, reguly, lang }) {
  return (
    <section id={id} className="cn-sekcja cn-top3" lang={lang}>
      <div className="container cn-top3-uklad">
        <div className="cn-top3-bok z-figura">
          {etykieta && <div className="section-tag">{etykieta}</div>}
          <h2>{tytul}</h2>
          <Figura nazwa="podium" motyw="pomarancz" />
        </div>
        <ul className="cn-top3-lista">
          {reguly.map((r) => <li key={r}>{r}</li>)}
        </ul>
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
      <CelTop3 id="cel-top-3" tytul={lang === 'pl' ? 'Cel TOP 3: jak go liczymy' : 'The TOP 3 goal: how we measure it'} reguly={top3Rules[lang]} />
    </>
  );
}
