import './strategie.css';
import { hash } from '@/lib/anchors';
import { strategie } from '@/lib/nowa/uslugaPozycjonowanie2';
import Guzik from './Guzik';
import Tytul from './Tytul';
import Sciezka from './r13-Sciezka';
import Pozycje from './r13-Pozycje';
import Rozdzialy from './r12-Rozdzialy';
import zZdaniem from './r12-zdanie';

// Rozdział i jego rysunek: droga klienta od pytania do telefonu, a potem prace, które podnoszą pozycję.
const RYSUNKI = [Sciezka, Pozycje];

// Strategie: czarne pole i dwa rozdziały w harmonijce.
export default function Strategie({ lang }) {
  const t = strategie(lang);
  return (
    <section className="str pole-czarne">
      <div className="szer">
        <Tytul nad={t.nad} wstep={t.wstep}>{t.tytul}</Tytul>
        <Rozdzialy
          nazwa="strategie"
          className="r12-pigulki"
          pozycje={t.rozdzialy.map((r, i) => {
            const Rysunek = RYSUNKI[i];
            return { id: r.tytul, tytul: r.tytul, tresc: <p dangerouslySetInnerHTML={{ __html: zZdaniem(r.html) }} />, obiekt: <Rysunek lang={lang} /> };
          })}
        />
        <Guzik href={hash('kontakt', lang)} jasny className="str-guzik" data-cta="service_mid_pozycjonowanie_2">{t.guzik}</Guzik>
      </div>
    </section>
  );
}
