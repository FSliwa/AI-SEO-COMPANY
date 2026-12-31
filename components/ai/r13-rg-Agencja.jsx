'use client';
// Runda 13: osiem pytań do agencji połączonych ze zdaniami, które na nie odpowiadają. Wskazane lub zaznaczone
// pytanie zapala zdanie w polu obok, a wskazane zdanie zapala pytanie. Kolejność w HTML jak w tekście.
import { Fragment, useState } from 'react';

// zdanie: { id?, n } (n = tekst albo węzeł z linkiem). mapa: id zdania dla kolejnego pytania.
export default function AgencjaPytania({ lead, tytulMiesiac, miesiac, tytulLista, pytania, po = [], tytulPomiar, pomiar, mapa }) {
  const [wybor, ustaw] = useState({ q: 0, zd: mapa[0], ruszone: false });
  const [odhaczone, odhacz] = useState([]);
  const wskazPytanie = (i) => ustaw({ q: i, zd: mapa[i], ruszone: true });
  const wszystkie = [...lead, ...miesiac, ...po.flat(), ...pomiar];
  const zdanie = (z, i) => (
    <Fragment key={z.id ?? i}>
      {i > 0 && ' '}
      {z.id && mapa.includes(z.id) ? (
        <span
          className="rg-zd" data-on={wybor.zd === z.id ? '' : undefined}
          onPointerEnter={(e) => e.pointerType === 'mouse' && ustaw({ q: null, zd: z.id, ruszone: true })}
          onClick={() => ustaw({ q: null, zd: z.id, ruszone: true })}
        >{z.n}</span>
      ) : z.n}
    </Fragment>
  );
  return (
    <div className="rg-ag">
      <p className="rg-ag-lead">{lead.map(zdanie)}</p>
      <h3 className="rg-ag-h rg-ag-h1">{tytulMiesiac}</h3>
      <p className="rg-ag-p rg-ag-p1">{miesiac.map(zdanie)}</p>
      <div className="rg-ag-lista">
        <h3>{tytulLista}</h3>
        <span className="rg-ag-kropki" aria-hidden="true">{pytania.map((p, i) => <i key={p} data-on={odhaczone.includes(i) ? '' : undefined} />)}</span>
        <ol>
          {pytania.map((p, i) => {
            const on = wybor.q === i || (wybor.q === null && mapa[i] === wybor.zd);
            const odpowiedz = wszystkie.find((z) => z.id === mapa[i]);
            return (
              <li key={p} data-on={on ? '' : undefined} onPointerEnter={(e) => e.pointerType === 'mouse' && wskazPytanie(i)}>
                <label>
                  <input
                    type="checkbox" checked={odhaczone.includes(i)} onFocus={() => wskazPytanie(i)}
                    onChange={(e) => { odhacz(e.target.checked ? [...odhaczone, i] : odhaczone.filter((n) => n !== i)); wskazPytanie(i); }}
                  />
                  <span>{p}</span>
                </label>
                {wybor.ruszone && wybor.q === i && odpowiedz && <div className="rg-ag-pod" aria-hidden="true" inert><div><p>{odpowiedz.n}</p></div></div>}
              </li>
            );
          })}
        </ol>
      </div>
      {po.map((zd, i) => <p key={i} className={`rg-ag-p rg-ag-po${i + 1}`}>{zd.map(zdanie)}</p>)}
      <h3 className="rg-ag-h rg-ag-h2">{tytulPomiar}</h3>
      <p className="rg-ag-p rg-ag-p2">{pomiar.map(zdanie)}</p>
    </div>
  );
}
