// Kadry zrzutów panelu (1600×1025): [x, y, szerokość]. Geometria w .panel-kadr (app/wyglad.css).
// Wąskie (telefon): fragment z najważniejszą liczbą albo wierszem. Szerokie (od 1000 px): cały ekran bez menu bocznego.
const KADRY = {
  przeglad: [352, 572, 680],
  pozycje: [1000, 222, 580],
  dzialania: [352, 30, 640],
  zmiany: [362, 210, 640],
  akceptacje: [358, 165, 620],
  raporty: [365, 260, 640],
  ai: [372, 385, 640],
  mapy: [362, 380, 590],
  linki: [362, 205, 640],
  wiadomosci: [1120, 245, 500],
  faktury: [362, 610, 620],
  dane: [352, 30, 640],
};
// Angielskie ekrany mają dłuższe opisy, więc te same bloki stoją niżej.
const KADRY_EN = {
  przeglad: [352, 20, 700],
  akceptacje: [358, 190, 620],
  linki: [362, 245, 640],
  faktury: [362, 664, 540],
  dane: [352, 30, 690],
};

export function kadr(img) {
  const nazwa = img.split('/').pop().replace('.webp', '');
  const [x, y, w] = (img.includes('/en/') ? KADRY_EN[nazwa] : null) ?? KADRY[nazwa] ?? [0, 0, 1600];
  return { '--kadr-x': x / w, '--kadr-y': y / w, '--kadr-w': 1600 / w };
}
