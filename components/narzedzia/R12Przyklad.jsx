// Runda 12: przykładowy wynik jako przedmiot z HTML zamiast wysokiego zrzutu. Liczby i nazwy problemów są z tego
// samego zrzutu, który zostaje pod „Powiększ przykład” (dane demonstracyjne, patrz podpis pod figurą).
const T = {
  pl: {
    przyklad: 'przykład', ocena: 'ocena SEO', kat: ['Techniczne', 'Treść', 'Wydajność', 'Gotowość na AI'],
    problemy: [['Błąd', 'Brak nagłówka H1'], ['Ostrzeżenie', 'Brak opisu meta'], ['Ostrzeżenie', 'robots.txt blokuje boty wyszukiwania AI']],
    strata: ['331 zł', 'do', '8751 zł'], mies: 'zysku miesięcznie', kol: [['Brak pozycji w Google', '16-7806 zł'], ['Brak poleceń w AI', '315-945 zł'], ['Utraceni klienci', '0,1-3,1']],
    wid: 'widoczność w AI', odp: '3 z 13 odpowiedzi', silnik: 'Silnik', pyt: 'Pytanie', tak: 'firma wymieniona', nie: 'brak firmy', ai: 'Przegląd AI w Google',
  },
  en: {
    przyklad: 'example', ocena: 'SEO score', kat: ['Technical', 'Content', 'Performance', 'AI readiness'],
    problemy: [['Error', 'Missing H1 heading'], ['Warning', 'Missing meta description'], ['Warning', 'robots.txt blocks AI bots']],
    strata: ['PLN 331', 'to', 'PLN 8,751'], mies: 'of profit a month', kol: [['No Google rankings', 'PLN 16-7,806'], ['No AI recommendations', 'PLN 315-945'], ['Lost customers', '0.1-3.1']],
    wid: 'AI visibility', odp: '3 of 13 answers', silnik: 'Engine', pyt: 'Question', tak: 'business named', nie: 'not named', ai: 'Google AI Overviews',
  },
  de: {
    przyklad: 'Beispiel', ocena: 'SEO-Wert', kat: ['Technik', 'Inhalt', 'Leistung', 'KI-Bereitschaft'],
    problemy: [['Fehler', 'H1-Überschrift fehlt'], ['Warnung', 'Meta-Beschreibung fehlt'], ['Warnung', 'robots.txt blockiert KI-Bots']],
  },
};
const OCENY = [84, 62, 68, 70];
const SIATKA = [['ChatGPT', [1, 0, 0]], ['Gemini', [0, 0, 0]], ['Perplexity', [1, 1, 0]], ['Claude', [0, 0, 0]], [null, [0, null, null]]];

function Pierscien({ n, opis }) {
  return (
    <div className="r12w-pierscien">
      <svg viewBox="0 0 180 180" aria-hidden="true">
        <circle cx="90" cy="90" r="78" />
        <circle cx="90" cy="90" r="78" pathLength="100" style={{ '--n': n }} />
      </svg>
      <span><b>{n}</b>{opis}</span>
    </div>
  );
}

export default function R12Przyklad({ rodzaj, locale }) {
  const t = T[locale] ?? T.pl;
  return (
    <div className={`r12w r12w--${rodzaj}`} data-w-oknie="" data-bez-wejscia="">
      <p className="r12w-znak">{t.przyklad}</p>
      {rodzaj === 'audyt' && (
        <>
          <Pierscien n={71} opis={t.ocena} />
          <ul className="r12w-paski">
            {t.kat.map((k, i) => (
              <li key={k} style={{ '--n': OCENY[i], '--i': i }}><span>{k}</span><b>{OCENY[i]}</b><i aria-hidden="true" /></li>
            ))}
          </ul>
          <ul className="r12w-problemy">
            {t.problemy.map(([typ, co], i) => (
              <li key={co}><em className={i === 0 ? 'r12w-blad' : undefined}>{typ}</em>{co}</li>
            ))}
          </ul>
        </>
      )}
      {rodzaj === 'kalkulator' && (
        <>
          <p className="r12w-strata"><span>{t.strata[0]}</span> <em>{t.strata[1]}</em> <span>{t.strata[2]}</span></p>
          <p className="r12w-mies">{t.mies}</p>
          <ul className="r12w-kol">
            {t.kol.map(([k, v]) => <li key={k}><b>{v}</b><span>{k}</span></li>)}
          </ul>
        </>
      )}
      {rodzaj === 'widocznosc' && (
        <>
          <div className="r12w-wynik">
            <Pierscien n={23} opis={t.wid} />
            <p>{t.odp}</p>
          </div>
          <table className="r12w-siatka">
            <thead><tr><th scope="col">{t.silnik}</th>{[1, 2, 3].map((n) => <th key={n} scope="col"><span>{t.pyt} </span>{n}</th>)}</tr></thead>
            <tbody>
              {SIATKA.map(([nazwa, pola], w) => (
                <tr key={w}>
                  <th scope="row">{nazwa ?? t.ai}</th>
                  {pola.map((v, k) => (
                    <td key={k}>
                      {v === null ? <span className="r12w-pole r12w-pole--brak">-</span> : <span className={`r12w-pole${v ? ' r12w-pole--tak' : ''}`} style={{ '--i': w * 3 + k }} title={v ? t.tak : t.nie}>{v ? '\u2713' : '\u00d7'}</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
