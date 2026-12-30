// Który wynik klienta dostaje duży pomarańczowy kafel (.kpi-gsc-glowny): łączna liczba kliknięć,
// a gdy jej nie ma, pierwszy wynik o kliknięciach. Kolejność danych w lib/branzeSeo.js bywa różna.
const KLIKNIECIA = /klikni|klik\.|click|klick/i;
const LICZBA = /^[\d\s.,\u00A0]+$/;

export function glownyKpi(kpis) {
  const suma = kpis.findIndex((k) => KLIKNIECIA.test(k.etykieta) && LICZBA.test(String(k.wartosc)));
  if (suma !== -1) return suma;
  return Math.max(0, kpis.findIndex((k) => KLIKNIECIA.test(k.etykieta)));
}
