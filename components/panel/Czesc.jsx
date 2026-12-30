// Jedna z czterech warstw podglądu: 0 wykres, 1 pozycje, 2 dziennik prac, 3 akceptacja. Same elementy HTML i SVG.
export default function Czesc({ nr, d }) {
  if (nr === 0) {
    return (
      <>
        <div className="pp-glowa">
          <p className="pp-liczba"><b>{d.liczba}</b> <span>{d.jednostka}</span></p>
          <p className="pp-drobne">{d.zmiana}</p>
        </div>
        <svg className="pp-wykres" viewBox="0 0 400 72" preserveAspectRatio="none" aria-hidden="true">
          <path className="pp-pole" d="M0 66 C40 62 62 50 100 52 C150 55 170 34 220 36 C262 38 290 22 326 20 C356 18 378 10 400 6 L400 72 L0 72 Z" />
          <path className="pp-linia" d="M0 66 C40 62 62 50 100 52 C150 55 170 34 220 36 C262 38 290 22 326 20 C356 18 378 10 400 6" />
        </svg>
        <div className="pp-cel"><span>{d.okres}</span><span>{d.cel}</span></div>
        <div className="pp-pasek" aria-hidden="true"><i style={{ '--procent': d.procent / 100 }} /></div>
      </>
    );
  }
  if (nr === 1) {
    return (
      <ul className="pp-liczby">
        {d.liczby.map(([v, opis]) => <li key={opis}><b>{v}</b><span>{opis}</span></li>)}
      </ul>
    );
  }
  if (nr === 2) {
    return (
      <ul className="pp-wpisy">
        {d.wpisy.map((z) => <li key={z.tytul}><b>{z.tytul}</b><span>{z.opis}</span></li>)}
      </ul>
    );
  }
  return (
    <div className="pp-sprawa">
      <p><b>{d.sprawa.tytul}</b><span>{d.sprawa.opis}</span></p>
      <span className="pp-guzik" aria-hidden="true">{d.sprawa.przycisk}</span>
    </div>
  );
}
