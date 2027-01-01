// Cennik nowej strony. Zdania słowo w słowo z components/Pricing.jsx (listy) i messages/*.json (opisy, ceny).
// t = klucze tłumaczeń w przestrzeni „pricing”.
// DE nie korzysta z messages: wszystkie teksty z lib/de/uslugiGemeinsam.js (nazwa, opis, cena, okres).
import { PAKETE, PREIS_HINWEIS } from '../de/uslugiGemeinsam.js';

const WYGLAD_DE = {
  standard: { pole: 'brzoskwinia', cel: 'für Starter', pasek: 'Monatsvertrag', skrot: ['warstwy', 'ai'] },
  premium: { pole: 'pomarancz', cel: 'für Wachstum', pasek: 'Monatsvertrag', skrot: ['warstwy', 'ai'] },
  booster: { pole: 'czarne', cel: 'Website + Wachstum', pasek: 'Mindestens 3 Monate', skrot: ['pedzel', 'tech'] },
};

const PAKIETY_DE = PAKETE.map((p) => {
  const w = WYGLAD_DE[p.schluessel];
  return {
    id: p.schluessel, pole: w.pole, rodzaj: 'Paket', cel: w.cel, plakietka: p.plakette, etykieta: p.kopfzeile || 'Monatsabo', od: p.vorab, pasek: w.pasek,
    skrot: w.skrot.map((ikona) => p.punkte.find(([x]) => x === ikona)[1]),
    zakres: p.punkte.map(([, x]) => x),
    dol: [],
    nazwa: p.name, cena: p.preis, okres: p.zeitraum, opis: p.text,
  };
});

// Nagłówek i nota cennika DE (dawniej Preise w components/de/UslugiBausteine.jsx).
export const TEKSTY_DE = {
  tag: 'Preise',
  title: 'Transparente Pakete ohne versteckte Kosten',
  subtitle: 'Wählen Sie einen flexiblen Monatsvertrag oder das Booster Pack mit neuer Website im Paket.',
  note: `${PREIS_HINWEIS} Flexible Monatsverträge ohne lange Bindung (Ausnahme: Booster Pack, mindestens 3 Monate).`,
  btnChoose: 'Paket wählen',
};
export const PAKIETY = {
  pl: [
    { id: 'standard', pole: 'brzoskwinia', rodzaj: 'Pakiet SEO', cel: 'dla startu', etykieta: 'Subskrypcja miesięczna', od: 'od', pasek: 'Umowa miesięczna',
      skrot: ['Do 20 fraz, 2 treści i 2 linki miesięcznie', 'Widoczność w AI: opcja +490 zł netto/mies.'],
      zakres: ['Panel klienta 24/7: dane z Google, zapytania i dziennik prac', 'Kompleksowy audyt SEO i analiza konkurencji', 'Podstawowa optymalizacja techniczna strony', 'Wizytówka Google (Profil Firmy): optymalizacja, posty 2 razy w miesiącu, odpowiedzi na opinie', 'Do 20 fraz, 2 treści i 2 linki miesięcznie', 'Widoczność w AI (ChatGPT, Google): opcja +490 zł netto/mies.', 'Comiesięczny raport pozycji i ruchu', 'Wypowiedzenie na koniec opłaconego okresu, bez opłat za wyjście'],
      dol: ['Start prac: ≤ 48 h', 'Wypowiedzenie: na koniec opłaconego okresu'] },
    { id: 'premium', pole: 'pomarancz', rodzaj: 'Pakiet SEO', cel: 'dla wzrostu', plakietka: 'Najczęściej wybierany · SEO + AI', etykieta: 'Subskrypcja miesięczna', pasek: 'Umowa miesięczna',
      skrot: ['Do 50 fraz, 4 treści i 4 linki miesięcznie', 'Widoczność w AI w cenie: 30 pytań co tydzień'],
      zakres: ['Panel klienta 24/7: dane z Google, zapytania i dziennik prac', 'Pełne pozycjonowanie techniczne i treściowe', 'Wzmocniony profil mobilny (wzrost CTR z telefonów)', 'Prowadzenie Wizytówki Google (walka o TOP 3 Map)', 'Strategia link buildingu i rozbudowa artykułów', 'Do 50 fraz, 4 treści i 4 linki miesięcznie', 'Widoczność w AI: 30 pytań co tydzień w ChatGPT, Perplexity, Gemini i przeglądzie AI Google', 'Wypowiedzenie na koniec opłaconego okresu, bez opłat za wyjście'],
      dol: ['Start prac: ≤ 48 h', 'Silniki AI: 4 modele'] },
    { id: 'booster', pole: 'czarne', rodzaj: 'Pakiet WWW + SEO', cel: 'dla wzrostu', plakietka: 'Strona WWW w cenie', etykieta: 'Umowa min. 3 miesiące (Standard i Premium: umowa miesięczna)', paskiZ: 'boosterBadge',
      skrot: ['Nowa strona WWW z projektem UX/UI', 'SSL, serwer i opieka techniczna'],
      zakres: ['Indywidualny projekt graficzny UX/UI (RWD)', 'Panel klienta 24/7 od pierwszego dnia', 'Pełne pozycjonowanie SEO i audyt konkurencji', 'Optymalizacja i publikacje w Wizytówce Google', 'Konfiguracja GA4 i Google Search Console od startu', 'Certyfikat SSL, serwer i opieka techniczna', 'Brak jakichkolwiek dodatkowych ukrytych opłat'],
      dol: ['Makieta WWW: 7 dni', 'Gwarancja ceny: 0 zł dopłat'] },
  ],
  en: [
    { id: 'standard', pole: 'brzoskwinia', rodzaj: 'SEO package', cel: 'for starters', etykieta: 'Monthly Subscription', od: 'from', pasek: 'Monthly rolling',
      skrot: ['Up to 20 keywords, 2 content pieces and 2 links a month', 'AI visibility: add-on +€115 net/mo'],
      zakres: ['24/7 client portal: Google data, enquiries and a work log', 'Comprehensive SEO audit & competitor analysis', 'Core technical website optimization', 'Google Business Profile: optimization, two posts a month, review replies', 'Up to 20 keywords, 2 content pieces and 2 links a month', 'AI visibility (ChatGPT, Google): add-on +€115 net/mo', 'Monthly keyword ranking & traffic reports', 'Cancellation at the end of the paid period, no exit fees'],
      dol: ['Kick-off: ≤ 48 h', 'Cancellation: end of paid period'] },
    { id: 'premium', pole: 'pomarancz', rodzaj: 'SEO package', cel: 'for growth', plakietka: 'Most popular · SEO + AI', etykieta: 'Monthly Subscription', pasek: 'Monthly rolling',
      skrot: ['Up to 50 keywords, 4 content pieces and 4 links a month', 'AI visibility included: 30 questions weekly'],
      zakres: ['24/7 client portal: Google data, enquiries and a work log', 'Full technical & content SEO positioning', 'Enhanced mobile UX (mobile CTR optimization)', 'Google Maps TOP 3 ranking management', 'High-authority link building & expert content', 'Up to 50 keywords, 4 content pieces and 4 links a month', 'AI visibility: 30 questions weekly in ChatGPT, Perplexity, Gemini and Google AI Overviews', 'Cancellation at the end of the paid period, no exit fees'],
      dol: ['Kick-off: ≤ 48 h', 'AI engines: 4 models'] },
    { id: 'booster', pole: 'czarne', rodzaj: 'Web + SEO package', cel: 'for growth', plakietka: 'Website included', etykieta: 'Min. 3-month contract (Standard and Premium: monthly)', paskiZ: 'boosterBadge',
      skrot: ['New website with a bespoke UX/UI design', 'SSL, hosting and ongoing maintenance'],
      zakres: ['Bespoke responsive UX/UI website design', '24/7 client portal from day one', 'Complete technical & content SEO suite', 'Google Business Profile optimization and monthly posts', 'GA4 & Google Search Console setup from day one', 'SSL certificate, hosting & ongoing maintenance', 'No hidden setup or maintenance fees'],
      dol: ['Web mockup: 7 days', 'Price lock: €0 extra fees'] },
  ],
  de: PAKIETY_DE,
};
// Jedno zdanie pod „Do 20 fraz, 2 treści i 2 linki” (1.01.2027): w przeglądzie nikt spoza branży nie wiedział, co to znaczy.
export const SLOWNICZEK = {
  pl: 'Fraza to hasło, które klient wpisuje w Google, treść to nowy tekst na Twojej stronie, a link to odnośnik do Ciebie z innej strony.',
  en: 'A keyword is what a customer types into Google, a content piece is a new text on your website, and a link points to you from another site.',
  de: 'Ein Keyword ist das, was ein Kunde bei Google eingibt, ein Inhalt ist ein neuer Text auf Ihrer Website, ein Link verweist von einer anderen Website auf Sie.',
};
export const W_CENIE = { pl: 'SEO Lokalne & Mapy Google w cenie każdego pakietu', en: 'Local SEO & Google Maps included in all plans', de: 'Google Unternehmensprofil und lokales SEO in jedem Paket enthalten' };
export const ZAKRES = { pl: 'Zakres pakietu', en: 'What is included', de: 'Leistungsumfang' };
