/* Infografika sekcji wyników (24.12.2026): jedna tarcza, w której każdy kształt jest liczbą
   z lib/narzedziaLiczby.js. Projekt w Figmie (plik „LinkedIn – End of 2026”, ramki „Dial / …”).
   01 kreski: reguły audytu w czterech grupach (technika, treść, wydajność, AI), trzy czarne = poprawki
      do zrobienia najpierw (przykład);
   02 pola: silniki odpowiedzi AI;
   03 kropki: graf linków, jedna kropka = 1 mln domen;
   04 kapsułki: roboty AI z testera, puste = zablokowane w robots.txt (przykład).
   Kreski, kropki i kapsułki to po jednej ścieżce SVG, więc cała tarcza ma kilkanaście elementów. */

import { AUDYT, AUTORYTET, ROBOTY_AI } from '@/lib/narzedziaLiczby';

const SILNIKI = ['ChatGPT', 'Gemini', 'Perplexity', 'Claude', 'Google AI'];
const GRUPY = [AUDYT.reguly.techniczne, AUDYT.reguly.tresc, AUDYT.reguly.wydajnosc, AUDYT.reguly.ai];
const MLN_DOMEN = Math.round(AUTORYTET.domenWGrafie / 1e6);
const NAJPIERW = [29, 31, 33];
const PUSTE = [4, 9];
const TELEFON = 'M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.2 1z';

/* Dwa rozmiary zamiast jednego skalowanego: na telefonie napisy muszą zostać czytelne. */
const UKLADY = {
  duzy: { w: 1360, h: 700, m: 1.4, mp: 0.6, kreski: [596, 650, 13], wyzsze: 26, pola: [470, 566, 1.1, 31], kropki: [[372, 402, 432], 8.2], kapsulki: [262, 322, 27], mc: 6, rdzen: 208, ikona: 150, ikonaY: 104 },
  maly: { w: 390, h: 206, m: 1.8, mp: 0.8, kreski: [169, 186, 4.4], wyzsze: 8, pola: [126, 160, 1.6, 14.5], kropki: [[99, 107.5, 116], 2.5], kapsulki: [67, 84, 8], mc: 6.5, rdzen: 52, ikona: 38, ikonaY: 26 },
};

const zaok = (x) => Math.round(x * 100) / 100;

function policz(u) {
  const cx = u.w / 2;
  const cy = u.h;
  // 0 stopni = lewy brzeg podstawy, 90 = góra, 180 = prawy brzeg
  const pt = (r, st) => {
    const a = (st * Math.PI) / 180;
    return `${zaok(cx - r * Math.cos(a))} ${zaok(cy - r * Math.sin(a))}`;
  };
  const odc = (r1, r2, st) => `M${pt(r1, st)}L${pt(r2, st)}`;

  const przerwa = 1.6;
  const regul = GRUPY.reduce((a, b) => a + b, 0);
  const krok = (180 - 2 * u.m - (GRUPY.length - 1) * przerwa) / (regul - 1);
  let kreski = '';
  let najpierw = '';
  let n = 0;
  GRUPY.forEach((ile, g) => {
    for (let i = 0; i < ile; i += 1, n += 1) {
      const st = u.m + n * krok + g * przerwa;
      if (NAJPIERW.includes(n)) najpierw += odc(u.kreski[0], u.kreski[1] + u.wyzsze, st);
      else kreski += odc(u.kreski[0], u.kreski[1], st);
    }
  });

  const [p1, p2, odstep, font] = u.pola;
  const szer = (180 - 2 * u.mp - (SILNIKI.length - 1) * odstep) / SILNIKI.length;
  const pola = SILNIKI.map((nazwa, i) => {
    const a = u.mp + i * (szer + odstep);
    const b = a + szer;
    const r = (p1 + p2) / 2 - font * 0.35;
    const s = a + szer / 2;
    return {
      nazwa,
      d: `M${pt(p2, a)}A${p2} ${p2} 0 0 1 ${pt(p2, b)}L${pt(p1, b)}A${p1} ${p1} 0 0 0 ${pt(p1, a)}Z`,
      luk: `M${pt(r, s - 60)}A${r} ${r} 0 0 1 ${pt(r, s + 60)}`,
    };
  });

  const [promienie, kropka] = u.kropki;
  let kropki = '';
  for (let i = 0; i < MLN_DOMEN; i += 1) {
    const rzad = i % promienie.length;
    const wRzedzie = Math.ceil((MLN_DOMEN - rzad) / promienie.length);
    const brzeg = u.m + 0.6;
    kropki += `M${pt(promienie[rzad], brzeg + (Math.floor(i / promienie.length) * (180 - 2 * brzeg)) / (wRzedzie - 1))}h0`;
  }

  let pelne = '';
  let puste = '';
  for (let i = 0; i < ROBOTY_AI.botow; i += 1) {
    const d = odc(u.kapsulki[0], u.kapsulki[1], u.mc + (i * (180 - 2 * u.mc)) / (ROBOTY_AI.botow - 1));
    if (PUSTE.includes(i)) puste += d;
    else pelne += d;
  }
  const skala = u.ikona / 24;
  return { cx, cy, kreski, najpierw, pola, font, kropki, kropka, pelne, puste, ikona: `translate(${zaok(cx - 12 * skala)} ${zaok(cy - u.ikonaY - 12 * skala)}) scale(${zaok(skala)})` };
}

const GEOMETRIA = { duzy: policz(UKLADY.duzy), maly: policz(UKLADY.maly) };

function Tarcza({ wariant }) {
  const u = UKLADY[wariant];
  const g = GEOMETRIA[wariant];
  return (
    <svg className={`tarcza tarcza--${wariant}`} viewBox={`0 0 ${u.w} ${u.h}`} aria-hidden="true" focusable="false">
      <g className="tarcza-obrot tarcza-kreski" strokeLinecap="round" strokeWidth={u.kreski[2]}>
        <path d={g.kreski} stroke="#FFFFFF" />
        <path d={g.najpierw} stroke="#111111" />
      </g>
      <g>
        {g.pola.map((p) => <path key={p.nazwa} d={p.d} fill="#FBE6DD" />)}
        {g.pola.map((p) => (
          <g key={p.nazwa}>
            <path id={`tarcza-${wariant}-${p.nazwa.replace(' ', '-')}`} d={p.luk} fill="none" />
            <text fontSize={g.font} fontWeight="600" letterSpacing={-g.font * 0.02} fill="#111111">
              <textPath href={`#tarcza-${wariant}-${p.nazwa.replace(' ', '-')}`} startOffset="50%" textAnchor="middle">{p.nazwa}</textPath>
            </text>
          </g>
        ))}
      </g>
      <path className="tarcza-obrot tarcza-kropki" d={g.kropki} stroke="#FFFFFF" strokeWidth={g.kropka * 2} strokeLinecap="round" fill="none" />
      <g className="tarcza-obrot tarcza-kapsulki" strokeLinecap="round" fill="none">
        <path d={g.pelne + g.puste} stroke="#111111" strokeWidth={u.kapsulki[2]} />
        <path d={g.puste} stroke="#E1532C" strokeWidth={u.kapsulki[2] * 0.62} />
      </g>
      <g>
        <path d={`M${g.cx - u.rdzen} ${g.cy}A${u.rdzen} ${u.rdzen} 0 0 1 ${g.cx + u.rdzen} ${g.cy}Z`} fill="#111111" />
        <path transform={g.ikona} d={TELEFON} fill="#FFFFFF" />
      </g>
    </svg>
  );
}

const OPIS = {
  pl: `Tarcza z czterema pierścieniami wokół telefonu: ${AUDYT.regul} reguł audytu SEO, ${SILNIKI.length} silników AI (${SILNIKI.join(', ')}), graf ${MLN_DOMEN} mln domen i ${ROBOTY_AI.botow} robotów AI.`,
  en: `A dial with four rings around a phone: ${AUDYT.regul} SEO audit rules, ${SILNIKI.length} AI engines (${SILNIKI.join(', ')}), a graph of ${MLN_DOMEN} million domains and ${ROBOTY_AI.botow} AI crawlers.`,
  de: `Eine Skala mit vier Ringen um ein Telefon: ${AUDYT.regul} SEO-Audit-Regeln, ${SILNIKI.length} KI-Systeme (${SILNIKI.join(', ')}), ein Graph mit ${MLN_DOMEN} Mio. Domains und ${ROBOTY_AI.botow} KI-Crawler.`,
};
const LEGENDA = {
  pl: 'Jedna kropka to milion domen. Trzy czarne kreski i dwie puste kapsułki to przykład wyniku: poprawki na start i zablokowane roboty AI.',
  en: 'One dot is a million domains. The three black ticks and two hollow capsules are an example result: first fixes and blocked AI crawlers.',
  de: 'Ein Punkt steht für eine Million Domains. Die drei schwarzen Striche und zwei leeren Kapseln sind ein Beispielergebnis: erste Korrekturen und gesperrte KI-Crawler.',
};

export default function TarczaDiagnostyki({ lang }) {
  const j = lang === 'pl' || lang === 'de' ? lang : 'en';
  return (
    <figure className="tarcza-figura">
      <div role="img" aria-label={OPIS[j]}>
        <Tarcza wariant="duzy" />
        <Tarcza wariant="maly" />
      </div>
      <figcaption className="tarcza-legenda">{LEGENDA[j]}</figcaption>
    </figure>
  );
}
