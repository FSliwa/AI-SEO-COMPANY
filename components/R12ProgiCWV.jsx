// Progi LCP, INP i CLS jako skale. Liczby te same, co w akapicie pod spodem (web.dev: Web Vitals).
// Wybór oceny to radio bez JavaScriptu: zapala tę samą strefę na trzech skalach i pokazuje jej próg.
const SKALE = [
  { id: 'LCP', progi: ['2,5 s', '4,0 s'], czesci: [2.5, 1.5, 1.5] },
  { id: 'INP', progi: ['200 ms', '500 ms'], czesci: [200, 300, 200] },
  { id: 'CLS', progi: ['0,1', '0,25'], czesci: [0.1, 0.15, 0.1] },
];

export default function R12ProgiCWV({ en = false }) {
  const t = en
    ? { oceny: ['good', 'needs improvement', 'poor'], grupa: 'Rating', zakres: ([a, b]) => [`up to ${a}`, `${a} to ${b}`, `above ${b}`] }
    : { oceny: ['dobry', 'do poprawy', 'słaby'], grupa: 'Ocena', zakres: ([a, b]) => [`do ${a}`, `${a} do ${b}`, `powyżej ${b}`] };
  const liczba = (x) => (en ? x.replace(',', '.') : x);
  return (
    <fieldset className="r12-cwv" data-bez-wejscia="">
      <legend className="sr-only">{t.grupa}</legend>
      <div className="r12-cwv-wybor">
        {t.oceny.map((o, i) => (
          <label key={o}>
            <input type="radio" name="r12-cwv" value={i} defaultChecked={i === 0} />
            <span>{o}</span>
          </label>
        ))}
      </div>
      <div className="r12-cwv-skale">
        {SKALE.map((s) => {
          const progi = s.progi.map(liczba);
          return (
            <div key={s.id} className="r12-cwv-skala">
              <p className="r12-cwv-nazwa">{s.id}</p>
              <p className="r12-cwv-liczby">{t.zakres(progi).map((z) => <span key={z}>{z}</span>)}</p>
              <div className="r12-cwv-pasek" data-w-oknie="" aria-hidden="true">
                {s.czesci.map((c, i) => <span key={i} style={{ flexGrow: c / s.czesci.reduce((a, b) => a + b) }} />)}
              </div>
              <p className="r12-cwv-os" aria-hidden="true">
                {progi.map((p, i) => <span key={p} style={{ left: `${(100 * s.czesci.slice(0, i + 1).reduce((a, b) => a + b)) / s.czesci.reduce((a, b) => a + b)}%` }}>{p}</span>)}
              </p>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
