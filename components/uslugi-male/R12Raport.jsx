// Trzy rzeczy z raportu link buildingu, każda z rysunkiem tego, co widać: domeny, DR, ruch (runda 12).
// Krzywa ruchu ma kształt prawdziwych kliknięć jednego klienta z lib/nowa/odZera.js (przykład, bez liczb).
import { OD_ZERA } from '@/lib/nowa/odZera';
import './r12.css';

const KLIENT = OD_ZERA.find((k) => k.id === 'madamethai');
const MAX = Math.max(...KLIENT.suma28);
const PUNKTY = KLIENT.suma28.map((v, i) => `${(8 + (i / (KLIENT.suma28.length - 1)) * 264).toFixed(1)} ${(128 - (v / MAX) * 112).toFixed(1)}`);
const NOWE = [8, 16, 19, 27, 33];
const OSTATNI = PUNKTY[PUNKTY.length - 1].split(' ');

const RYSUNKI = [
  <svg key="d" viewBox="0 0 280 140">
    {Array.from({ length: 40 }, (_, i) => {
      const n = NOWE.indexOf(i);
      return <circle key={i} cx={28 + (i % 8) * 32} cy={14 + Math.floor(i / 8) * 28} r="10" className={n < 0 ? 'r12-kropa' : 'r12-kropa r12-kropa--nowa'} style={n < 0 ? undefined : { '--i': n }} />;
    })}
  </svg>,
  <svg key="r" viewBox="0 0 280 140">
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={6 + i * 27.4} y={106 - i * 10} width="20" height={28 + i * 10} rx="6" className={i < 6 ? 'r12-slup r12-slup--pelny' : 'r12-slup'} style={{ '--i': i }} />)}
  </svg>,
  <svg key="k" viewBox="0 0 280 140">
    <path className="r12-pole-krzywej" d={`M${PUNKTY.join('L')}L272 134L8 134Z`} />
    <path className="r12-linia" d={`M${PUNKTY.join('L')}`} />
    <circle cx={OSTATNI[0]} cy={OSTATNI[1]} r="7" className="r12-koniec-kropka" />
  </svg>,
];

export default function R12Raport({ pozycje, podpis }) {
  return (
    <ul className="r12-raport" data-w-oknie="" data-bez-wejscia="">
      {pozycje.map((p, i) => (
        <li key={i} tabIndex={0}>
          <span className="r12-raport-rys" aria-hidden="true">{RYSUNKI[i]}</span>
          <p>{p}</p>
          {i === 2 && <small>{podpis}</small>}
        </li>
      ))}
    </ul>
  );
}
