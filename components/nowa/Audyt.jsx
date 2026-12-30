// Sekcja #wyniki: pomarańczowe pole z gigantycznym paskiem audytu, pod nim czarne pole: warstwy i tarcza.
import './audyt.css';
import { hash, sectionId } from '@/lib/anchors';
import { tekstyAudytu } from '@/lib/nowa/audyt';
import Tytul from './Tytul';
import Ikona from './Ikony';
import AudytPasek from './AudytPasek';
import Tarcza from './Tarcza';

// Zakres „0-100” nie łamie się po łączniku.
const bezLamania = (tekst) => tekst.split(/(\d+-\d+)/).map((cz, i) => (i % 2 ? <span key={cz} className="na-nw">{cz}</span> : cz));

export default function Audyt({ lang }) {
  const t = tekstyAudytu(lang);
  return (
    <section className="na" id={sectionId('wyniki', lang)}>
      <div className="na-gora pole-pomarancz">
        <div className="szer">
          <Tytul wstep={t.opis}>{t.h2}</Tytul>
        </div>
        <AudytPasek href={t.href} cta={t.cta} poleNazwa={t.poleNazwa} polePrzyklad={t.polePrzyklad} />
        <p className="szer na-ceny">
          <a href={hash('cennik', lang)} className="odnosnik" data-cta="results_pricing">{t.ceny}<Ikona nazwa="strzalka" /></a>
        </p>
      </div>

      <div className="na-dol pole-czarne">
        <div className="na-warstwy">
          <h3>
            <span>{t.h3a}</span>{' '}
            <span className="na-akcent">{t.h3b}</span>
          </h3>
          <p className="na-opis">{t.h3opis}</p>
          <ul>
            {t.warstwy.map((f) => (
              <li key={f.tytul}>
                <h4>{f.tytul}</h4>
                <p>{bezLamania(f.opis)}</p>
              </li>
            ))}
          </ul>
        </div>
        <Tarcza lang={lang} />
      </div>
    </section>
  );
}
