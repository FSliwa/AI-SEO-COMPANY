// Tarcza diagnostyki na czarnym polu: każdy kształt jest liczbą z lib/narzedziaLiczby.js.
// Od zewnątrz: kropki (graf, 1 = 1 mln domen), kreski na pomarańczowej taśmie (reguły audytu w czterech grupach,
// trzy czarne = poprawki na start, przykład), łuki silników AI, kapsułki (roboty AI, puste = zablokowane, przykład),
// w środku słuchawka. Pierścienie obracają się lekko z przewijaniem (audyt.css).
import { AUDYT, ROBOTY_AI } from '@/lib/narzedziaLiczby';
import { SILNIKI, MLN_DOMEN, tekstyAudytu } from '@/lib/nowa/audyt';

const GRUPY = [AUDYT.reguly.techniczne, AUDYT.reguly.tresc, AUDYT.reguly.wydajnosc, AUDYT.reguly.ai];
const NAJPIERW = [36, 38, 40];
const PUSTE = [9, 12];
const C = 500;

const z = (v) => Math.round(v * 100) / 100;
/** Punkt na okręgu: kąt w stopniach zgodnie z zegarem od godziny dwunastej. */
const pt = (r, st) => {
  const a = (st * Math.PI) / 180;
  return `${z(C + r * Math.sin(a))} ${z(C - r * Math.cos(a))}`;
};
const promien = (r1, r2, st) => `M${pt(r1, st)}L${pt(r2, st)}`;
const luk = (r, od, doo, wstecz = false) => {
  const duzy = Math.abs(doo - od) > 180 ? 1 : 0;
  return wstecz ? `M${pt(r, doo)}A${r} ${r} 0 ${duzy} 0 ${pt(r, od)}` : `M${pt(r, od)}A${r} ${r} 0 ${duzy} 1 ${pt(r, doo)}`;
};

function geometria() {
  let kropki = '';
  for (let i = 0; i < MLN_DOMEN; i += 1) kropki += `M${pt(482, (i * 360) / MLN_DOMEN)}h0`;

  const przerwa = 3.2;
  const regul = GRUPY.reduce((a, b) => a + b, 0);
  const krok = (360 - GRUPY.length * przerwa) / regul;
  const tasmy = [];
  let kreski = '';
  let najpierw = '';
  let n = 0;
  let od = 218;
  GRUPY.forEach((ile) => {
    tasmy.push(luk(398, od, od + ile * krok));
    for (let i = 0; i < ile; i += 1, n += 1) {
      const st = od + (i + 0.5) * krok;
      if (NAJPIERW.includes(n)) najpierw += promien(364, 432, st);
      else kreski += promien(377, 419, st);
    }
    od += ile * krok + przerwa;
  });

  // Silniki: pierwszy stoi po lewej (270°), bo prawa strona tarczy wychodzi poza ekran.
  const wycinek = 360 / SILNIKI.length;
  const silniki = SILNIKI.map((nazwa, i) => {
    const srodek = (270 + i * wycinek) % 360;
    const dol = srodek > 100 && srodek < 260;
    return {
      nazwa,
      pole: luk(285, srodek - wycinek / 2 + 1.4, srodek + wycinek / 2 - 1.4),
      tor: luk(dol ? 297 : 274, srodek - 34, srodek + 34, dol),
    };
  });

  let pelne = '';
  let puste = '';
  for (let i = 0; i < ROBOTY_AI.botow; i += 1) {
    const d = promien(177, 213, (i * 360) / ROBOTY_AI.botow + 12);
    if (PUSTE.includes(i)) puste += d;
    else pelne += d;
  }
  return { kropki, tasmy, kreski, najpierw, silniki, pelne, puste };
}

const G = geometria();
const TELEFON = 'M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z';

export default function Tarcza({ lang }) {
  const t = tekstyAudytu(lang);
  return (
    <figure className="na-tarcza">
      <div className="na-kolo" role="img" aria-label={t.tarczaOpis}>
        <svg viewBox="0 0 1000 1000" aria-hidden="true" focusable="false">
          <path className="na-obrot na-obrot--kropki" d={G.kropki} fill="none" stroke="#FFFFFF" strokeWidth="13" strokeLinecap="round" />
          <g className="na-obrot na-obrot--reguly" fill="none">
            {G.tasmy.map((d) => <path key={d} d={d} stroke="#E1532C" strokeWidth="92" />)}
            <path d={G.kreski} stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
            <path d={G.najpierw} stroke="#111111" strokeWidth="17" strokeLinecap="round" />
          </g>
          <g className="na-obrot na-obrot--silniki">
            {G.silniki.map((s) => <path key={s.nazwa} d={s.pole} fill="none" stroke="#FBE6DD" strokeWidth="80" />)}
            {G.silniki.map((s) => {
              const id = `na-tor-${s.nazwa.replace(' ', '-')}`;
              return (
                <g key={id}>
                  <path id={id} d={s.tor} fill="none" />
                  <text fontSize="33" fontWeight="700" letterSpacing="-0.6" fill="#111111">
                    <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">{s.nazwa}</textPath>
                  </text>
                </g>
              );
            })}
          </g>
          <g className="na-obrot na-obrot--roboty" fill="none" strokeLinecap="round">
            <path d={G.pelne + G.puste} stroke="#FFFFFF" strokeWidth="22" />
            <path d={G.puste} stroke="#111111" strokeWidth="11" />
          </g>
          <circle cx={C} cy={C} r="146" fill="none" stroke="#E1532C" strokeWidth="5" />
          <circle cx={C} cy={C} r="122" fill="#E1532C" />
          <path transform="translate(440 440) scale(5)" d={TELEFON} fill="#FFFFFF" />
        </svg>
      </div>
      <figcaption>{t.tarczaPodpis}</figcaption>
    </figure>
  );
}
