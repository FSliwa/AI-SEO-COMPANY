import './scenariusze.css';
import { scenariusze } from '@/lib/nowa/uslugaPozycjonowanie2';
import Ikona from './Ikony';
import ScenariuszeMiejsce from './ScenariuszeMiejsce';
import Tytul from './Tytul';

// Słuchawka w tym samym kształcie co w Ikony.jsx, do wstawienia w środku rysunku.
const SLUCHAWKA = 'M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z';
const PINEZKA = 'M0 0C-8-11-30-34-30-56a30 30 0 1 1 60 0C30-34 8-11 0 0z';

// Płaskie ilustracje w czterech kolorach marki: przedmioty z kafelków, nie ikony z biblioteki.
const RYSUNKI = {
  // Lejek zapytań: odwiedzający wpadają z góry, na dole zostaje telefon od klienta.
  lejek: () => (
    <>
      {[[96, 20, 'c'], [142, 44, 'b'], [196, 14, 'b'], [238, 40, 'c'], [288, 18, 'c'], [338, 42, 'b']].map(([x, y, k], i) => (
        <circle key={x} className={`sc-kulka f-${k}`} style={{ '--i': i }} cx={x} cy={y} r="11" />
      ))}
      <path className="f-c o-c" d="M50 72h340l-30 42H80z" />
      <path className="f-b o-b" d="M94 138h252l-30 42H124z" />
      <path className="f-br o-br" d="M138 204h164l-20 34H158z" />
      <g className="sc-karta">
        <rect className="f-b" x="100" y="258" width="240" height="76" rx="30" />
        <rect className="f-c" x="126" y="281" width="112" height="12" rx="6" />
        <rect className="f-s" x="126" y="303" width="76" height="9" rx="4.5" />
        <circle className="f-p" cx="300" cy="296" r="27" />
        <path className="f-b" transform="translate(286 282) scale(1.17)" d={SLUCHAWKA} />
      </g>
    </>
  ),
  // Mapa z trzema zweryfikowanymi oddziałami.
  mapa: () => (
    <>
      <rect className="f-b" x="0" y="20" width="440" height="314" rx="36" />
      <g className="sc-ulice">
        <path d="M-2 148C80 136 118 190 208 182S352 108 442 122" strokeWidth="26" />
        <path d="M150 20c-6 70 46 104 38 174s-52 82-48 140" strokeWidth="18" />
        <path d="M330 20c-12 62 22 120 6 186s14 96 4 128" strokeWidth="18" />
        <path d="M0 262h186l52 32h202" strokeWidth="12" />
      </g>
      {[[82, 148, 'c'], [236, 270, 'p'], [356, 160, 'c']].map(([x, y, k], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <ellipse className="f-c" cx="0" cy="2" rx="14" ry="6" />
          <g className="sc-pin" style={{ '--i': i }}>
            <path className={`f-${k}`} transform="scale(1.12)" d={PINEZKA} />
            <circle className="f-b" cx="0" cy="-63" r="17" />
            <path className="sc-ptaszek" d="M-8-63l6 6 11-12" />
          </g>
        </g>
      ))}
    </>
  ),
  // Lupa nad ceną: metka z kwotą, a pod szkłem powiększona waluta.
  lupa: ({ waluta }) => (
    <>
      <g transform="rotate(-10 200 172)">
        <path className="f-p o-p" d="M40 172 110 84h268v176H110z" />
        <circle className="f-c" cx="106" cy="172" r="18" />
        <path className="sc-sznurek" d="M106 172C40 160 20 84 76 46" />
        <rect className="f-b" x="146" y="128" width="96" height="16" rx="8" />
        <rect className="f-c" x="146" y="160" width="196" height="54" rx="20" />
        <rect className="f-c" x="146" y="230" width="136" height="14" rx="7" />
      </g>
      <g className="sc-lupa">
        <path className="sc-raczka" d="m352 228 54 66" />
        <circle className="f-br sc-szklo" cx="302" cy="164" r="78" />
        <text className="sc-waluta" x="302" y="190" textAnchor="middle">{waluta}</text>
      </g>
    </>
  ),
  // Ogniwa łańcucha: linki, które się ze sobą łączą.
  lancuch: () => (
    <g transform="rotate(-24 220 180)">
      <rect className="sc-ogniwo s-c sc-ogniwo--l" x="-6" y="130" width="150" height="100" rx="50" />
      <path className="sc-spinka s-b" d="M112 180h68" />
      <rect className="sc-ogniwo s-b" x="148" y="130" width="150" height="100" rx="50" />
      <path className="sc-spinka s-c" d="M266 180h68" />
      <rect className="sc-ogniwo s-c sc-ogniwo--p" x="302" y="130" width="150" height="100" rx="50" />
    </g>
  ),
};

export default function Scenariusze({ lang }) {
  const t = scenariusze(lang);
  const [przed, wazne, po] = t.wstep;
  return (
    <section className="sc pole-biale">
      <div className="szer">
        <Tytul nad={t.nad} wstep={<p>{przed}<b>{wazne}</b>{po}</p>}>{t.tytul}</Tytul>
      </div>
      <div className="sc-lista">
        {t.pozycje.map((s, i) => {
          const Rysunek = RYSUNKI[s.rys];
          return (
            <details key={s.rys} className={`sc-w sc-w--${s.pole}`} name="scenariusze" open={i === 0}>
              <summary className="szer sc-glowa">
                <h3 className="sc-nazwa">{s.tytul}</h3>
                <span className="sc-kat">{s.tag}</span>
                <span className="sc-kolo"><Ikona nazwa="plus" /></span>
              </summary>
              <div className="szer sc-tresc">
                <p className="sc-opis">{s.opis}</p>
                <dl className="sc-miary">
                  {s.miary.map(([slowo, miara]) => (
                    <div key={slowo}>
                      <dt>{miara}</dt>
                      <dd>{slowo}</dd>
                    </div>
                  ))}
                </dl>
                <svg className={`sc-rys sc-rys--${s.rys}`} viewBox="0 0 440 350" aria-hidden="true" focusable="false">
                  <Rysunek waluta={lang === 'pl' ? 'zł' : '€'} />
                </svg>
              </div>
            </details>
          );
        })}
        <ScenariuszeMiejsce />
      </div>
      <div className="szer sc-dol">
        <a href={t.wiecej.href} className="odnosnik sc-wiecej">
          <span>{t.wiecej.tekst}</span>
          <Ikona nazwa="strzalka" />
        </a>
      </div>
    </section>
  );
}
