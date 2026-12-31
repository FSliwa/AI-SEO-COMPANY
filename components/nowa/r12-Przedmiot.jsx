// Przedmiot rozdziału: płaski kształt z jedną wielką liczbą lub słowem z treści i kilkoma pigułkami.
// Ozdoba powtarzająca tekst obok, dlatego ukryta przed czytnikami.
export default function Przedmiot({ liczba, podpis, znaki = [], ton = 'bialy', className = '' }) {
  return (
    <div className={`r12-obj r12-obj--${ton} ${className}`} aria-hidden="true">
      <ul className="r12-obj-znaki">
        {znaki.map((z, i) => <li key={z} style={{ '--i': i }}>{z}</li>)}
      </ul>
      <p className="r12-obj-dol">
        <span className="r12-obj-liczba">{liczba}</span>
        <span className="r12-obj-podpis">{podpis}</span>
      </p>
    </div>
  );
}
