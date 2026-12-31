// Teksty hero nowej strony. H1, lead, przyciski i dopiski: słowo w słowo z lib/heroNarzedzia.js (frazy).
// Nowe są tylko podpisy krzywej i karty połączenia (z baneru na LinkedIn).
export const HERO_NOWE = {
  pl: {
    dzwoni: 'połączenie przychodzące', ktos: 'Nowy klient', cisza: 'dzień pomiaru',
    pasek: 'Kliknięcia z Google na miesiąc', strona: 'strona od zera',
    klienci: 'Pokaż krzywą klienta', suwak: 'Dzień pomiaru', klik: ['kliknięcie', 'kliknięcia', 'kliknięć'], wMiesiac: 'w 28 dni',
    zrodlo: (od, doo) => `Suma z 28 dni, ${od}-${doo}. Źródło: Google Search Console.`,
    podpowiedz: 'Przesuń kropkę po krzywej',
    miesiace: ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'],
  },
  en: {
    dzwoni: 'incoming call', ktos: 'New client', cisza: 'day measured',
    pasek: 'Google clicks a month', strona: 'website from scratch',
    klienci: 'Show client curve', suwak: 'Day measured', klik: ['click', 'clicks', 'clicks'], wMiesiac: 'in 28 days',
    zrodlo: (od, doo) => `28-day total, ${od} to ${doo}. Source: Google Search Console.`,
    podpowiedz: 'Drag the dot along the curve',
    miesiace: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },
  de: {
    dzwoni: 'eingehender Anruf', ktos: 'Neuer Kunde', cisza: 'Messtag',
    pasek: 'Google-Klicks pro Monat', strona: 'Website von Grund auf',
    klienci: 'Kurve des Kunden zeigen', suwak: 'Messtag', klik: ['Klick', 'Klicks', 'Klicks'], wMiesiac: 'in 28 Tagen',
    zrodlo: (od, doo) => `Summe aus 28 Tagen, ${od} bis ${doo}. Quelle: Google Search Console.`,
    podpowiedz: 'Punkt über die Kurve ziehen',
    miesiace: ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'],
  },
};
