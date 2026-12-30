// Proces: jedna rosnąca krzywa przez całą szerokość ekranu, trzy kropki i trzy kroki, każdy wyżej od poprzedniego.
// Krzywa rysuje się z przewijaniem, kropki zapalają się po kolei (proces.css). Na telefonie linia biegnie w dół.
import './proces.css';
import { Link } from './Lacze';
import { hash } from '@/lib/anchors';
import { PROCES } from '@/lib/nowa/uslugaPozycjonowanie';
import Tytul from './Tytul';
import Guzik from './Guzik';

const skladaj = (kawalki) => kawalki.map((k, i) => (typeof k === 'string' ? k : <Link key={i} href={k[2]} prefetch={false}>{k[1]}</Link>));
// Odcinek między dwoma poziomami: płasko przy kropce, potem w górę. Cztery odcinki to jedna linia.
const Odcinek = ({ nr }) => (
  <svg className={`pk-odc pk-odc--${nr}`} viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
    <path d="M0 100C50 100 50 0 100 0" />
  </svg>
);

export default function ProcesKrzywa({ lang }) {
  const t = PROCES[lang] ?? PROCES.en;
  return (
    <section className="pk pole-czarne">
      <div className="szer">
        <Tytul nad={t.nad} wstep={t.wstep}>{t.tytul}</Tytul>
      </div>
      <div className="pk-scena">
        <div className="pk-linia" aria-hidden="true">
          {[0, 1, 2, 3].map((n) => <Odcinek key={n} nr={n} />)}
        </div>
        <ol className="pk-kroki">
          {t.kroki.map((k, i) => (
            <li key={k.h3} style={{ '--nr': i }}>
              <span className="pk-kropka" aria-hidden="true" />
              {/* „Krok 1” zostaje dla czytników i robotów, na ekranie kolejność pokazuje krzywa. */}
              <span className="ukryte">{t.krok} {i + 1}. </span>
              <h3>{k.h3}</h3>
              <p className="pk-opis tekst-z-linkami">{skladaj(k.opis)}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="szer pk-akcja">
        <Guzik href={hash('kontakt', lang)} jasny data-cta="service_mid_pozycjonowanie_1">{t.wycena}</Guzik>
      </div>
    </section>
  );
}
