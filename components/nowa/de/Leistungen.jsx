import './leistungen.css';
import { Link } from '../Lacze';
import { HOME_LEISTUNGEN } from '@/lib/de/home';
import { WSTEP_OFERTY } from '@/lib/wstepOferty';
import { maWersjeDe } from '@/lib/stronyDe';
import Tytul from '../Tytul';
import Ikona from '../Ikony';

// Leistungen (DE): sieben wielkich wierszy-linków na czarnym polu; najechany wiersz staje się pomarańczowym polem.
export default function Leistungen() {
  const pozycje = HOME_LEISTUNGEN.filter((l) => maWersjeDe(l.schluessel));
  const [pierwsze, ...reszta] = WSTEP_OFERTY.de.split(/(?<=\.)\s+/);
  return (
    <section className="d-le pole-czarne" id="uslugi" lang="de">
      <div className="szer d-le-glowa">
        <Tytul nad="Angebot" wstep="SEO-Strategien, die Marken in Google und in KI-Antworten sichtbar machen.">Unsere Leistungen</Tytul>
      </div>
      <ul className="d-le-lista">
        {pozycje.map((l) => (
          <li key={l.schluessel}>
            <Link href={l.schluessel} className="d-le-wiersz" data-cta="de_home_leistung">
              <span className="d-le-nazwa">
                <span className="d-le-nad">{[l.kicker, l.kickerZwei].filter(Boolean).join(' · ').replaceAll(' / ', ', ')}</span>
                <h3>{l.titel}</h3>
              </span>
              <span className="d-le-opis">
                <span className="d-le-tekst">{l.text}</span>
                <span className="d-le-fakty">
                  {l.lieferung.map((f) => <span key={f}>{f}</span>)}
                </span>
                <span className="d-le-dalej">{l.linktext}</span>
              </span>
              <span className="d-le-kolo"><Ikona nazwa="strzalka" /></span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="szer d-le-po">
        <p className="d-le-mocne">{pierwsze}</p>
        <p className="d-le-dalsze">{reszta.join(' ')}</p>
      </div>
    </section>
  );
}
