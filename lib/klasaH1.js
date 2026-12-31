// Długi H1 bierze mniejszy stopień pisma: powyżej 75 znaków wszędzie, powyżej 45 tylko na telefonie (style: app/r14.css).
export const klasaH1 = (tekst) => {
  const n = String(tekst ?? '').length;
  return n > 75 ? 'h-dlugi' : n > 45 ? 'h-dlugi-tel' : undefined;
};
// H2 rozdziału: powyżej 50 znaków albo ze słowem od 17 liter bierze stopień H3, żeby zmieścić się w trzech wierszach bez dzielenia.
export const klasaH2 = (tekst) => {
  const t = String(tekst ?? '');
  return t.length > 50 || /\p{L}{17,}/u.test(t) ? 'h-dlugi' : undefined;
};
