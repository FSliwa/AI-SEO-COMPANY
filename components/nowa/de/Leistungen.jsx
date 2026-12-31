import './leistungen.css';
import { HOME_LEISTUNGEN } from '@/lib/de/home';
import { PREISE } from '@/lib/de/uslugiGemeinsam';
import { eur } from '@/lib/formatDe';
import { WSTEP_OFERTY } from '@/lib/wstepOferty';
import { maWersjeDe } from '@/lib/stronyDe';
import Tytul from '../Tytul';
import LeistungenLista from '../r12-LeistungenLista';

// Duży przedmiot każdej usługi: liczba albo słowo z jej opisu.
const PRZEDMIOTY = {
  '/pozycjonowanie-stron-internetowych': { liczba: 'B2B', znaki: ['Technik', 'Content', 'Linkaufbau'] },
  '/audyt-seo': { liczba: '50+', podpis: 'Prüfpunkte', znaki: ['3-5 Werktage'] },
  '/pozycjonowanie-w-ai': { liczba: 'KI', podpis: 'Antworten mit Ihrer Marke', znaki: ['ChatGPT', 'Gemini'] },
  '/sprawdz-widocznosc-w-ai': { liczba: '0 €', podpis: 'Ergebnis live', znaki: ['ChatGPT', 'Gemini', 'Perplexity', 'Claude', 'Google KI'] },
  '/pozycjonowanie-wizytowki-google': { liczba: '49', podpis: 'Kartenpunkte', raster: true },
  '/cennik-pozycjonowania': { ceny: [['Standard', PREISE.standard], ['Premium', PREISE.premium], ['Booster Pack', PREISE.booster]] },
  '/seo-agentur-polen': { liczba: 'PL', podpis: 'aus Warschau', znaki: ['Keywords', 'Inhalte', 'Technik', 'Reporting'] },
};

function Obiekt({ liczba, podpis, znaki, raster, ceny }) {
  if (ceny) {
    return (
      <ul className="d-le-ceny" aria-hidden="true">
        {ceny.map(([n, c], i) => <li key={n} style={{ '--i': i }}><span>{n}</span><b>{eur(c, 'de')}</b></li>)}
      </ul>
    );
  }
  return (
    <div className="d-le-obj" aria-hidden="true">
      <p><span className="d-le-liczba">{liczba}</span>{podpis ? <span className="d-le-podpis">{podpis}</span> : null}</p>
      {znaki ? <ul>{znaki.map((z, i) => <li key={z} style={{ '--i': i }}>{z}</li>)}</ul> : null}
      {raster ? <span className="d-le-raster">{Array.from({ length: 49 }, (_, i) => <i key={i} style={{ '--i': (i % 7) + Math.floor(i / 7) }} />)}</span> : null}
    </div>
  );
}

// Leistungen (DE): czarne pole, lista siedmiu usług i pomarańczowe pole z wybraną.
export default function Leistungen() {
  const pozycje = HOME_LEISTUNGEN.filter((l) => maWersjeDe(l.schluessel)).map((l) => ({
    id: l.schluessel,
    nad: [l.kicker, l.kickerZwei].filter(Boolean).join(' · ').replaceAll(' / ', ', '),
    titel: l.titel,
    text: l.text,
    lieferung: l.lieferung,
    linktext: l.linktext,
    obiekt: <Obiekt {...PRZEDMIOTY[l.schluessel]} />,
  }));
  const [pierwsze, ...reszta] = WSTEP_OFERTY.de.split(/(?<=\.)\s+/);
  return (
    <section className="d-le pole-czarne" id="uslugi" lang="de">
      <div className="szer d-le-glowa">
        <Tytul nad="Angebot" wstep="SEO-Strategien, die Marken in Google und in KI-Antworten sichtbar machen.">Unsere Leistungen</Tytul>
      </div>
      <LeistungenLista pozycje={pozycje} />
      <div className="szer d-le-po">
        <p className="d-le-mocne">{pierwsze}</p>
        <p className="d-le-dalsze">{reszta.join(' ')}</p>
      </div>
    </section>
  );
}
