import './strategie.css';
import { hash } from '@/lib/anchors';
import { strategie } from '@/lib/nowa/uslugaPozycjonowanie2';
import Guzik from './Guzik';
import Tytul from './Tytul';

// Strategie: czarne pole, wielki H2 i dwa rozdziały pod grubą linią. Bez kart.
export default function Strategie({ lang }) {
  const t = strategie(lang);
  return (
    <section className="str pole-czarne">
      <div className="szer">
        <Tytul nad={t.nad} wstep={t.wstep}>{t.tytul}</Tytul>
        <div className="str-rozdzialy">
          {t.rozdzialy.map((r) => (
            <div key={r.tytul} className="str-rozdzial">
              <h3>{r.tytul}</h3>
              <p className="tekst-z-linkami" dangerouslySetInnerHTML={{ __html: r.html }} />
            </div>
          ))}
        </div>
        <Guzik href={hash('kontakt', lang)} jasny className="str-guzik" data-cta="service_mid_pozycjonowanie_2">{t.guzik}</Guzik>
      </div>
    </section>
  );
}
