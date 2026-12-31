'use client';
// Runda 12: przedmioty strony /pozycjonowanie-w-ai (pytania ze spisem, pomiar z paskami, lista kontrolna,
// kafle techniczne, nazwy usługi). Słowa przychodzą z GeoPageClient bez zmian; duże liczby i hasła są
// powtórzeniem z treści (aria-hidden).
import { useEffect, useState } from 'react';

// karty: { id, pytanie, odpowiedz, liczby?, zrodlo?, wiecej? } (zrodlo i wiecej to gotowe węzły).
export function Pytania({ karty, etykieta = 'Spis pytań' }) {
  const [aktywne, ustaw] = useState(karty[0]?.id);
  useEffect(() => {
    let ramka = 0;
    const licz = () => {
      ramka = 0;
      let id = karty[0]?.id;
      for (const k of karty) {
        const el = document.getElementById(k.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) id = k.id;
      }
      ustaw(id);
    };
    const przewin = () => { if (!ramka) ramka = requestAnimationFrame(licz); };
    window.addEventListener('scroll', przewin, { passive: true });
    licz();
    return () => { window.removeEventListener('scroll', przewin); cancelAnimationFrame(ramka); };
  }, [karty]);

  return (
    <div className="r12p">
      <nav className="r12p-spis" aria-label={etykieta} data-bez-wejscia="">
        {karty.map((k) => (
          <a key={k.id} href={`#${k.id}`} aria-current={aktywne === k.id ? 'true' : undefined}>{k.pytanie}</a>
        ))}
      </nav>
      <ul className="r12p-lista">
        {karty.map((k, i) => (
          <li key={k.id} id={k.id}>
            <input type="checkbox" className="r12p-przel" id={`p-${k.id}`} defaultChecked={i === 0} aria-label={k.pytanie} />
            <label htmlFor={`p-${k.id}`} className="r12p-glowa">
              <h3>{k.pytanie}</h3>
              <i aria-hidden="true" />
            </label>
            <div className="r12p-zwoj">
              <div>
                <p>{k.odpowiedz}</p>
                {k.zrodlo}
                {k.wiecej}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Proporcja paska z samego zdania wyniku („59 z 62”, „59 von 62”).
export function Pomiar({ kolumny, wiersze, podpis, metoda, metodaTytul = 'Metoda pomiaru' }) {
  const [kp, kw, kpr] = kolumny.map((k) => k.key);
  return (
    <div className="r12m">
      <p className="r12m-podpis" id="r12m-podpis">{podpis}</p>
      <table className="r12m-tabela" aria-labelledby="r12m-podpis">
        <thead>
          <tr>{kolumny.map((k) => <th key={k.key} scope="col">{k.label}</th>)}</tr>
        </thead>
        <tbody>
          {wiersze.map((w, i) => {
            const m = /(\d+) (z|von) (\d+)/.exec(String(w[kw]));
            const u = m ? Number(m[1]) / Number(m[3]) : 0;
            return (
              <tr key={w.id ?? i} style={{ '--u': u, '--i': i }} data-w-oknie="" data-zero={u === 0 ? '' : undefined}>
                <th scope="row">{w[kp]}</th>
                <td className="r12m-wynik">
                  <span className="r12m-tor" aria-hidden="true"><b /></span>
                  <span className="r12m-zdanie">{w[kw]}</span>
                </td>
                <td className="r12m-proba">{w[kpr]}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {metoda && (
        <details className="r12m-metoda">
          <summary>{metodaTytul}<i aria-hidden="true" /></summary>
          <p>{metoda}</p>
        </details>
      )}
    </div>
  );
}

export function ListaKontrolna({ tytul, pytania }) {
  return (
    <div className="r12l">
      <h3>{tytul}</h3>
      <span className="r12l-kropki" aria-hidden="true">{pytania.map((p) => <i key={p} />)}</span>
      <ol>
        {pytania.map((p) => (
          <li key={p}>
            <label>
              <input type="checkbox" />
              <span>{p}</span>
            </label>
          </li>
        ))}
      </ol>
    </div>
  );
}
