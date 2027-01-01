import './arbeitsweise.css';
import { HOME_VORTEILE } from '@/lib/de/home';
import { OD_ZERA, OD_ZERA_KONIEC } from '@/lib/nowa/odZera';
import Tytul from '../Tytul';
import Ikona from '../Ikony';

const data = (iso) => iso.split('-').reverse().join('.');
const PROJEKT = OD_ZERA.find((p) => p.id === 'madamethai');
const MAKS = Math.max(...PROJEKT.suma28);
// Prawdziwe dane z Search Console, te same co w wykresach strony.
const KRZYWA = PROJEKT.suma28.map((v, i) => `${i ? 'L' : 'M'}${((i / (PROJEKT.suma28.length - 1)) * 280 + 10).toFixed(1)} ${(100 - (v / MAKS) * 84).toFixed(1)}`).join('');

// Duży element każdej zasady, wyjęty z jej zdania. Kolejność jak w HOME_VORTEILE.
const POLA = [
  {
    klucz: 'portal',
    pole: 'brzoskwinia',
    obiekt: (
      <>
        <p className="d-ar-wielkie">24/7</p>
        <ul className="d-ar-okno">
          {['Google Search Console', 'Keyword-Positionen', 'Anfragen', 'Arbeitsprotokoll mit Datum'].map((w, i) => <li key={w} style={{ '--i': i }}>{w}</li>)}
        </ul>
      </>
    ),
  },
  { klucz: 'umowa', pole: 'czarne', obiekt: <p className="d-ar-wielkie">0 €<span>Aktivierung und Ausstieg</span></p> },
  { klucz: 'odpowiedz', pole: 'pomarancz', obiekt: <p className="d-ar-wielkie">24 Std.<span>an 7 Tagen die Woche</span></p> },
  {
    klucz: 'konta',
    pole: 'czarne',
    obiekt: (
      <ul className="d-ar-konta">
        {['Search Console', 'Analytics', 'Unternehmensprofil', 'Domain'].map((w, i) => <li key={w} style={{ '--i': i }}><Ikona nazwa="ptaszek" />{w}</li>)}
      </ul>
    ),
  },
  {
    klucz: 'dane',
    pole: 'brzoskwinia',
    obiekt: (
      <div className="d-ar-wykres">
        <p className="d-ar-przyklad">Beispiel: {PROJEKT.nazwa}, Google Search Console</p>
        <svg viewBox="0 0 300 112">
          <path d={KRZYWA} pathLength="1" />
          <circle cx="10" cy="100" r="7" />
          <circle cx="290" cy={(100 - (PROJEKT.suma28.at(-1) / MAKS) * 84).toFixed(1)} r="7" />
        </svg>
        <p className="d-ar-daty"><span>{data(PROJEKT.start)}</span><span>{data(OD_ZERA_KONIEC)}</span></p>
      </div>
    ),
  },
];

// Arbeitsweise (DE): pięć zasad jako pola z jednym dużym elementem i pełnym zdaniem pod nim.
export default function Arbeitsweise() {
  return (
    <section className="d-ar pole-biale sekcja" id="arbeitsweise" lang="de">
      <div className="szer">
        <Tytul
          nad="Arbeitsweise"
          wstep="Wir bauen Lösungen auf Analysedaten und auf dem Wissen darüber, wie Kunden Kaufentscheidungen treffen. Als KI SEO Agentur aus Warschau führen wir SEO, Analytik und Content in einem Team, sodass nichts losgelöst vom Rest optimiert wird."
        >
          Warum <span className="d-ar-nw">AI SEO COMPANY</span>
        </Tytul>
        <ul className="d-ar-lista">
          {HOME_VORTEILE.map((z, i) => (
            <li key={z} className={`d-ar-pole d-ar-pole--${POLA[i].klucz} pole-${POLA[i].pole}`}>
              <div className="d-ar-obj" aria-hidden="true">{POLA[i].obiekt}</div>
              <p className="d-ar-zdanie">{z}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
