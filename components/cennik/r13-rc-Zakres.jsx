'use client';

// Runda 13: „Co obejmuje cennik”. Jeden przedmiot (miesięczny pakiet: treści, audyt, linki, frazy) i tekst, który go
// opisuje. Wskazana albo czytana fraza zapala część przedmiotu, a wskazana część zapala frazę. Teksty pakietów są
// w tej samej kolejności co wcześniej (R12Pakiety). Bez JS przedmiot i tekst są w całości, przełącznik to radio.
import { useEffect, useRef } from 'react';
import useWejscie from '@/components/nowa/r13-useWejscie';

export function RcScena({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let wskazane = null;
    let przypiete = null;
    let czytane = null;
    const cel = (e) => e.target.closest?.('[data-rc]') ?? null;
    const maluj = () => {
      const akt = wskazane || przypiete || czytane || '';
      el.dataset.akt = akt;
      el.querySelectorAll('[data-rc]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.rc === przypiete)));
    };
    const nad = (e) => { if (e.pointerType === 'mouse') { wskazane = cel(e)?.dataset.rc ?? null; maluj(); } };
    const fokus = (e) => { const c = cel(e); if (c?.matches(':focus-visible')) { wskazane = c.dataset.rc; maluj(); } };
    const bezFokusu = () => { wskazane = null; maluj(); };
    const klik = (e) => {
      const c = cel(e);
      if (!c) return;
      przypiete = przypiete === c.dataset.rc ? null : c.dataset.rc;
      wskazane = null;
      maluj();
    };
    const klawisz = (e) => {
      if (e.target.getAttribute?.('role') === 'button' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); klik(e); }
    };
    const zdarzenia = [['pointerover', nad], ['pointerleave', bezFokusu], ['focusin', fokus], ['focusout', bezFokusu], ['click', klik], ['keydown', klawisz]];
    zdarzenia.forEach(([n, f]) => el.addEventListener(n, f));

    // Czytanie: fragment zdania, który przechodzi przez środek okna, zapala swoją część.
    const widoczne = new Set();
    const fragmenty = [...el.querySelectorAll('[data-rc-czyt]')];
    const o = 'IntersectionObserver' in window && new IntersectionObserver((wpisy) => {
      wpisy.forEach((w) => (w.isIntersecting ? widoczne.add(w.target) : widoczne.delete(w.target)));
      const nowe = fragmenty.find((f) => widoczne.has(f))?.dataset.rcCzyt ?? null;
      if (nowe !== czytane) { czytane = nowe; przypiete = null; maluj(); }
    }, { rootMargin: '-44% 0px -50% 0px' });
    if (o) fragmenty.forEach((f) => o.observe(f));
    maluj();
    return () => { zdarzenia.forEach(([n, f]) => el.removeEventListener(n, f)); if (o) o.disconnect(); };
  }, []);
  return <div ref={ref} className="rc-blok1">{children}</div>;
}

// Fraza w akapicie, która steruje przedmiotem.
export function RcFraza({ cz, children }) {
  return <span className="rc-fraza" role="button" tabIndex={0} aria-pressed="false" data-rc={cz}>{children}</span>;
}

const D = {
  pl: {
    nazwa: 'Zakres pakietu', audyt: 'Audyt techniczny', do: 'do ',
    cena: [['od 1 900 zł', ' netto / mies.'], ['2 500 zł', ' netto / mies.']],
    frazy: 'fraz kluczowych', tresci: 'treści miesięcznie', linki: 'linki miesięcznie',
  },
  en: {
    nazwa: 'Package scope', audyt: 'Technical audit', do: 'up to ',
    cena: [['from €450', ' net / month'], ['€590', ' net / month']],
    frazy: 'keywords', tresci: 'content pieces a month', linki: 'links a month',
  },
};

const Liczba = ({ a, b, przed }) => (
  <strong className="rc-liczba">
    <span className="rc-std">{przed && <small>{przed}</small>}{a}</span>
    <span className="rc-prm">{przed && <small>{przed}</small>}{b}</span>
  </strong>
);

// Kartki z treściami: dwie w Standard, cztery w Premium. Kreski po prawej prowadzą do strony klienta.
const KARTKI = [[14, 16], [92, 16], [14, 96], [92, 96]];
const RysTresci = () => (
  <svg viewBox="0 0 180 176" aria-hidden="true" focusable="false">
    {KARTKI.map(([x, y], i) => (
      <g key={i} className={`rc-el${i > 1 ? ' rc-el--prm' : ''}`} style={{ '--i': i }}>
        <path className="rc-kartka" d={`M${x + 8} ${y}h46l20 20v42a8 8 0 0 1-8 8H${x + 8}a8 8 0 0 1-8-8V${y + 8}a8 8 0 0 1 8-8z`} />
        <path className="rc-rog" d={`M${x + 54} ${y}v14a6 6 0 0 0 6 6h14z`} />
        <text x={x + 36} y={y + 50} textAnchor="middle">Aa</text>
      </g>
    ))}
  </svg>
);

// Odnośniki: kółka połączone ze stroną klienta po lewej.
const WEZLY = [[112, 34], [142, 88], [112, 142], [70, 88]];
const RysLinki = () => (
  <svg viewBox="0 0 180 176" aria-hidden="true" focusable="false">
    {[0, 1, 3, 2].map((n, i) => {
      const [x, y] = WEZLY[n];
      return (
        <g key={n} className={`rc-el${i > 1 ? ' rc-el--prm' : ''}`} style={{ '--i': i }}>
          <path className="rc-nitka" d={`M0 88L${x} ${y}`} />
          <circle className="rc-wezel" cx={x} cy={y} r="22" />
          <path className="rc-ogniwo" d={`M${x - 3} ${y + 3}l6-6M${x - 1} ${y - 5}l3-3a5.6 5.6 0 0 1 8 8l-3 3M${x + 1} ${y + 5}l-3 3a5.6 5.6 0 0 1-8-8l3-3`} />
        </g>
      );
    })}
  </svg>
);

// Strona klienta pod lupą: audyt i trzy wskaźniki z akapitu (Core Web Vitals), bez wartości.
const RysAudyt = () => (
  <svg viewBox="0 0 220 176" aria-hidden="true" focusable="false">
    <rect className="rc-okno" x="10" y="8" width="200" height="160" rx="18" />
    <path className="rc-pasek" d="M10 40V26a18 18 0 0 1 18-18h164a18 18 0 0 1 18 18v14z" />
    <circle cx="30" cy="24" r="5" fill="#111111" /><circle cx="48" cy="24" r="5" fill="#111111" />
    {['LCP', 'INP', 'CLS'].map((t, i) => (
      <g key={t} className="rc-wsk" style={{ '--i': i }}>
        <circle cx="36" cy={68 + i * 36} r="12" />
        <path d={`M30 ${68 + i * 36}l4.5 4.5 8-9`} />
        <text x="58" y={74 + i * 36}>{t}</text>
      </g>
    ))}
    <g className="rc-lupa">
      <circle cx="146" cy="96" r="38" />
      <path d="M173 124l24 26" />
    </g>
  </svg>
);

export function RcPaczka({ lang }) {
  const d = D[lang === 'en' ? 'en' : 'pl'];
  const ref = useWejscie(0.3);
  return (
    <fieldset className="rc-paczka" ref={ref} data-bez-wejscia="">
      <legend className="sr-only">{d.nazwa}</legend>
      <div className="rc-wybor">
        <label><input type="radio" name="rc-pakiet" value="standard" defaultChecked /><span>SEO Standard</span></label>
        <label><input type="radio" name="rc-pakiet" value="premium" /><span>SEO Premium</span></label>
      </div>
      <ul className="rc-czesci">
        <li className="rc-cz rc-cz--frazy">
          <Liczba a={20} b={50} przed={d.do} />
          <span className="rc-opis">{d.frazy}</span>
          <i className="rc-kropki" aria-hidden="true">
            {Array.from({ length: 50 }, (_, i) => <b key={i} className={i < 20 ? undefined : 'rc-el--prm'} style={{ '--i': i }} />)}
          </i>
        </li>
        <li className="rc-cz rc-cz--tresci">
          <button type="button" data-rc="tresci" aria-pressed="false">
            <RysTresci />
            <Liczba a={2} b={4} />
            <span className="rc-opis">{d.tresci}</span>
          </button>
        </li>
        <li className="rc-cz rc-cz--linki">
          <button type="button" data-rc="linki" aria-pressed="false">
            <RysLinki />
            <Liczba a={2} b={4} />
            <span className="rc-opis">{d.linki}</span>
          </button>
        </li>
      </ul>
      <button type="button" className="rc-cz rc-cz--audyt" data-rc="audyt" aria-pressed="false">
        <RysAudyt />
        <span className="rc-opis">{d.audyt}</span>
      </button>
      <p className="rc-ceny">
        {d.cena.map(([kwota, okres], i) => (
          <span key={kwota} className={i ? 'rc-c-prm' : 'rc-c-std'}><b>{kwota}</b><small>{okres}</small></span>
        ))}
      </p>
    </fieldset>
  );
}
