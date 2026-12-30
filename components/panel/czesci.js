// Dane podglądu panelu (dane przykładowe). Liczby te same, co na zrzutach demo obok: PL wrzesień, EN i DE listopad.
import { PANEL_WARSTWY } from '@/lib/panelShowcaseDane';

const TEKSTY = {
  pl: {
    okno: 'Panel klienta 24/7', firma: 'Stolarnia Demo', przyklad: 'dane przykładowe',
    etykiety: ['Wykres zapytań', 'Pozycje i kliknięcia', 'Dziennik prac', 'Akceptacja'],
    liczba: '43', jednostka: 'zapytania z Google', okres: 'Wrzesień, cel 50', procent: 86, cel: '86% celu', zmiana: '+30% vs sierpień',
    liczby: [['3 581', 'kliknięć z Google'], ['2', 'frazy w TOP 3'], ['9,0', 'średnia pozycja']],
    pytanie: 'Co rozkładamy na części', tytul: 'Jeden ekran przeglądu, cztery rzeczy do sprawdzenia',
    opis: 'Wykres, pozycje, dziennik prac i akceptacja: cztery warstwy jednego widoku.',
  },
  en: {
    okno: 'Client portal 24/7', firma: 'Stolarnia Demo', przyklad: 'sample data',
    etykiety: ['Enquiries chart', 'Positions and clicks', 'Work log', 'Approval'],
    liczba: '45', jednostka: 'enquiries from Google', okres: 'November, goal 50', procent: 90, cel: '90% of goal', zmiana: '+4 vs October',
    liczby: [['3,792', 'clicks from Google'], ['3', 'keywords in TOP 3'], ['8.6', 'average position']],
    pytanie: 'What is on the screen', tytul: 'One overview screen, four things to check',
    opis: 'Chart, positions, work log and approval: four layers of one view.',
  },
  de: {
    okno: 'Kundenportal 24/7', firma: 'Stolarnia Demo', przyklad: 'Beispieldaten',
    etykiety: ['Anfragen-Diagramm', 'Positionen und Klicks', 'Arbeitsprotokoll', 'Freigabe'],
    liczba: '45', jednostka: 'Anfragen aus Google', okres: 'November, Ziel 50', procent: 90, cel: '90 % vom Ziel', zmiana: '+4 ggü. Oktober',
    liczby: [['3.792', 'Klicks aus Google'], ['3', 'Keywords in TOP 3'], ['8,6', 'mittlere Position']],
    pytanie: 'Was auf dem Bildschirm steht', tytul: 'Eine Übersicht, vier Dinge zum Prüfen',
    opis: 'Diagramm, Positionen, Arbeitsprotokoll und Freigabe: vier Ebenen einer Ansicht.',
  },
};

export function daneCzesci(lang) {
  const w = PANEL_WARSTWY[lang].widoki;
  return { ...TEKSTY[lang], wpisy: w.zmiany, sprawa: w.akceptacje[0] };
}
