// Grafika „mapa kropek” (24.12.2026): pozycja wizytówki w Mapach zależy od miejsca, z którego ktoś szuka.
// Dane: demo panelu, fikcyjna Stolarnia Demo, fraza „stolarz”, skan z 27.10.2026. To te same 49 punktów co na
// zrzucie public/images/panel/mapy.webp na tej stronie; po wymianie zrzutu wymienić też POZYCJE.
import './MapaKropek.css';

const POZYCJE = [
  [7, 8, 5, 6, 7, 5, 6],
  [8, 6, 6, 4, 4, 5, 8],
  [6, 5, 5, 2, 4, 5, 6],
  [6, 4, 3, 3, 4, 4, 7],
  [6, 6, 3, 3, 4, 5, 8],
  [6, 6, 4, 4, 6, 6, 6],
  [6, 8, 6, 7, 6, 6, 8],
];
const KROK = 100;
const SREDNICA = 180; // podzielone przez pozycję: 2. miejsce ma 90, ósme 22,5

export default function MapaKropek({ lang }) {
  const en = lang === 'en';
  return (
    <figure className="mapa-kropek">
      <div className="mapa-kropek-tekst">
        <p className="mapa-kropek-haslo">
          <strong>{en ? 'Top 3 on Google Maps.' : 'Wizytówka w TOP 3 Map.'}</strong>{' '}
          {en ? 'Only near the office.' : 'Tylko przy biurze.'}
        </p>
        <figcaption>
          {en
            ? 'White dot: the office. Every other dot is one search, 1 km apart: the bigger it is, the higher the position. Sample data from the demo, keyword “stolarz” (carpenter).'
            : 'Biała kropka to biuro. Każda inna to jedno wyszukiwanie, co 1 km: im większa, tym wyższa pozycja. Dane przykładowe z demo, fraza „stolarz”.'}
        </figcaption>
      </div>
      <svg
        viewBox="0 0 700 740"
        role="img"
        aria-label={en
          ? 'A 7 by 7 grid of dots around the office. The profile is in the top 3 at 5 points right next to the office, and between 4th and 8th at the other 44.'
          : 'Siatka 7 na 7 kropek wokół biura. Wizytówka jest w TOP 3 w 5 punktach tuż przy biurze, a w pozostałych 44 zajmuje miejsca od 4 do 8.'}
      >
        {POZYCJE.map((wiersz, w) => wiersz.map((p, k) => (
          <circle key={`${w}-${k}`} cx={KROK / 2 + k * KROK} cy={KROK / 2 + w * KROK} r={Number((SREDNICA / p / 2).toFixed(2))} fill={w === 3 && k === 3 ? '#FFFFFF' : '#111111'} />
        )))}
        <g textAnchor="middle" fontWeight="700" fontSize="34" letterSpacing="-0.6">
          {POZYCJE.flatMap((wiersz, w) => wiersz.map((p, k) => (p <= 3 ? (
            <text key={`${w}-${k}`} x={KROK / 2 + k * KROK} y={KROK / 2 + w * KROK + 12} fill={w === 3 && k === 3 ? '#111111' : '#FFFFFF'}>{p}</text>
          ) : null)))}
        </g>
        <text x="692" y="718" textAnchor="end" fill="#111111" fontWeight="700" fontSize="34" letterSpacing="-0.8">{en ? '8th, 4 km away' : '8. miejsce, 4 km dalej'}</text>
      </svg>
    </figure>
  );
}
