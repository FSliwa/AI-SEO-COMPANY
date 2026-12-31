'use client';

// „Dlaczego my”: panel jako zwykły wiersz (miesiąc z raportem raz i panelem codziennie), dwa lustrzane pasy klientów
// z jedyną wielką liczbą na polu prawdziwych tygodni z Search Console, a w ostatnim pasie obok siebie start nowej domeny i progi Google. Client component przez żywe liczby i reakcje rysunków.
import './dlaczego.css';
import { useRealizacjeGsc } from '@/lib/useRealizacjeGsc';
import { teksty, rozdzialy } from '@/lib/nowa/dlaczego';
import PoleTygodni from './PoleTygodni';
import { Miesiac, Kalendarz, Progi } from './r13-Dowody';
import Tytul from './Tytul';
import Reszta from './Reszta';

/* Zakresy, które nie mogą łamać się na łączniku: „24.09-23.12.2026”, „5-22 Aug 2026”, „81-94/100”. */
const NIELAMLIWE = /(\d[\d.]*-\d[\d.]*\d{4}|\d{1,2}-\d{1,2} [A-Z][a-z]+ \d{4}|\d+-\d+\/\d+)/;
const bezLamania = (tekst) => tekst.split(NIELAMLIWE).map((c, i) => (i % 2 ? <span key={i} className="dm-razem">{c}</span> : c));

function Przedmiot({ r, t, lang, serie }) {
  if (r.klient) return <PoleTygodni seria={serie[r.id]} opis={`${r.klient}, ${t.tygodniowo}`} podpis={t.tygodniowo} lang={lang} liczba={r.liczba} okres={r.podpis} />;
  if (r.id === 'domena') return <Kalendarz t={t} liczba={r.liczba} lang={lang} />;
  if (r.id === 'predkosc') return <Progi t={t} lang={lang} />;
  return <><p className="dm-liczba">{r.liczba}</p><Miesiac t={t} /></>;
}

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
              <Reszta tekst={t.wstep} lang={lang} />
            </>
          )}
        >
          {t.h2}
        </Tytul>
      </div>

      {rozdzialy(lang, metryki).map((r) => (
        <article key={r.id} className={`dm-rozdzial dm-${r.id} pole-${r.pole}`}>
          <div className="dm-siatka">
            <div className="dm-lewa"><Przedmiot r={r} t={t} lang={lang} serie={serie} /></div>
            <div className="dm-prawa">
              <p className="dm-tag">{r.tag}</p>
              <h3>{r.tytul}</h3>
              <Reszta className="dm-opis" tekst={r.opis} lang={lang} zawsze={r.id !== 'panel'} formatuj={bezLamania} />
              <ul className="dm-mikro">
                {r.mikro.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
