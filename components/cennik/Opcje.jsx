'use client';

// Lista wyboru z jednym zaznaczeniem, które przesuwa się na wybraną pozycję (konfigurator i porównanie pakietów).
export default function Opcje({ etykieta, opis, opcje, wybor, onZmiana }) {
  const n = Math.max(0, opcje.findIndex((o) => o.id === wybor));
  return (
    <div className="cn-grupa">
      {etykieta && <p className="cn-grupa-nazwa">{etykieta}</p>}
      <div role="group" aria-label={opis} className="cn-opcje" style={{ '--n': n, '--ile': opcje.length }}>
        <span className="cn-znacznik" aria-hidden="true" />
        {opcje.map((o) => (
          <button key={o.id} type="button" className="cn-opcja" aria-pressed={wybor === o.id} onClick={() => onZmiana(o.id)}>
            {o.nazwa}
          </button>
        ))}
      </div>
    </div>
  );
}
