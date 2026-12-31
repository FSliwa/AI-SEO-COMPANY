// Przedmiot w hero stron z components/StronaTresci.jsx. Liczby wyłącznie z danych tej strony (tabele i serie).
import R12Slupki from './R12Slupki';

const wiersz = (p, sekcja, id) => p.sections.find((s) => s.id === sekcja)?.tabela?.rows?.find((r) => r.id === id);
const procent = (t) => Number.parseFloat(String(t).replace(',', '.'));

function Udzialy({ pozycje, podpis }) {
  return (
    <>
      <ul className="r12-udzialy">
        {pozycje.map(([wartosc, nazwa]) => (
          <li key={nazwa}>
            <strong>{wartosc}</strong>
            <span>{nazwa}</span>
            <i aria-hidden="true" style={{ '--v': procent(wartosc) }} />
          </li>
        ))}
      </ul>
      <p className="r12-podpis">{podpis}</p>
    </>
  );
}

export default function przedmiotStrony(p) {
  if (p.sciezka === '/b2b-seo-agency') {
    const seria = p.sections.find((s) => s.seria)?.seria;
    const suma = wiersz(p, 'client-results', 'stefbud');
    if (!seria || !suma) return null;
    return (
      <div className="r12-wynik">
        <span className="r12-wynik-liczba">{suma.clicks}</span>
        <span className="r12-wynik-nazwa">clicks from Google, {seria.nazwa}</span>
        <span className="r12-wynik-okres">Sep 6 - Nov 20, 2026, week by week (Search Console)</span>
        <R12Slupki seria={seria.dane} en opis={`Weekly clicks, ${seria.nazwa}`} />
      </div>
    );
  }
  if (p.sciezka === '/pozycjonowanie-stron-w-niemczech') {
    const g = wiersz(p, 'rynek-niemiecki-w-liczbach', 'google');
    const b = wiersz(p, 'rynek-niemiecki-w-liczbach', 'bing');
    if (!g || !b) return null;
    return <Udzialy pozycje={[[g.niemcy, 'Google w Niemczech'], [b.niemcy, 'Bing w Niemczech']]} podpis="Udział w wyszukiwaniach, wszystkie urządzenia, listopad 2026 (Statcounter)" />;
  }
  if (p.sciezka === '/seo-agency-poland') {
    const w = p.sections.find((s) => s.id === 'polish-search-market')?.tabela?.rows?.[0];
    const czesci = Object.values(w ?? {}).find((v) => /^Google [\d.]+%/.test(v))?.split(', ');
    if (!czesci) return null;
    return (
      <Udzialy
        pozycje={czesci.slice(0, 2).map((c) => { const [nazwa, wartosc] = c.split(' '); return [wartosc, `${nazwa} in Poland`]; })}
        podpis="Search share, all platforms, November 2026 (Statcounter)"
      />
    );
  }
  if (p.sciezka === '/ai-visibility-tracking') {
    return (
      <>
        <ul className="r12-pomiar">
          {['ChatGPT', 'Perplexity', 'Gemini', 'Google AI Overviews'].map((n) => (
            <li key={n} tabIndex={0}>
              <span>{n}</span>
              <i aria-hidden="true">{Array.from({ length: 30 }, (_, i) => <b key={i} />)}</i>
            </li>
          ))}
        </ul>
        <p className="r12-podpis">30 questions every week, each sent to four sources. One dot is one answer.</p>
      </>
    );
  }
  return null;
}
