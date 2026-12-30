// Płaskie rysunki wyników czterech narzędzi (proste kształty w czterech kolorach marki, dane przykładowe).
import { AUTORYTET_PRZYKLAD, BOTY, PODPISY, kwotyPrzyklad } from '@/lib/nowa/narzedzia';

const Plotno = ({ opis, children, klasa, wys = 420 }) => (
  <svg className={`nn-rys nn-rys--${klasa}`} viewBox={`0 0 560 ${wys}`} role="img" aria-label={opis}>{children}</svg>
);

// Skala 0-100: my na pomarańczowo, trzech konkurentów na biało, na czarnej karcie.
function Autorytet({ t }) {
  const nazwy = [t.domena, `${t.konkurent} A`, `${t.konkurent} B`, `${t.konkurent} C`];
  return (
    <Plotno klasa="autorytet" opis={`${t.autorytet}: ${nazwy.map((n, i) => `${n} ${AUTORYTET_PRZYKLAD[i]}`).join(', ')}`}>
      <rect className="f-czarny" width="560" height="420" rx="32" />
      {nazwy.map((n, i) => {
        const y = 52 + i * 80;
        const szer = AUTORYTET_PRZYKLAD[i] * 4.8;
        return (
          <g key={n}>
            <text className={i ? 'f-bialy' : 'f-pomarancz'} x="40" y={y} fontSize="24">{n}</text>
            <text className={i ? 'f-bialy' : 'f-pomarancz'} x="520" y={y} fontSize="32" textAnchor="end">{AUTORYTET_PRZYKLAD[i]}</text>
            <rect className="f-tor" x="40" y={y + 14} width="480" height="18" rx="9" />
            <rect className={`nn-slupek ${i ? 'f-bialy' : 'f-pomarancz'}`} x="40" y={y + 14} width={szer} height="18" rx="9" />
          </g>
        );
      })}
      <text className="f-szary" x="40" y="388" fontSize="24">0</text>
      <text className="f-szary" x="520" y="388" fontSize="24" textAnchor="end">100</text>
      <text className="f-szary" x="280" y="388" fontSize="24" textAnchor="middle">{t.przyklad}</text>
    </Plotno>
  );
}

// Dwie kwoty: ostrożna na białej karcie, optymistyczna na czarnej, pod nimi podpis, że to przykład.
function Kalkulator({ t, lang }) {
  const [a, b] = kwotyPrzyklad(lang);
  return (
    <Plotno klasa="kalkulator" wys={476} opis={`${t.zysk}, ${t.przyklad}: ${t.ostroznie} ${a}, ${t.optymistycznie} ${b}`}>
      <rect className="f-bialy" width="440" height="184" rx="32" />
      <text className="f-szary" x="36" y="54" fontSize="24">{t.ostroznie}</text>
      <text className="f-czarny nn-kwota" x="36" y="146" fontSize="80">{a}</text>
      <g className="nn-druga">
        <rect className="f-czarny" x="40" y="200" width="520" height="220" rx="32" />
        <text className="f-szary-jasny" x="76" y="256" fontSize="24">{t.optymistycznie}</text>
        <text className="f-bialy nn-kwota" x="76" y="366" fontSize="104">{b}</text>
      </g>
      <text className="f-czarny" x="560" y="466" fontSize="24" textAnchor="end">{`${t.zysk} · ${t.przyklad}`}</text>
    </Plotno>
  );
}

// Plik llms.txt: czarna belka z nazwą i dziesięć botów z ptaszkiem.
function Llms({ t }) {
  return (
    <Plotno klasa="llms" opis={`${t.llms}: ${BOTY.join(', ')}`}>
      <rect className="f-bialy" width="560" height="420" rx="32" />
      <path className="f-czarny" d="M0 32A32 32 0 0 1 32 0H528a32 32 0 0 1 32 32v66H0z" />
      <text className="f-bialy" x="36" y="62" fontSize="36">/llms.txt</text>
      <text className="f-szary-jasny" x="524" y="60" fontSize="24" textAnchor="end">{t.przyklad}</text>
      {BOTY.map((bot, i) => {
        const x = i < 5 ? 28 : 290;
        const y = 142 + (i % 5) * 58;
        return (
          <g key={bot} className="nn-bot">
            <circle className="f-pomarancz" cx={x + 14} cy={y} r="14" />
            <path className="s-bialy" d={`M${x + 7} ${y}l5 5 9-10`} />
            <text className="f-czarny" x={x + 36} y={y + 8} fontSize="22">{bot}</text>
          </g>
        );
      })}
    </Plotno>
  );
}

// Makieta: okno przeglądarki i telefon z tym samym układem strony.
function Makieta({ t }) {
  return (
    <Plotno klasa="makieta" opis={t.makieta}>
      <rect className="f-brzoskwinia" width="500" height="370" rx="28" />
      <circle className="f-czarny" cx="34" cy="32" r="8" />
      <circle className="f-czarny" cx="60" cy="32" r="8" />
      <circle className="f-czarny" cx="86" cy="32" r="8" />
      <rect className="f-bialy" x="116" y="20" width="220" height="24" rx="12" />
      <rect className="f-bialy" x="24" y="66" width="452" height="280" rx="16" />
      <rect className="f-czarny" x="48" y="92" width="232" height="24" rx="12" />
      <rect className="f-czarny" x="48" y="128" width="176" height="24" rx="12" />
      <rect className="f-kreska" x="48" y="176" width="208" height="12" rx="6" />
      <rect className="f-kreska" x="48" y="198" width="168" height="12" rx="6" />
      <rect className="f-pomarancz" x="48" y="234" width="132" height="44" rx="22" />
      <rect className="f-pomarancz" x="300" y="90" width="152" height="188" rx="20" />
      <rect className="f-brzoskwinia" x="48" y="306" width="126" height="40" rx="10" />
      <rect className="f-brzoskwinia" x="188" y="306" width="126" height="40" rx="10" />
      <g className="nn-telefon">
        <rect className="f-czarny" x="376" y="128" width="184" height="292" rx="38" />
        <rect className="f-bialy" x="387" y="139" width="162" height="270" rx="28" />
        <rect className="f-czarny" x="440" y="148" width="56" height="16" rx="8" />
        <rect className="f-pomarancz" x="401" y="178" width="134" height="92" rx="16" />
        <rect className="f-czarny" x="401" y="286" width="120" height="16" rx="8" />
        <rect className="f-czarny" x="401" y="310" width="88" height="16" rx="8" />
        <rect className="f-kreska" x="401" y="340" width="112" height="10" rx="5" />
        <rect className="f-czarny" x="401" y="364" width="134" height="32" rx="16" />
      </g>
    </Plotno>
  );
}

const RYSUNKI = {
  'autorytet-domeny': Autorytet,
  'kalkulator-strat-seo': Kalkulator,
  'generator-llms-txt': Llms,
  'makieta-redesignu': Makieta,
};

export default function RysunekNarzedzia({ id, lang }) {
  const Rysunek = RYSUNKI[id];
  return Rysunek ? <Rysunek t={PODPISY[lang]} lang={lang} /> : null;
}
