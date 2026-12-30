'use client';

/* Kafle wyników pod hero (24.12.2026, wcześniej cztery szare logotypy bez liczb): te same kafle, ta sama
   kolejność i te same dane co w Usługach na profilu LinkedIn. Fala to narastająca suma kliknięć z Google
   Search Console w oknie pomiaru, tydzień po tygodniu, a nie rysunek poglądowy.
   Dane: lib/useRealizacjeGsc.js (wspólne z „Dlaczego my” i „Wybrane realizacje”). Logotypy w kołach:
   public/images/klienci/kolo-*.webp. */

import { useLocale } from 'next-intl';
import Image from 'next/image';
import { dokladnie, okresKrotko, odmianaPl } from '@/lib/formatGsc';
import { useRealizacjeGsc } from '@/lib/useRealizacjeGsc';
import kosm from './KosmetykaSekcji.module.css';
import './HeroKlienci.css';
import { hash } from '@/lib/anchors';
import { cena } from '@/lib/narzedziaLiczby';

const KLIENCI = [
  { id: 'madamethai', nazwa: 'Madame Thai', logo: 'madame-thai' },
  { id: 'stefbud', nazwa: 'Stef-Bud', logo: 'stef-bud' },
  { id: 'staniax', nazwa: 'Staniax', logo: 'staniax' },
  { id: 'tql', nazwa: 'TQL', logo: 'tql' },
];

/* Układ dolnej części kafla w jednostkach SVG. Logo stoi na końcu fali. */
const SZER = 300;
const WYS = 146;
const LOGO = { x: 236, y: 42, r: 37 };
const START_Y = 82;
const zaok = (n) => Math.round(n * 10) / 10;

/* Monotoniczna krzywa (Fritsch-Carlson) przez sumy narastające: nie faluje tam, gdzie dane nie falują. */
function fala(seria) {
  let suma = 0;
  const wart = [0, ...seria.map((t) => { suma += t[2]; return suma; })];
  const n = wart.length;
  const x = wart.map((_, i) => 14 + ((LOGO.x - 14) * i) / (n - 1));
  const y = wart.map((w) => START_Y - ((START_Y - LOGO.y) * w) / (suma || 1));
  const d = x.slice(1).map((_, i) => (y[i + 1] - y[i]) / (x[i + 1] - x[i]));
  const m = y.map((_, i) => {
    if (i === 0) return 0;
    if (i === n - 1) return d[n - 2];
    return d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]);
  });
  let s = `M0 ${START_Y}L${zaok(x[0])} ${START_Y}`;
  for (let i = 0; i < n - 1; i += 1) {
    const h = (x[i + 1] - x[i]) / 3;
    s += `C${zaok(x[i] + h)} ${zaok(y[i] + m[i] * h)} ${zaok(x[i + 1] - h)} ${zaok(y[i + 1] - m[i + 1] * h)} ${zaok(x[i + 1])} ${zaok(y[i + 1])}`;
  }
  return `${s}L${SZER} ${LOGO.y}V${WYS}H0Z`;
}

function Kafel({ klient, dane, lang }) {
  const m = dane.metryki[klient.id];
  const d = fala(dane.serie[klient.id]);
  const jednostka = lang === 'en'
    ? 'Google clicks'
    : lang === 'de'
      ? 'Google-Klicks'
      : `${odmianaPl(m.totalClicks, 'kliknięcie', 'kliknięcia', 'kliknięć')} z Google`;
  const okres = okresKrotko(m.startDate, m.endDate, lang);
  const maska = `kafel-fala-${klient.id}`;
  return (
    <li className="kafel-wyniku">
      <svg className="kafel-wyniku-tlo" viewBox={`0 0 ${SZER} ${WYS}`} aria-hidden="true" focusable="false">
        <clipPath id={maska}><path d={d} transform="translate(0 6)" /></clipPath>
        <path d={d} fill="#E1532C" />
        <circle cx={LOGO.x} cy={LOGO.y} r="66" fill="none" stroke="#FBE6DD" strokeWidth="24" clipPath={`url(#${maska})`} />
        <circle cx={LOGO.x} cy={LOGO.y} r={LOGO.r + 3.5} fill="#111111" />
      </svg>
      <span className="kafel-wyniku-nazwa">{klient.nazwa}</span>{' '}
      <strong className="kafel-wyniku-liczba">{dokladnie(m.totalClicks, lang)}</strong>{' '}
      <span className="kafel-wyniku-opis">{jednostka}</span>{' '}
      <span className="kafel-wyniku-okres">{okres}</span>
      <Image unoptimized className="kafel-wyniku-logo" src={`/images/klienci/kolo-${klient.logo}.webp`} alt="" width={240} height={240} />
    </li>
  );
}

export default function HeroKlienci() {
  const lang = useLocale();
  const dane = useRealizacjeGsc();
  return (
    <div className="gory-klienci">
      <ul
        className="kafle-wynikow"
        aria-label={lang === 'en' ? 'Client results' : lang === 'de' ? 'Ergebnisse unserer Kunden' : 'Wyniki klientów'}
      >
        {KLIENCI.map((k) => <Kafel key={k.id} klient={k} dane={dane} lang={lang} />)}
      </ul>
      <div className={kosm.klienciKotwicaWiersz}>
        <a href="#portfolio" className={kosm.klienciKotwicaLink} data-cta="hero_clients_portfolio">
          <span className={kosm.klienciKotwicaKropka} aria-hidden="true" />
          <span>
            {lang === 'en'
              ? 'See implementations verified in Google Search Console'
              : lang === 'de'
                ? 'Verifizierte Ergebnisse aus der Google Search Console ansehen'
                : 'Zobacz wdrożenia zweryfikowane w Google Search Console'}
          </span>
          <span className={kosm.klienciKotwicaStrzalka} aria-hidden="true">↓</span>
        </a>
        {/* Cena przy dowodach: pierwsza kwota była na telefonie dopiero po 17 tys. px (24.12.2026). */}
        <a href={hash('cennik', lang)} className="cena-pasek" data-cta="hero_clients_price">
          <span>{lang === 'en' ? 'SEO plans' : lang === 'de' ? 'SEO-Pakete' : 'Pakiety SEO'}</span>
          <strong>{lang === 'en' ? 'from' : lang === 'de' ? 'ab' : 'od'} {cena('seoStandard', lang)}</strong>
          <span>{lang === 'en' ? 'net / month' : lang === 'de' ? 'netto / Monat' : 'netto / mies.'}</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}
