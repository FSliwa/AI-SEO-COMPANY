import './obietnica.css';
import NextLink from 'next/link';
import { getPathname } from '@/i18n/routing';
import { ZASADY_UMOWY, ZASADY_TOP3 } from '@/lib/umowa';
import { FAIRE_REGELN, TOP3_REGELN } from '@/lib/de/uslugiGemeinsam';

const UMOWA = { ...ZASADY_UMOWY, de: FAIRE_REGELN };
const TOP3 = { ...ZASADY_TOP3, de: TOP3_REGELN };
const WYJATKI = { pl: 'Zasady i wyjątki celu TOP 3', en: 'TOP 3 goal: rules and exceptions', de: 'Ziel Top 3: Regeln und Ausnahmen' };

// Pas pod cenami: umowa, konta i zasada celu TOP 3 razem z warunkiem i linkiem do wyjątków.
// Zdania słowo w słowo z sekcji „Uczciwa umowa” i „Cel TOP 3” cennika (lib/umowa.js, DE: lib/de/uslugiGemeinsam.js).
export default function Obietnica({ lang }) {
  const u = UMOWA[lang];
  const [frazy, cel, , gratis] = TOP3[lang];
  const href = `${getPathname({ href: '/cennik-pozycjonowania', locale: lang })}#${lang === 'de' ? 'ziel-top-3' : 'cel-top-3'}`;
  return (
    <ul className="obt">
      <li>{u[0]}</li>
      <li>{u[4]}</li>
      <li className="obt-cel">
        <p className="obt-gratis">{gratis}</p>
        <p>{cel} {frazy}</p>
        <NextLink href={href} prefetch={false} className="odnosnik" data-cta="pricing_top3_rules">{WYJATKI[lang]}</NextLink>
      </li>
    </ul>
  );
}
