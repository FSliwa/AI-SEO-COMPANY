// Sceny do hero (runda 9), w tym samym języku form co components/Figura.jsx: płaskie bryły w palecie marki.
// Ruch: warstwy za myszą (data-wskaznik na kontenerze) i przy przewijaniu (um.css). Stan bez ruchu = gotowy rysunek.
// Rysunki są ozdobą, więc aria-hidden.

const Svg = ({ klasa, children, viewBox = '0 0 480 420' }) => (
  <svg className={`um-scena ${klasa}`} viewBox={viewBox} aria-hidden="true" focusable="false">{children}</svg>
);

/** Wizytówka: karta firmy na mapie i pinezka, która przy przewijaniu siada na karcie. */
export function ScenaWizytowka() {
  return (
    <Svg klasa="um-scena-wizytowka">
      <g className="um-w1" stroke="#FFFFFF" fill="none" strokeLinecap="round">
        <path d="M-20 96 500 40" strokeWidth="26" />
        <path d="M-20 322 500 268" strokeWidth="18" />
        <path d="M92-20 150 440" strokeWidth="18" />
        <path d="M352-20 408 440" strokeWidth="26" />
      </g>
      <g className="um-w2">
        <rect x="62" y="172" width="356" height="226" rx="24" fill="#FFFFFF" />
        <rect x="62" y="172" width="356" height="70" rx="24" fill="#111111" />
        <rect x="62" y="214" width="356" height="28" fill="#111111" />
        <rect x="88" y="196" width="170" height="20" rx="10" fill="#FFFFFF" />
        <rect x="88" y="264" width="120" height="12" rx="6" fill="#111111" />
        {[224, 246, 268, 290, 312].map((x, i) => <circle key={x} cx={x + 8} cy="270" r="8" fill={i < 4 ? '#E1532C' : '#FBE6DD'} />)}
        <rect x="88" y="290" width="270" height="10" rx="5" fill="#CAC6C3" />
        <rect x="88" y="312" width="214" height="10" rx="5" fill="#CAC6C3" />
        <rect x="88" y="340" width="96" height="34" rx="17" fill="#E1532C" />
        <rect x="196" y="340" width="96" height="34" rx="17" fill="#FBE6DD" />
        <rect x="304" y="340" width="90" height="34" rx="17" fill="#FBE6DD" />
      </g>
      <ellipse className="um-cien" cx="338" cy="180" rx="38" ry="9" fill="#111111" opacity=".22" />
      <g className="um-w3">
        <g className="um-pin">
          <path d="M338 180c-44-55-70-87-70-120a70 70 0 0 1 140 0c0 33-26 65-70 120Zm0-94a27 27 0 1 0 0-54 27 27 0 0 0 0 54Z" fill="#E1532C" fillRule="evenodd" />
        </g>
      </g>
    </Svg>
  );
}

/** Copywriting: kartka z tekstem, w której zdanie zaznacza się przy przewijaniu. */
export function ScenaTekst() {
  const linia = (x, y, w, k = '#CAC6C3') => <rect key={y} x={x} y={y} width={w} height="12" rx="6" fill={k} />;
  return (
    <Svg klasa="um-scena-tekst">
      <g className="um-w1"><rect x="96" y="18" width="340" height="372" rx="24" fill="#F06A45" transform="rotate(5 266 204)" /></g>
      <g className="um-w2">
        <rect x="56" y="30" width="356" height="372" rx="24" fill="#FFFFFF" />
        <rect x="90" y="68" width="222" height="30" rx="8" fill="#111111" />
        <rect x="90" y="108" width="142" height="30" rx="8" fill="#111111" />
        {linia(90, 166, 282)}{linia(90, 190, 250)}
        <g className="um-zaznacz">
          <rect x="82" y="214" width="298" height="30" rx="6" fill="#E1532C" />
          <rect x="82" y="248" width="214" height="30" rx="6" fill="#E1532C" />
        </g>
        {linia(90, 223, 282, '#111111')}{linia(90, 257, 198, '#111111')}
        {linia(90, 292, 266)}{linia(90, 316, 282)}{linia(90, 340, 176)}
      </g>
      <g className="um-w3"><g className="um-kursor"><rect x="296" y="244" width="8" height="42" rx="4" fill="#111111" /><rect x="288" y="240" width="24" height="7" rx="3.5" fill="#111111" /><rect x="288" y="283" width="24" height="7" rx="3.5" fill="#111111" /></g></g>
    </Svg>
  );
}

/** Link building: trzy ogniwa schodzą się w łańcuch, gdy przewijasz. */
export function ScenaLancuch() {
  const ogniwo = (cx, kolor) => <rect x={cx - 88} y="-54" width="176" height="108" rx="54" fill="none" stroke={kolor} strokeWidth="34" />;
  return (
    <Svg klasa="um-scena-lancuch">
      <g transform="translate(240 210) rotate(-32) scale(0.8)">
        <g className="um-og um-og--1">{ogniwo(-132, '#111111')}</g>
        <g className="um-og um-og--2">{ogniwo(0, '#E1532C')}</g>
        <g className="um-og um-og--3">{ogniwo(132, '#111111')}</g>
        {/* Przeplot: dolny łuk lewego ogniwa i górny łuk środkowego leżą na sąsiedzie. */}
        <g className="um-og um-og--1"><path d="M-44 0a54 54 0 0 1-54 54" fill="none" stroke="#111111" strokeWidth="34" /></g>
        <g className="um-og um-og--2"><path d="M88 0a54 54 0 0 0-54-54" fill="none" stroke="#E1532C" strokeWidth="34" /></g>
      </g>
    </Svg>
  );
}

/** Zmiana agencji: klucz i dokumenty przechodzą z jednego pola do drugiego. */
export function ScenaKlucz() {
  return (
    <Svg klasa="um-scena-klucz">
      <rect x="20" y="96" width="196" height="264" rx="28" fill="#FFFFFF" opacity=".14" />
      <rect x="264" y="96" width="196" height="264" rx="28" fill="#E1532C" />
      <g fill="#FFFFFF" opacity=".3">
        <rect x="52" y="310" width="132" height="14" rx="7" />
        <rect x="52" y="334" width="84" height="10" rx="5" />
      </g>
      <g fill="#111111">
        <rect x="296" y="310" width="132" height="14" rx="7" />
        <rect x="296" y="334" width="84" height="10" rx="5" />
      </g>
      <path d="M118 74C170 14 310 14 362 74" fill="none" stroke="#FFFFFF" strokeOpacity=".45" strokeWidth="8" strokeLinecap="round" strokeDasharray="2 22" />
      <g className="um-dok um-dok--1"><rect x="78" y="128" width="96" height="124" rx="12" fill="#CAC6C3" /><rect x="94" y="150" width="62" height="9" rx="4.5" fill="#111111" /><rect x="94" y="170" width="46" height="9" rx="4.5" fill="#111111" opacity=".4" /></g>
      <g className="um-dok um-dok--2"><rect x="62" y="150" width="96" height="124" rx="12" fill="#FBE6DD" /><rect x="78" y="172" width="62" height="9" rx="4.5" fill="#111111" /><rect x="78" y="192" width="46" height="9" rx="4.5" fill="#111111" opacity=".4" /></g>
      <g className="um-klucz">
        <g className="um-klucz-luk">
          <circle cx="82" cy="232" r="38" fill="none" stroke="#FFFFFF" strokeWidth="22" />
          <path d="M118 232h84M172 232v34M198 232v26" fill="none" stroke="#FFFFFF" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </Svg>
  );
}

/** Copywriting, proces: kartka, która zapełnia się razem z kolejnymi krokami (um.css). */
export function Kartka({ ile }) {
  return (
    <svg className="um-kartka" viewBox="0 0 320 400" aria-hidden="true" focusable="false">
      <rect x="0" y="0" width="320" height="400" rx="20" fill="#FFFFFF" />
      {Array.from({ length: ile }, (_, i) => {
        const y = 34 + i * 59;
        return (
          <g key={i} className={`um-blok um-blok--${i + 1}`}>
            <rect x="32" y={y} width={i === 0 ? 180 : 256} height={i === 0 ? 24 : 12} rx="6" fill={i === 3 ? '#E1532C' : '#111111'} />
            <rect x="32" y={y + 30} width={[256, 224, 244, 200, 232, 140][i % 6]} height="12" rx="6" fill="#CAC6C3" />
          </g>
        );
      })}
    </svg>
  );
}
