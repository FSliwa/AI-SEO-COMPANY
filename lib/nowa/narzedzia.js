// Dodatki do sekcji narzędzi na nowej stronie. Teksty sekcji zostają w lib/heroNarzedzia.js (sekcjaNarzedziDane);
// tu są tylko podpisy rysunków, ikony wierszy i dane przykładowe z tych samych źródeł co narzędzia.
import { policzStraty, PRZYKLADY } from '../kalkulatorStrat';

export const IKONY = {
  'audyt-seo': 'lupa',
  'sprawdzarka-ai': 'dymek',
  'autorytet-domeny': 'link',
  'kalkulator-strat-seo': 'procent',
  'generator-llms-txt': 'kod',
  'makieta-redesignu': 'makieta',
};

// Pola otwartych wierszy na przemian.
export const POLA = ['pomarancz', 'brzoskwinia', 'biale'];

// Lista z generatora llms.txt (components/narzedzia/GeneratorLlmsTxt.jsx, BOTY_NAZWY).
export const BOTY = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Claude-SearchBot', 'Google-Extended', 'Applebot-Extended', 'Bytespider', 'Bingbot'];

// Przykładowe wyniki autorytetu: te same liczby co na ilustracji huba /narzedzia (public/images/narzedzia/hub-li).
export const AUTORYTET_PRZYKLAD = [23, 41, 12, 35];

export const PODPISY = {
  pl: {
    przyklad: 'przykład', domena: 'twoja-domena.pl', konkurent: 'konkurent', zysk: 'utracony zysk miesięcznie', ostroznie: 'ostrożnie', optymistycznie: 'optymistycznie',
    hubKrotko: 'Wszystkie 13 narzędzi',
    autorytet: 'Przykład: autorytet domeny w skali 0-100 na tle trzech konkurentów',
    llms: 'Przykład: plik llms.txt i lista sprawdzonych botów',
    makieta: 'Przykład: nowa strona główna w oknie przeglądarki i na telefonie',
  },
  en: {
    przyklad: 'example', domena: 'your-domain.com', konkurent: 'competitor', zysk: 'lost profit per month', ostroznie: 'cautious', optymistycznie: 'optimistic',
    hubKrotko: 'All 13 tools',
    autorytet: 'Example: domain authority on a 0-100 scale against three competitors',
    llms: 'Example: an llms.txt file and the list of checked bots',
    makieta: 'Example: a new homepage in a browser window and on a phone',
  },
  de: {
    przyklad: 'Beispiel', domena: 'ihre-domain.de', konkurent: 'Wettbewerber', zysk: 'entgangener Gewinn pro Monat', ostroznie: 'vorsichtig', optymistycznie: 'optimistisch',
    hubKrotko: 'Alle 13 Tools',
    autorytet: 'Beispiel: Domain-Autorität auf einer Skala von 0-100 im Vergleich mit drei Wettbewerbern',
    llms: 'Beispiel: eine llms.txt Datei und die Liste der geprüften Bots',
    makieta: 'Beispiel: eine neue Startseite im Browserfenster und auf dem Smartphone',
  },
};

const grupuj = (n, sep) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, sep);

// Dwie kwoty z modelu kalkulatora dla przykładu „usluga” (wariant ostrożny i optymistyczny).
// Wartość klienta jak w podpowiedziach narzędzia: 1500 zł, a w walutach obcych 1200.
export function kwotyPrzyklad(lang) {
  const obca = lang !== 'pl';
  const w = policzStraty(obca ? { ...PRZYKLADY.usluga, wartosc: 1200 } : PRZYKLADY.usluga);
  const zapis = (n) => (lang === 'en' ? `$${grupuj(n, ',')}` : lang === 'de' ? `${grupuj(n, '.')} €` : `${grupuj(n, '\u00A0')} zł`);
  return [zapis(w.min.zysk), zapis(w.max.zysk)];
}
