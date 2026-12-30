// Wejście bloku przy przewijaniu (24.12.2026: zamiast framer-motion). Cały ruch jest w CSS (.r-odsl w app/ruch.css):
// blok dochodzi do pełnej widoczności na pierwszych 140 px od dolnej krawędzi ekranu, bez opóźnień i bez JS.
// Bez wsparcia animation-timeline i przy „ogranicz ruch” treść jest widoczna od razu.
// Wcześniej karty trzymały opacity 0 do 1,8 s po wejściu w ekran, więc użytkownik widział puste sekcje.
// Prop delay zostaje w wywołaniach dla zgodności i nic nie robi.

const klasa = (a, b) => (b ? `${a} ${b}` : a);

export function Reveal({ children, delay, className = '', style, ...props }) {
  return <div className={klasa('r-odsl', className)} style={style} {...props}>{children}</div>;
}

export function RevealStagger({ children, delay, className = '', style, ...props }) {
  return <div className={className || undefined} style={style} {...props}>{children}</div>;
}

export function RevealItem({ children, delay, className = '', style, ...props }) {
  return <div className={klasa('r-odsl', className)} style={style} {...props}>{children}</div>;
}
