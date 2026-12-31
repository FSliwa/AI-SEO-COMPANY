// Teksty „Dlaczego my”: słowo w słowo z components/WhyUs.jsx (frazy). Liczby klientów żywe z Search Console.
import { dokladnie, odmianaPl, okresGsc, wSkrocie } from '@/lib/formatGsc';

export function teksty(lang) {
  const t3 = (pl, en, de) => (lang === 'de' ? de : lang === 'pl' ? pl : en);
  return {
    nad: t3('Dlaczego my', 'Why us', 'Warum wir'),
    h2: t3(
      'Twój projekt, strony i skuteczne pozycjonowanie\u00A0- agencja marketingowa nastawiona na wyniki',
      'An SEO and marketing agency for companies that measure pipeline, not rankings',
      'Messbare Sichtbarkeit in Google und KI-Systemen - belegt durch echte Projektdaten'
    ),
    podtytul: lang === 'en' ? 'Selected B2B projects delivered end to end - strategy, build and search visibility.' : null,
    wstep: t3(
      'Tworzymy rozwiązania poparte twardymi danymi analitycznymi i psychologią podejmowania decyzji zakupowych. Agencja SEO Warszawa to nasz adres, nie slogan - jako agencja marketingowa prowadzimy projekt, strony i pozycjonowanie w jednym zespole.',
      'We craft digital solutions backed by hard analytics and buyer psychology. Whether you call us an SEO firm or a search engine optimization agency, our job is the same: measurable pipeline growth.',
      'Wir verbinden technisches SEO, Datenanalyse und Kaufpsychologie in einem festen Team - mit nachprüfbaren Zahlen aus der Google Search Console statt unverbindlicher Versprechen.'
    ),
    // Jedyne nowe podpisy sekcji: opis pola krzywej.
    tygodniowo: t3('Kliknięcia tydzień po tygodniu', 'Clicks week by week', 'Klicks Woche für Woche'),
    // Runda 13: krótkie nazwy przełączników i podpisy wskazanej wartości.
    raport: t3('Raport miesięczny', 'Monthly report', 'Monatsbericht'),
    panel: t3('Panel klienta', 'Client portal', 'Kundenportal'),
    miesiac: t3('Kiedy widzisz wyniki', 'When you see results', 'Wann Sie Ergebnisse sehen'),
    dzien: t3('dzień', 'day', 'Tag'),
    progi: t3('Próg wskaźnika', 'Metric threshold', 'Grenzwert der Kennzahl'),
  };
}

export function rozdzialy(lang, metryki) {
  const t3 = (pl, en, de) => (lang === 'de' ? de : lang === 'pl' ? pl : en);
  const klient = (id) => {
    const m = metryki[id];
    return { n: m.totalClicks, klik: dokladnie(m.totalClicks, lang), wysw: wSkrocie(m.totalImpr, lang), dni: m.days, okres: okresGsc(m.startDate, m.endDate, lang) };
  };
  const mt = klient('madamethai');
  const st = klient('staniax');
  const jednostka = (n) => t3(`${odmianaPl(n, 'kliknięcie', 'kliknięcia', 'kliknięć')} z Google`, 'Google clicks', 'Google-Klicks');

  return [
    {
      id: 'panel', pole: 'biale', figura: 'godziny',
      tag: t3('Panel klienta', 'Client portal', 'Kundenportal'),
      liczba: '24/7',
      tytul: t3('Wyniki widoczne codziennie', 'Results you can see every day', 'Ergebnisse täglich im Blick'),
      opis: t3(
        'Każdy klient dostaje panel z danymi z Google Search Console, zapytaniami z formularza i telefonu, dziennikiem naszych prac i opisem każdej zmiany kodu strony. Widzisz wzrost zapytań i to, za co płacisz, zanim przyjdzie raport miesięczny.',
        'Partnering with a professional SEO company and marketing agency is a critical step for growth. Every client gets a 24/7 portal with Google Search Console data, form and phone enquiries, a log of our work and a plain-language summary of every change to the site.',
        'Jeder Kunde erhält ab dem ersten Tag ein 24/7-Kundenportal mit echten Daten aus der Google Search Console, Anfragen per Formular und Telefon, unserem Arbeitsprotokoll mit Datum und verständlichen Beschreibungen jeder Code-Änderung (Oberfläche auf Polnisch und Englisch).'
      ),
      mikro: t3(['Gwarancja SLA: 99,9%', 'Czas reakcji: ≤ 24 h'], ['SLA Guarantee: 99.9%', 'Response: ≤ 24 h'], ['SLA-Garantie: 99,9%', 'Reaktionszeit: ≤ 24 Std.']),
    },
    {
      id: 'madamethai', pole: 'pomarancz', klient: 'Madame Thai',
      tag: t3('Gastronomia', 'Food & drink', 'Gastronomie'),
      liczba: mt.klik,
      podpis: [jednostka(mt.n), mt.okres],
      tytul: t3('Wzrost widoczności lokalnej restauracji', 'Local visibility growth for a restaurant', 'Lokales Sichtbarkeitswachstum für ein Restaurant'),
      opis: t3(
        `Madame Thai, nowa strona lokalnej restauracji: ${mt.klik} ${odmianaPl(mt.n, 'kliknięcie', 'kliknięcia', 'kliknięć')} i\u00A0${mt.wysw} wyświetleń w\u00A0Google w\u00A0${mt.dni} dni (${mt.okres}, Google Search Console). W\u00A0gastronomii wzrost napędzają zapytania lokalne i Mapy.`,
        `Most search engine optimisation companies stop at rankings and leave identity to somebody else; we treat the two as one project. Madame Thai, a new website for a local restaurant: ${mt.klik} clicks and ${mt.wysw} Google impressions in ${mt.dni} days (${mt.okres}, Google Search Console).`,
        `Madame Thai, neue Website eines lokalen Restaurants: ${mt.klik} Klicks und ${mt.wysw} Impressionen in Google innerhalb von ${mt.dni} Tagen (${mt.okres}, Google Search Console). Lokale Suchanfragen und Google Maps treiben die Sichtbarkeit vom Start weg.`
      ),
      mikro: t3(['Źródło: Search Console', 'Pomiar: Codzienny'], ['Source: Search Console', 'Tracking: Daily'], ['Quelle: Search Console', 'Messung: Täglich']),
    },
    {
      id: 'staniax', pole: 'brzoskwinia', klient: 'Staniax',
      tag: t3('B2B od zera', 'B2B from zero', 'B2B von null'),
      liczba: st.klik,
      podpis: [jednostka(st.n), st.okres],
      tytul: t3('Wzrost widoczności producenta B2B', 'Visibility growth for a B2B manufacturer', 'Sichtbarkeitsaufbau für einen B2B-Hersteller'),
      opis: t3(
        `Staniax, producent z branży metalizacji próżniowej: start w\u00A0maju 2026 od zerowej widoczności. W\u00A0ostatnich ${st.dni} dniach pomiaru: ${st.klik} ${odmianaPl(st.n, 'kliknięcie', 'kliknięcia', 'kliknięć')} i\u00A0${st.wysw} wyświetleń w\u00A0Google (${st.okres}, Google Search Console). Wzrost widoczności przyszedł z\u00A0treści odpowiadających na pytania klientów przemysłowych, a\u00A0nie z\u00A0ogólnych fraz, na które młoda domena nie ma szans.`,
        `Merely being online is not enough. Unlike traditional SEO firms, we provide SEO for companies that combines advanced optimization with conversion psychology. Staniax, a vacuum metallising manufacturer, started from zero visibility in May 2026. The last ${st.dni} days measured brought ${st.klik} clicks and ${st.wysw} Google impressions (${st.okres}, Google Search Console).`,
        `Staniax, B2B-Hersteller für Vakuummetallisierung, startete im Mai 2026 ohne Sichtbarkeit. In den letzten ${st.dni} gemessenen Tagen: ${st.klik} Klicks und ${st.wysw} Impressionen in Google (${st.okres}, Google Search Console).`
      ),
      mikro: t3(['Strategia: Klastry B2B', 'Dane: GSC Live'], ['Strategy: B2B Clusters', 'Data: GSC Live'], ['Strategie: B2B-Cluster', 'Daten: GSC Live']),
    },
    {
      id: 'domena', pole: 'pomarancz', figura: 'kalendarz',
      tag: t3('Pierwsze tygodnie', 'First weeks', 'Erste Wochen'),
      liczba: t3('18 dni', '18 days', '18 Tage'),
      tytul: t3('Dynamiczny wzrost widoczności nowej strony', 'Dynamic visibility growth for a new domain', 'Schnelle Indexierung einer neuen Domain'),
      opis: t3(
        'TQL, świeżo uruchomiona strona firmy wdrażającej normy ISO: pierwsze 296 wyświetleń i średnia pozycja 34,6 w pierwszych 18 dniach od startu (5-22.08.2026). Optymalizujemy intencjonalne frazy komercyjne, dostarczając klientów z Google gotowych do zakupu.',
        'We meticulously optimize for high-intent commercial keywords. As one of the top SEO optimization companies, we drive qualified buyers directly from Google. TQL, a freshly launched ISO consultancy website: its first 296 impressions and an average position of 34.6 in the first 18 days after launch (5-22 Aug 2026).',
        'TQL, neu gestartete Website einer ISO-Beratung: die ersten 296 Impressionen und eine durchschnittliche Position von 34,6 bereits in den ersten 18 Tagen nach dem Start (05.-22.08.2026) dank klarer kaufnaher Themenstruktur.'
      ),
      mikro: t3(['Indeksacja: IndexNow'], ['Indexing: IndexNow'], ['Indexierung: IndexNow']),
    },
    {
      id: 'predkosc', pole: 'biale', figura: 'stoper',
      tag: t3('Szybkość i UX', 'Speed & UX', 'Performance & UX'),
      przed: 'LCP ≤',
      liczba: lang === 'en' ? '2.5 s' : '2,5 s',
      tytul: t3('Błyskawiczna wydajność i ocena Google', 'Lightning performance & Google score', 'Schnelle Ladezeiten & Core Web Vitals'),
      opis: t3(
        'Eliminujemy opóźnienia, dostarczając strony ładujące się w ułamku sekundy, co obniża wskaźnik odrzuceń do minimum. Celujemy w progi Google dla dobrego wyniku: LCP do 2,5 s, INP do 200 ms, CLS do 0,1 (dane polowe). Nasze strony ofertowe uzyskały w teście laboratoryjnym Lighthouse na telefonie z 19.11.2026 (mediana z trzech pomiarów) 81-94/100; do oceny służą dane polowe, Lighthouse do debugowania.',
        'Page speed is where businesses and search engine optimization agencies lose most rankings, so we treat it as a core deliverable: we eliminate frustrating loading delays, serving split-second optimized web pages that drastically reduce bounce rates. Our advanced caching strategies and streamlined code architectures help your site meet the Core Web Vitals thresholds: LCP up to 2.5 s, INP up to 200 ms, CLS up to 0.1 (field data). Lab test with Lighthouse on a phone, 19 November 2026 (median of three runs): 81-94/100 on our own pages; field data is used for assessment and Lighthouse for debugging.',
        'Wir optimieren konsequent auf die offiziellen Google-Schwellenwerte: LCP bis 2,5 s, INP bis 200 ms, CLS bis 0,1 (Felddaten). Im mobilen Lighthouse-Labortest vom 19.11.2026 (Median aus drei Läufen) erreichten unsere Angebotsseiten 81-94/100 Punkte.'
      ),
      mikro: t3(['INP ≤ 200 ms · CLS ≤ 0,1', 'Uptime: 99,99%'], ['INP ≤ 200 ms · CLS ≤ 0.1', 'Uptime: 99.99%'], ['INP ≤ 200 ms · CLS ≤ 0,1', 'Uptime: 99,99%']),
    },
  ];
}
