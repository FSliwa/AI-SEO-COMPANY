// Godziny otwarcia: JEDNO zrodlo dla widocznego tekstu (stopka, Kontakt) i JSON-LD
// (openingHoursSpecification w app/[locale]/layout.js). Znacznik musi opisywac tresc widoczna,
// wiec oba czytaja stad.
// Od 1.01.2027 otwarte 7 dni w tygodniu, 7:00-23:00 (decyzja wlasciciela). Te same godziny musza byc
// w Profilu Firmy w Google (AI SEO COMPANY, Grzybowska 5A, place id ChIJBbPRrkDNHkcR0Oetxw5AMFk);
// przy odczycie 18.11.2026 byla tam niedziela zamknieta. Przy zmianie godzin zmienic tutaj, nigdzie indziej.
export const GODZINY = {
  dni: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  otwarcie: '07:00',
  zamkniecie: '23:00',
};

export const GODZINY_TEKST = {
  pl: 'codziennie 7:00-23:00',
  en: 'every day 7 am-11 pm',
  de: 'täglich 7:00-23:00 Uhr',
};

export const GODZINY_JSONLD = [
  {
    '@type': 'OpeningHoursSpecification',
    'dayOfWeek': GODZINY.dni,
    'opens': GODZINY.otwarcie,
    'closes': GODZINY.zamkniecie,
  },
];
