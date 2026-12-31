// Panel klienta na nowej stronie. Teksty sekcji biorą się z lib/panelShowcaseDane.js (wspólne ze starą stroną);
// tu są tylko krótkie podpisy interfejsu i kształt przykładowej krzywej.

// Przykład: zapytania narastająco przez wrzesień, od 0 do 43 (cel 50). Ta sama liczba co w nagłówku panelu.
export const ZAPYTANIA = [0, 2, 5, 7, 11, 13, 18, 21, 25, 28, 33, 36, 40, 43];
export const CEL = 50;

export const PODPISY = {
  pl: {
    przyklad: 'Dane przykładowe',
    klikaj: 'To okno działa: kliknij',
    doDecyzji: 'Do decyzji',
    dopisek: 'Zaakceptowane przez Ciebie',
    zrobione: 'Zaakceptowane',
    cofnij: 'Cofnij',
    ogloszenie: (tytul, ile) => `Zaakceptowane: ${tytul}. Wpis jest na górze historii zmian. Do decyzji: ${ile}.`,
    cofnieto: (ile) => `Cofnięto akceptację. Do decyzji: ${ile}.`,
  },
  en: {
    przyklad: 'Sample data',
    klikaj: 'It works: try clicking',
    doDecyzji: 'Awaiting you',
    dopisek: 'Approved by you',
    zrobione: 'Approved',
    cofnij: 'Undo',
    ogloszenie: (tytul, ile) => `Approved: ${tytul}. The entry is now at the top of the change history. Awaiting you: ${ile}.`,
    cofnieto: (ile) => `Approval undone. Awaiting you: ${ile}.`,
  },
  de: {
    przyklad: 'Beispieldaten',
    klikaj: 'Funktioniert: zum Anklicken',
    doDecyzji: 'Offen',
    dopisek: 'Von Ihnen freigegeben',
    zrobione: 'Freigegeben',
    cofnij: 'Rückgängig',
    ogloszenie: (tytul, ile) => `Freigegeben: ${tytul}. Der Eintrag steht oben in der Änderungshistorie. Offen: ${ile}.`,
    cofnieto: (ile) => `Freigabe zurückgenommen. Offen: ${ile}.`,
  },
};
