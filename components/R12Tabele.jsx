// Dwie tabele ze stron treściowych w innym układzie: pakiety jako dwa pola z wielką ceną, pierwsze miesiące
// jako oś. Znaczniki tabeli, id, podpis i komórki zostają; słowa te same co w danych.

export function R12Pakiety({ tabela }) {
  const [zakres, a, b] = tabela.columns;
  const [cena, ...reszta] = tabela.rows;
  return (
    <div className="b2b-ceny">
      <table id={tabela.id}>
        <caption>{tabela.caption}</caption>
        <thead>
          <tr><th scope="col">{zakres.label}</th><th scope="col">{a.label}</th><th scope="col">{b.label}</th></tr>
        </thead>
        <tbody>
          {[cena, ...reszta].map((r, i) => (
            <tr key={r.id} className={i ? undefined : 'b2b-cena'}>
              <th scope="row">{r[zakres.key]}</th>
              <td>{r[a.key]}</td>
              <td>{r[b.key]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function R12Os({ tabela }) {
  const [miesiac, praca, odCiebie] = tabela.columns;
  return (
    <div className="r12-miesiace">
      <table id={tabela.id}>
        <caption>{tabela.caption}</caption>
        <thead>
          <tr>{tabela.columns.map((c) => <th key={c.key} scope="col">{c.label}</th>)}</tr>
        </thead>
        <tbody>
          {tabela.rows.map((r) => (
            <tr key={r.id}>
              <th scope="row">{r[miesiac.key]}</th>
              <td>{r[praca.key]}</td>
              <td><small>{odCiebie.label}</small>{r[odCiebie.key]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
