// Figury (30.12.2026, runda 9): płaskie rysunki w palecie grafik z LinkedIn, jeden obiekt na kartę.
// Zastępują ikonę w kwadraciku nad każdym nagłówkiem. Każda figura tłumaczy jedno pojęcie i ma własny ruch:
// części składają się raz, gdy karta wchodzi w okno, a po najechaniu na kartę przesuwa się jeden element.
// Ruch jest w Figura.css, stan nadaje components/RuchStrony.jsx (atrybut data-w-oknie). Bez JS i przy
// ograniczonym ruchu widać od razu gotowy rysunek. Rysunek jest ozdobą, więc aria-hidden.
//
// Użycie: <Figura nazwa="wzrost" />; motyw przejmuje z tła karty (data-motyw="noc|pomarancz|brzoskwinia").
import './Figura.css';

const cz = (typ, i, ...reszta) => ({ className: ['fg', typ && `fg-${typ}`, ...reszta].filter(Boolean).join(' '), style: { '--i': i } });
const od = (dx, dy, i, ...reszta) => ({ className: ['fg', 'fg-leci', ...reszta].filter(Boolean).join(' '), style: { '--dx': `${dx}px`, '--dy': `${dy}px`, '--i': i } });

const F = {
  // Słupki tydzień po tygodniu, ostatni w kolorze akcji.
  wzrost: () => (
    <>
      {[[24, 38], [80, 58], [136, 84], [192, 122]].map(([x, h], i) => <rect key={x} {...cz('rosnie', i)} x={x} y={212 - h} width="44" height={h} rx="6" fill="var(--f1)" />)}
      <g className="fg-najazd" style={{ '--hy': '-10px' }}><rect {...cz('rosnie', 4)} x="248" y="36" width="44" height="176" rx="6" fill="var(--f2)" /></g>
      <rect x="16" y="218" width="288" height="6" rx="3" fill="var(--f3)" />
    </>
  ),
  // Podium: pierwsze trzy miejsca w wynikach.
  podium: () => (
    <>
      <rect {...cz('rosnie', 1)} x="30" y="122" width="82" height="96" rx="8" fill="var(--f1)" />
      <rect {...cz('rosnie', 0)} x="208" y="152" width="82" height="66" rx="8" fill="var(--f3)" />
      <rect {...cz('rosnie', 2)} x="119" y="78" width="82" height="140" rx="8" fill="var(--f2)" />
      <g className="fg-najazd" style={{ '--hy': '-10px' }}><circle {...od(0, -46, 5)} cx="160" cy="42" r="22" fill="var(--f1)" /></g>
      <text x="71" y="180" {...cz('wyskok', 3, 'fg-liczba')} fill="var(--f4)">2</text>
      <text x="160" y="160" {...cz('wyskok', 4, 'fg-liczba', 'fg-liczba--d')} fill="var(--fna)">1</text>
      <text x="249" y="196" {...cz('wyskok', 2, 'fg-liczba')} fill="var(--f1)">3</text>
    </>
  ),
  // Klaster: strona główna tematu i artykuły dookoła.
  klaster: () => {
    const p = [0, 60, 120, 180, 240, 300].map((k) => { const a = ((k - 90) * Math.PI) / 180; return [Math.round(Math.cos(a) * 92), Math.round(Math.sin(a) * 88)]; });
    return (
      <g transform="translate(160 120)">
        <g className="fg-najazd" style={{ '--hr': '30deg' }}>
          {p.map(([x, y]) => <line key={`l${x}${y}`} x1="0" y1="0" x2={x} y2={y} stroke="var(--f3)" strokeWidth="8" strokeLinecap="round" />)}
          {p.map(([x, y], i) => <circle key={`${x}${y}`} {...od(-x, -y, i)} cx={x} cy={y} r="19" fill="var(--f1)" />)}
        </g>
        <circle {...cz('wyskok', 0)} r="40" fill="var(--f2)" />
      </g>
    );
  },
  // Dwa ogniwa łańcucha.
  linki: () => (
    <g fill="none" strokeWidth="26">
      <g className="fg-najazd" style={{ '--hx': '-8px' }}><rect {...od(-44, 0, 0)} x="35" y="76" width="142" height="88" rx="44" stroke="var(--f1)" /></g>
      <g className="fg-najazd" style={{ '--hx': '8px' }}><rect {...od(44, 0, 1)} x="143" y="76" width="142" height="88" rx="44" stroke="var(--f2)" /></g>
      <g className="fg-najazd" style={{ '--hx': '-8px' }}><path {...od(-44, 0, 0)} d="M133 76a44 44 0 0 1 44 44" stroke="var(--f1)" /></g>
    </g>
  ),
  // Pinezka na siatce punktów.
  mapa: () => (
    <>
      {[0, 1, 2, 3, 4, 5, 6].flatMap((x) => [0, 1, 2, 3, 4].map((y) => {
        const blisko = Math.hypot(x - 3, y - 3) < 1.6;
        return <circle key={`${x}${y}`} {...cz('wyskok', Math.min(5, Math.round(Math.hypot(x - 3, y - 3))))} cx={40 + x * 40} cy={34 + y * 44} r={blisko ? 9 : 7} fill={blisko ? 'var(--f1)' : 'var(--f3)'} />;
      }))}
      <g className="fg-najazd" style={{ '--hy': '-12px' }}><path {...od(0, -60, 3)} d="M160 168c-30-38-46-60-46-84a46 46 0 0 1 92 0c0 24-16 46-46 84Zm0-66a18 18 0 1 0 0-36 18 18 0 0 0 0 36Z" fill="var(--f2)" fillRule="evenodd" /></g>
    </>
  ),
  // Wskaźnik szybkości: pięć pól, igła zatrzymuje się w ostatnim.
  predkosc: () => (
    <g transform="translate(160 178)">
      {[0, 1, 2, 3, 4].map((i) => {
        const a0 = Math.PI + (i * Math.PI) / 5 + 0.035; const a1 = Math.PI + ((i + 1) * Math.PI) / 5 - 0.035;
        const q = (r, a) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
        return <path key={i} {...cz('wyskok', i)} d={`M${q(136, a0)}A136 136 0 0 1 ${q(136, a1)}L${q(96, a1)}A96 96 0 0 0 ${q(96, a0)}Z`} fill={i === 4 ? 'var(--f2)' : 'var(--f3)'} />;
      })}
      <g className="fg-najazd" style={{ '--hr': '10deg' }}><g className="fg fg-igla" style={{ '--i': 3 }}><path d="M-9 0 -3-112h6L9 0Z" fill="var(--f1)" transform="rotate(66)" /></g></g>
      <circle r="20" fill="var(--f1)" />
    </g>
  ),
  // Okno strony składa się z bloków.
  okno: () => (
    <>
      <rect x="28" y="20" width="264" height="200" rx="16" fill="var(--f1)" />
      {[50, 68, 86].map((x) => <circle key={x} cx={x} cy="40" r="5" fill="var(--f4)" opacity=".55" />)}
      <rect {...od(-40, 0, 0)} x="44" y="60" width="136" height="80" rx="8" fill="var(--f2)" />
      <g className="fg-najazd" style={{ '--hx': '8px', '--hy': '-8px' }}><rect {...od(40, -14, 1)} x="190" y="60" width="86" height="80" rx="8" fill="var(--f5)" /></g>
      {[44, 125, 206].map((x, i) => <rect key={x} {...od(0, 34, i + 2)} x={x} y="150" width="70" height="54" rx="8" fill={i === 1 ? 'var(--f5)' : 'var(--f4)'} />)}
    </>
  ),
  // Pytanie do asystenta i odpowiedź z nazwą firmy.
  rozmowa: () => (
    <>
      <g {...od(36, 0, 0)}><path d="M116 22h164a20 20 0 0 1 20 20v36a20 20 0 0 1-20 20H116a20 20 0 0 1-20-20V42a20 20 0 0 1 20-20Z" fill="var(--f1)" /><rect x="120" y="44" width="140" height="10" rx="5" fill="var(--f4)" /><rect x="120" y="66" width="92" height="10" rx="5" fill="var(--f4)" opacity=".5" /></g>
      <g {...od(-36, 0, 2)}><path d="M40 114h176a20 20 0 0 1 20 20v64a20 20 0 0 1-20 20H40a20 20 0 0 1-20-20v-64a20 20 0 0 1 20-20Z" fill="var(--f3)" /><rect x="44" y="136" width="120" height="10" rx="5" fill="var(--f1)" opacity=".35" /><rect x="44" y="186" width="96" height="10" rx="5" fill="var(--f1)" opacity=".35" /></g>
      <g className="fg-najazd" style={{ '--hx': '10px' }}><rect {...cz('ciagnie', 4)} x="44" y="155" width="150" height="22" rx="11" fill="var(--f2)" /></g>
    </>
  ),
  // Lupa zatrzymuje się na pierwszym wyniku.
  lupa: () => (
    <>
      {[[34, 176, 'var(--f2)'], [84, 140, 'var(--f3)'], [134, 156, 'var(--f3)'], [184, 118, 'var(--f3)']].map(([y, w, k], i) => <rect key={y} {...cz('ciagnie', i)} x="24" y={y} width={w} height="30" rx="15" fill={k} />)}
      <g className="fg-najazd" style={{ '--hx': '-10px', '--hy': '-8px' }}><g {...od(30, 90, 3)}><path d="m262 118 38 44" stroke="var(--f1)" strokeWidth="22" strokeLinecap="round" /><circle cx="226" cy="76" r="48" fill="var(--f4)" fillOpacity=".72" stroke="var(--f1)" strokeWidth="16" /></g></g>
    </>
  ),
  // Lista kontrolna: dwa punkty gotowe, jeden do naprawy.
  lista: () => (
    <>
      {[26, 94, 162].map((y, i) => (
        <g key={y} className={i === 1 ? 'fg-najazd' : undefined} style={i === 1 ? { '--hx': '10px' } : undefined}>
          <g {...od(-30, 0, i)}>
            <rect x="24" y={y} width="272" height="54" rx="14" fill={i === 1 ? 'var(--f2)' : 'var(--f3)'} />
            <circle cx="56" cy={y + 27} r="15" fill="var(--f1)" />
            {i === 1 ? <path d={`M56 ${y + 19}v9m0 6v.5`} stroke="var(--f4)" strokeWidth="5" strokeLinecap="round" /> : <path d={`m49 ${y + 27} 5 6 9-11`} stroke="var(--f4)" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
            <rect x="86" y={y + 21} width={[142, 168, 116][i]} height="12" rx="6" fill="var(--f1)" opacity={i === 1 ? 1 : 0.35} />
          </g>
        </g>
      ))}
    </>
  ),
  // Cel: pierścienie schodzą się do środka.
  cel: () => (
    <g transform="translate(160 120)">
      <circle {...cz('wyskok', 2)} r="104" fill="var(--f3)" />
      <circle {...cz('wyskok', 1)} r="72" fill="var(--f1)" />
      <circle {...cz('wyskok', 0)} r="42" fill="var(--f4)" />
      <g className="fg-najazd" style={{ '--hx': '-4px', '--hy': '4px' }}><circle {...od(70, -70, 3)} r="20" fill="var(--f2)" /></g>
    </g>
  ),
  // Tekst z zaznaczonym zdaniem.
  tekst: () => (
    <>
      <rect {...cz('ciagnie', 0)} x="28" y="28" width="176" height="26" rx="6" fill="var(--f1)" />
      {[[76, 264], [102, 236]].map(([y, w], i) => <rect key={y} {...cz('ciagnie', i + 1)} x="28" y={y} width={w} height="12" rx="6" fill="var(--f1)" opacity=".28" />)}
      <g className="fg-najazd" style={{ '--hx': '8px' }}><rect {...cz('ciagnie', 3)} x="28" y="128" width="222" height="32" rx="8" fill="var(--f2)" /></g>
      {[[176, 264], [202, 150]].map(([y, w], i) => <rect key={y} {...cz('ciagnie', i + 4)} x="28" y={y} width={w} height="12" rx="6" fill="var(--f1)" opacity=".28" />)}
    </>
  ),
  // Kalendarz umowy: miesiąc po miesiącu, bieżący zaznaczony.
  umowa: () => (
    <>
      {Array.from({ length: 12 }, (_, i) => {
        const x = 28 + (i % 4) * 68; const y = 24 + Math.floor(i / 4) * 68; const teraz = i === 5;
        const r = <rect {...cz('wyskok', Math.min(5, (i % 4) + Math.floor(i / 4)))} x={x} y={y} width="56" height="56" rx="12" fill={teraz ? 'var(--f2)' : i < 5 ? 'var(--f1)' : 'var(--f3)'} />;
        return teraz ? <g key={i} className="fg-najazd" style={{ '--hy': '-8px' }}>{r}</g> : <g key={i}>{r}</g>;
      })}
    </>
  ),
  // Znak marki z trzech brył.
  marka: () => (
    <>
      <rect {...od(-40, 0, 0)} x="30" y="60" width="120" height="120" rx="12" fill="var(--f1)" />
      <g className="fg-najazd" style={{ '--hx': '10px' }}><circle {...od(40, 0, 1)} cx="226" cy="120" r="62" fill="var(--f2)" /></g>
      <path {...od(0, 44, 2)} d="M150 60a60 60 0 0 1 0 120Z" fill="var(--f3)" />
    </>
  ),
  // Zapytania wpadają do skrzynki.
  zapytania: () => (
    <>
      <path d="M34 132h64l14 26h96l14-26h64v70a18 18 0 0 1-18 18H52a18 18 0 0 1-18-18Z" fill="var(--f1)" />
      <g className="fg-najazd" style={{ '--hy': '12px' }}><g {...od(0, -56, 2)}><rect x="104" y="60" width="112" height="70" rx="10" fill="var(--f2)" /><path d="m112 70 48 32 48-32" fill="none" stroke="var(--fna)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></g></g>
      <rect {...od(-30, -30, 0)} x="46" y="42" width="66" height="44" rx="8" fill="var(--f3)" />
      <rect {...od(30, -30, 1)} x="208" y="30" width="66" height="44" rx="8" fill="var(--f3)" />
    </>
  ),
};

export const FIGURY = Object.keys(F);

export default function Figura({ nazwa, className = '', motyw }) {
  const Rysunek = F[nazwa];
  if (!Rysunek) return null;
  return (
    <svg className={`figura ${className}`.trim()} data-w-oknie="" data-motyw={motyw} viewBox="0 0 320 240" aria-hidden="true" focusable="false">
      <Rysunek />
    </svg>
  );
}
