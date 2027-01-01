// Pasek audytu i tarcza: teksty słowo w słowo z components/Results.jsx i TarczaDiagnostyki.jsx.
import { AUDYT, AUTORYTET, WIDOCZNOSC, ROBOTY_AI } from '@/lib/narzedziaLiczby';

export const SILNIKI = ['ChatGPT', 'Gemini', 'Perplexity', 'Claude', 'Google AI'];
export const MLN_DOMEN = Math.round(AUTORYTET.domenWGrafie / 1e6);

export function tekstyAudytu(lang) {
  const w = (pl, en, de) => (lang === 'pl' ? pl : lang === 'de' ? de : en);
  const mlnDomen = w('135 mln', '135M', '135-Mio.');
  return {
    h2: w('Chcesz osiągnąć podobne wyniki?', 'Want to achieve similar results?', 'Möchten Sie ähnliche Ergebnisse erzielen?'),
    opis: w(
      'Sprawdź, co blokuje Twoją stronę w Google: darmowy audyt SEO online w 49 regułach albo wycena pełnego audytu w 24 h, 7 dni w tygodniu.',
      'Find out what holds your site back: run the free online SEO audit (49 rules) or request a quote for a full audit within 24 h, 7 days a week.',
      'Prüfen Sie kostenlos in 49 Regeln, was Ihre Website in Google bremst, oder fordern Sie ein Angebot an: Antwort innerhalb von 24 Stunden an 7 Tagen die Woche.',
    ),
    href: w('/narzedzia/audyt-seo', '/en/tools/free-seo-audit', '/de/tools/kostenloser-seo-audit'),
    cta: w('Sprawdź stronę za darmo', 'Run the free audit', 'Website kostenlos prüfen'),
    ceny: w('Zobacz ceny pakietów', 'See package prices', 'Paketpreise ansehen'),
    poleNazwa: w('Adres Twojej strony', 'Your website address', 'Adresse Ihrer Website'),
    polePrzyklad: w('twojafirma.pl', 'yourcompany.com', 'ihre-firma.de'),
    h3a: w('Zbudowane pod twardą analitykę', 'Built for technical precision', 'Entwickelt für präzise Analytik'),
    h3b: w('i widoczność w Google oraz AI', 'and visibility in Google & AI', 'und Sichtbarkeit in Google & KI'),
    h3opis: w(
      'Cztery warstwy diagnostyki zasilające nasze darmowe narzędzia oraz panel klienta 24/7',
      'Four diagnostic layers powering our free tools and the 24/7 client portal',
      'Vier Diagnoseschichten für unsere kostenlosen SEO-Tools und das 24/7-Kundenportal',
    ),
    warstwy: [
      {
        tytul: w(`Crawler ${AUDYT.regul} reguł i CWV`, `${AUDYT.regul}-rule crawler & CWV`, `${AUDYT.regul}-Regeln-Crawler & CWV`),
        opis: w(
          'Bada kody HTTP, indeksację, strukturę nagłówków oraz mobilny PageSpeed Insights na żywo.',
          'Inspects HTTP status codes, indexability, heading hierarchy and mobile PageSpeed Insights live.',
          'Prüft HTTP-Statuscodes, Indexierbarkeit, Überschriftenstruktur und mobiles PageSpeed Insights live.',
        ),
      },
      {
        tytul: w(`${WIDOCZNOSC.silnikow} silników odpowiedzi AI`, `${WIDOCZNOSC.silnikow} AI answer engines`, `${WIDOCZNOSC.silnikow} KI-Antwortsysteme`),
        opis: w(
          'Odpytuje ChatGPT, Gemini, Perplexity, Claude i AI Overviews prawdziwymi pytaniami klientów.',
          'Queries ChatGPT, Gemini, Perplexity, Claude and Google AI Overviews with real buyer prompts.',
          'Fragt ChatGPT, Gemini, Perplexity, Claude und Google AI Overviews mit echten Kundenfragen ab.',
        ),
      },
      {
        tytul: w(`Graf ${mlnDomen} domen`, `${mlnDomen}-domain link graph`, `${mlnDomen}-Domain-Graph`),
        opis: w(
          `Wylicza autorytet linków 0-100 z publicznego grafu sieciowego i zestawia z ${AUTORYTET.konkurentow} konkurentami.`,
          `Computes a 0-100 authority score from the public web graph against up to ${AUTORYTET.konkurentow} competitors.`,
          `Berechnet die Link-Autorität von 0-100 aus dem öffentlichen Webgraphen im Vergleich zu ${AUTORYTET.konkurentow} Wettbewerbern.`,
        ),
      },
      {
        tytul: w('Detekcja blokad i strat', 'Bot blocks & revenue gap', 'Blockaden- & Verlustanalyse'),
        opis: w(
          'Wskazuje zablokowane boty AI w robots.txt oraz miesięczny zysk uciekający poza TOP 3.',
          'Flags AI crawlers blocked in robots.txt and estimates profit lost outside Google TOP 3.',
          'Erkennt in der robots.txt gesperrte KI-Crawler und beziffert den monatlichen Gewinnverlust außerhalb der TOP 3.',
        ),
      },
    ],
    tarczaOpis: w(
      `Tarcza z czterema pierścieniami wokół telefonu: ${AUDYT.regul} reguł audytu SEO, ${SILNIKI.length} silników AI (${SILNIKI.join(', ')}), graf ${MLN_DOMEN} mln domen i ${ROBOTY_AI.botow} robotów AI.`,
      `A dial with four rings around a phone: ${AUDYT.regul} SEO audit rules, ${SILNIKI.length} AI engines (${SILNIKI.join(', ')}), a graph of ${MLN_DOMEN} million domains and ${ROBOTY_AI.botow} AI crawlers.`,
      `Eine Skala mit vier Ringen um ein Telefon: ${AUDYT.regul} SEO-Audit-Regeln, ${SILNIKI.length} KI-Systeme (${SILNIKI.join(', ')}), ein Graph mit ${MLN_DOMEN} Mio. Domains und ${ROBOTY_AI.botow} KI-Crawler.`,
    ),
    tarczaPodpis: w(
      'Jedna kropka to milion domen. Trzy czarne kreski i dwie puste kapsułki to przykład wyniku: poprawki na start i zablokowane roboty AI.',
      'One dot is a million domains. The three black ticks and two hollow capsules are an example result: first fixes and blocked AI crawlers.',
      'Ein Punkt steht für eine Million Domains. Die drei schwarzen Striche und zwei leeren Kapseln sind ein Beispielergebnis: erste Korrekturen und gesperrte KI-Crawler.',
    ),
  };
}
