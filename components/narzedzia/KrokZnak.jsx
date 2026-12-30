// Znak kroku w postępie narzędzia: pierścień zapełnia się w czasie kroku i po jego zakończeniu przechodzi w ✓.
// Sam ozdobnik (aria-hidden); stan czytnikowi podaje osobny region w Postep. Style w app/r7-narzedzia.css.
export default function KrokZnak() {
  return (
    <svg className="narz-krok" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <circle className="narz-krok-tlo" cx="10" cy="10" r="8" />
      <circle className="narz-krok-luk" cx="10" cy="10" r="8" pathLength="100" />
      <path className="narz-krok-ptaszek" d="M6 10.4l2.7 2.7L14.2 7.4" pathLength="100" />
    </svg>
  );
}
