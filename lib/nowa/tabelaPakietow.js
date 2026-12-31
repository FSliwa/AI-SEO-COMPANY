// Tabela SEO Standard i SEO Premium pod cenami. Wartości z lib/nowa/cennik.js i z tekstów cennika.
// Booster Pack nie stoi w tabeli: jego zakres opisuje pole cennika, resztę Filip ustala w rozmowie (decyzja z 31.12.2026).
// Niemiecka wersja nie ma wiersza o starcie prac, bo niemiecki cennik nie podaje terminu.
import { CENY } from '../narzedziaLiczby.js';
import { eur } from '../formatDe.js';

const osobnoPl = 'osobno, od 5\u00a0900\u00a0zł netto';
const osobnoEn = `separately, from €${CENY.strona.eur.toLocaleString('en-US')} net`;
const osobnoDe = `separat, ab ${eur(CENY.strona.eur, 'de')} netto`;

export const TABELA_PAKIETOW = {
  pl: {
    podpis: 'Porównanie SEO Standard i SEO Premium', zakres: 'Zakres',
    wiersze: [
      ['Frazy', 'do 20', 'do 50'],
      ['Treści miesięcznie', '2', '4'],
      ['Linki miesięcznie', '2', '4'],
      ['Widoczność w AI', 'opcja +490\u00a0zł netto/mies.', '30 pytań co tydzień, w cenie'],
      ['Umowa', 'miesięczna', 'miesięczna'],
      ['Start prac', '≤\u00a048\u00a0h', '≤\u00a048\u00a0h'],
      ['Strona WWW', osobnoPl, osobnoPl],
    ],
  },
  en: {
    podpis: 'SEO Standard and SEO Premium compared', zakres: 'Scope',
    wiersze: [
      ['Keywords', 'up to 20', 'up to 50'],
      ['Content a month', '2', '4'],
      ['Links a month', '2', '4'],
      ['AI visibility', 'add-on +€115 net/mo', '30 questions weekly, included'],
      ['Contract', 'monthly', 'monthly'],
      ['Kick-off', '≤\u00a048\u00a0h', '≤\u00a048\u00a0h'],
      ['Website', osobnoEn, osobnoEn],
    ],
  },
  de: {
    podpis: 'SEO Standard und SEO Premium im Vergleich', zakres: 'Leistung',
    wiersze: [
      ['Keywords', 'bis zu 20', 'bis zu 50'],
      ['Inhalte pro Monat', '2', '4'],
      ['Links pro Monat', '2', '4'],
      ['KI-Sichtbarkeit', '+115\u00a0€ netto / Monat', '30 Fragen pro Woche, enthalten'],
      ['Vertrag', 'monatlich', 'monatlich'],
      ['Website', osobnoDe, osobnoDe],
    ],
  },
};
