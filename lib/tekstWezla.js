// Długość tekstu w komórce tabeli: string, liczba, tablica albo element React.
// W kartach na telefonie (.tabela-karty w app/wyglad.css) krótkie odpowiedzi stoją po dwie w wierszu,
// a długie (powyżej PROG_DLUGIEJ znaków) i te bez pary dostają całą szerokość (data-dlugie).
export const PROG_DLUGIEJ = 36;

export function dlugoscTekstu(w) {
  if (w === null || w === undefined || typeof w === 'boolean') return 0;
  if (typeof w === 'string' || typeof w === 'number') return String(w).length;
  if (Array.isArray(w)) return w.reduce((s, x) => s + dlugoscTekstu(x), 0);
  return dlugoscTekstu(w.props?.children);
}

/** Długości odpowiedzi w wierszu -> które zajmują całą szerokość karty. */
export function naCalaSzerokosc(dlugosci) {
  const wynik = dlugosci.map((d) => d > PROG_DLUGIEJ);
  let start = 0;
  for (let i = 0; i <= dlugosci.length; i++) {
    if (i === dlugosci.length || wynik[i]) {
      if ((i - start) % 2) wynik[i - 1] = true; // nieparzysty ciąg krótkich: ostatnia bez pary
      start = i + 1;
    }
  }
  return wynik;
}
