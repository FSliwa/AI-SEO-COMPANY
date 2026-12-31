// Który przedmiot „przed i po” pasuje do karty (zwykły moduł: działa na serwerze i w przeglądarce).
// Kolejność ma znaczenie: pierwsze trafienie wygrywa. Teksty kart w trzech językach.
const REGULY = [
  ['ttfb', /TTFB|Błyskawiczne Ładowanie Strony|Lightning Fast Page/i],
  ['crawl', /Crawl/i],
  ['schema', /Mikrodan|Microdata|Fehlendes oder fehlerhaftes/i],
  ['naglowki', /Nagłówk|Heading|Überschrift/i],
  ['progi', /LCP|PageSpeed|Ładowan|Loading|Seitenaufbau/i],
  ['spam', /Filtr|Toksycz|Toxic|Linkmuster/i],
  ['kanon', /Duplik|Duplicat|dieselben Keywords|Kanibal/i],
  ['kontrast', /WCAG/i],
  ['sciezka', /Interakcj|Interaction|Sprzedaż|Sales/i],
  ['wtyczki', /wtycz|plugin|Awari|Crash/i],
  ['zapytania', /Zapyta|Inquir|Enquir/i],
  ['opinie', /Opini|Review/i],
  ['konkurencja', /Konkurenc|Competit/i],
  ['profil', /Wizytów|Profil/i],
  ['linki', /Link|NAP|Autorytetu Lokalnego|Local Authority/i],
  ['lokalne', /Witryn|Website Optim|On-Page/i],
  ['uklad', /UX|Zaufan|Trust|System/i],
];
export const rodzajPrzedmiotu = (tekst) => (REGULY.find(([, r]) => r.test(tekst)) || [null])[0];

