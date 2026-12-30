'use client';

// „Dlaczego my”: pięć rozdziałów na pełną szerokość, w każdym olbrzymia liczba przyklejona po lewej,
// więc przy przewijaniu następna wypycha poprzednią. Pod liczbami klientów pole z prawdziwych tygodni
// z Search Console; w pozostałych jeden płaski przedmiot. Client component tylko przez żywe liczby.
import './dlaczego.css';
import { useRealizacjeGsc } from '@/lib/useRealizacjeGsc';
import { teksty, rozdzialy } from '@/lib/nowa/dlaczego';
import { sciezka } from './krzywa';
import Tytul from './Tytul';

/* Zakresy, które nie mogą łamać się na łączniku: „24.09-23.12.2026”, „5-22 Aug 2026”, „81-94/100”. */
const NIELAMLIWE = /(\d[\d.]*-\d[\d.]*\d{4}|\d{1,2}-\d{1,2} [A-Z][a-z]+ \d{4}|\d+-\d+\/\d+)/;
const bezLamania = (tekst) => tekst.split(NIELAMLIWE).map((c, i) => (i % 2 ? <span key={i} className="dm-razem">{c}</span> : c));

// Kliknięcia tydzień po tygodniu, od zera. Pole wychodzi od lewej krawędzi ekranu, kropka na ostatnim tygodniu.
function Pole({ seria, opis, podpis }) {
  const max = Math.max(1, ...seria.map((t) => t[2]));
  const w = seria.map((t) => (t[2] / max) * 0.9);
  return (
    <figure className="dm-pole" style={{ '--yk': w[w.length - 1] }}>
      <div className="dm-rysunek" role="img" aria-label={`${opis}: ${seria.map((t) => t[2]).join(', ')}`}>
        <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d={sciezka(w)} />
        </svg>
        <span className="kropka" />
      </div>
      <figcaption>{podpis}</figcaption>
    </figure>
  );
}

// 24/7: tydzień ma 7 wierszy po 24 godziny, wszystkie zapalone.
function Godziny() {
  return (
    <svg className="dm-figura dm-godziny" viewBox="0 0 309 88" aria-hidden="true" focusable="false">
      {Array.from({ length: 168 }, (_, i) => (
        <rect key={i} x={(i % 24) * 13} y={Math.floor(i / 24) * 13} width="10" height="10" rx="2.5" className={i === 167 ? 'dm-teraz' : undefined} />
      ))}
    </svg>
  );
}

// 18 dni: sierpień 2026 (1.08 to sobota), zapalone dni 5-22, jak w opisie obok.
function Kalendarz() {
  return (
    <svg className="dm-figura dm-kalendarz" viewBox="0 0 300 300" aria-hidden="true" focusable="false">
      <rect y="18" width="300" height="282" rx="28" fill="#FFFFFF" />
      <path d="M0 46a28 28 0 0 1 28-28h244a28 28 0 0 1 28 28v36H0z" fill="#E1532C" />
      <rect x="66" width="18" height="44" rx="9" fill="#FBE6DD" />
      <rect x="216" width="18" height="44" rx="9" fill="#FBE6DD" />
      {Array.from({ length: 31 }, (_, i) => {
        const d = i + 1;
        const poz = i + 5;
        const swieci = d >= 5 && d <= 22;
        return (
          <rect
            key={d}
            x={22 + (poz % 7) * 38}
            y={100 + Math.floor(poz / 7) * 31}
            width="28"
            height="23"
            rx="7"
            fill={swieci ? '#E1532C' : '#FBE6DD'}
            className={swieci ? 'dm-dzien' : undefined}
            style={swieci ? { '--n': d - 5 } : undefined}
          />
        );
      })}
      <circle className="dm-dzien" style={{ '--n': 17 }} cx={22 + (26 % 7) * 38 + 14} cy={100 + 3 * 31 + 11.5} r="6" fill="#111111" />
    </svg>
  );
}

// LCP: stoper, tarcza 10 s, wycinek i wskazówka na 2,5 s.
function Stoper() {
  return (
    <svg className="dm-figura dm-stoper" viewBox="0 0 260 286" aria-hidden="true" focusable="false">
      <rect x="107" width="46" height="24" rx="10" fill="#111111" />
      <rect x="120" y="18" width="20" height="26" fill="#111111" />
      <rect x="199" y="49" width="40" height="22" rx="10" fill="#E1532C" transform="rotate(45 219 60)" />
      <circle cx="130" cy="160" r="126" fill="#111111" />
      <circle cx="130" cy="160" r="102" fill="#FBE6DD" />
      <path d="M130 160V70a90 90 0 0 1 90 90z" fill="#E1532C" />
      <g className="dm-wskazowka">
        <rect x="130" y="154" width="92" height="12" rx="6" fill="#111111" />
      </g>
      <circle cx="130" cy="160" r="16" fill="#111111" />
      <circle cx="130" cy="160" r="6" fill="#FFFFFF" />
    </svg>
  );
}

const FIGURY = { godziny: Godziny, kalendarz: Kalendarz, stoper: Stoper };

export default function Dlaczego({ lang }) {
  const t = teksty(lang);
  const { metryki, serie } = useRealizacjeGsc();

  return (
    <section className="dm pole-biale" id="why-us">
      <div className="szer dm-wstep">
        <Tytul
          nad={t.nad}
          wstep={(
            <>
              {t.podtytul && <h2 className="dm-podtytul">{t.podtytul}</h2>}
              <p>{t.wstep}</p>
            </>
          )}
        >
          {t.h2}
        </Tytul>
      </div>

      {rozdzialy(lang, metryki).map((r) => {
        const Figura = r.figura && FIGURY[r.figura];
        return (
          <article key={r.id} className={`dm-rozdzial dm-${r.id} pole-${r.pole}`}>
            <div className="szer dm-siatka">
              <div className="dm-lewa">
                {/* Strefa kończy się nad polem krzywej, więc przyklejona liczba nigdy na nie nie wjeżdża. */}
                <div className="dm-strefa">
                  <div className="dm-przyklej">
                    <p className="dm-liczba">
                      {r.przed && <span className="dm-przed">{r.przed} </span>}
                      {r.liczba}
                    </p>
                    {r.podpis && <p className="dm-podpis"><span>{r.podpis[0]}</span> <span className="dm-razem">{r.podpis[1]}</span></p>}
                    {Figura && <Figura />}
                  </div>
                </div>
                {r.klient && <Pole seria={serie[r.id]} opis={`${r.klient}, ${t.tygodniowo}`} podpis={t.tygodniowo} />}
              </div>
              <div className="dm-prawa">
                <p className="dm-tag">{r.tag}</p>
                <h3>{r.tytul}</h3>
                <p className="dm-opis">{bezLamania(r.opis)}</p>
                <ul className="dm-mikro">
                  {r.mikro.map((m) => <li key={m}>{m}</li>)}
                </ul>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
