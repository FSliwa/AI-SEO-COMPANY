'use client';

// „6 pytań do agencji”: nadal tabela, ale odpowiedzi rozwijają się pod pytaniem. Treść jest w HTML z serwera.
import { useState } from 'react';

export default function R12Pytajnik({ tabela }) {
  const [wybor, setWybor] = useState(0);
  const [q, ...odpowiedzi] = tabela.columns;
  return (
    <div className="r12-pytajnik">
      <table id={tabela.id}>
        <caption>{tabela.caption}</caption>
        <thead>
          <tr>{tabela.columns.map((c) => <th key={c.key} scope="col">{c.label}</th>)}</tr>
        </thead>
        <tbody>
          {tabela.rows.map((r, i) => (
            <tr key={r.id} className={i === wybor ? 'r12-otwarte' : undefined}>
              <th scope="row">
                <button type="button" aria-expanded={i === wybor} onClick={() => setWybor(i === wybor ? -1 : i)}>
                  <span>{r[q.key]}</span><i aria-hidden="true" />
                </button>
              </th>
              {odpowiedzi.map((c) => (
                <td key={c.key}>
                  <div><div><small>{c.label}</small>{r[c.key]}</div></div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
