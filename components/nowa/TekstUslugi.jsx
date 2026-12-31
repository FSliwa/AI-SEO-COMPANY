import './tekst-uslugi.css';
import { tekstUslugi } from '@/lib/nowa/uslugaPozycjonowanie2';
import TrzyRzeczy from './r13-TrzyRzeczy';
import DwaOkna from './r13-DwaOkna';
import Zasieg from './r13-Zasieg';
import Rozdzialy from './r12-Rozdzialy';
import zZdaniem from './r12-zdanie';

// Rozdział i jego rysunek: ta sama firma w Google i w czacie, zasięg na mapie.
const RYSUNKI = [<DwaOkna key="ai" />, <Zasieg key="modele" />];

// Trzy rzeczy z pierwszego zdania: fragment zapala się, gdy ktoś wskaże ich kafel na rysunku obok (r13-trzy-rzeczy.css).
const CZESCI = ['stronie, którą Google szybko indeksuje', 'treściach odpowiadających na pytania klientów', 'linkach z serwisów o realnym ruchu'];
const zCzesciami = (html) => CZESCI.reduce((h, c, i) => h.replace(c, `<span class="tu-cz tu-cz--${i + 1}">${c}</span>`), html);

const akapit = (html, i) => <p key={html} dangerouslySetInnerHTML={{ __html: i ? html : zZdaniem(html) }} />;

// Długi tekst o usłudze (tylko PL): na górze nagłówek ze wstępem, pod nimi rozdziały w harmonijce.
export default function TekstUslugi({ lang }) {
  const t = tekstUslugi(lang);
  if (!t) return null;
  const [wstep, ...rozdzialy] = t.bloki;
  return (
    <section className="tu pole-brzoskwinia">
      <div className="szer r12-pigulki">
        <div className="tu-gora">
          <h2 className="tu-tytul">{t.tytul}</h2>
          <div className="r12-czytanie tekst-z-linkami">{wstep.akapity.map((h, i) => akapit(zCzesciami(h), i))}</div>
          <div className="tu-trzy"><TrzyRzeczy /></div>
        </div>
        <Rozdzialy
          nazwa="tekst-uslugi"
          pozycje={rozdzialy.map((b, i) => ({
            id: b.tytul,
            tytul: b.tytul,
            tresc: b.akapity.map(akapit),
            obiekt: RYSUNKI[i],
          }))}
        />
      </div>
    </section>
  );
}
