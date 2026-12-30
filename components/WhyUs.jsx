'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { Reveal, RevealItem } from './ScrollReveal';
import Dwuton from './Dwuton';
import Figura from './Figura';
import { zachowaniePrzewijania } from '@/lib/ruch';
import { dokladnie, odmianaPl, okresGsc, wSkrocie } from '@/lib/formatGsc';
import { useRealizacjeGsc } from '@/lib/useRealizacjeGsc';

/* 24.12.2026: karty Madame Thai i Staniax biorą liczby, okres i daty z tych samych danych GSC co
   sekcja „Wybrane realizacje” (lib/useRealizacjeGsc.js). Wcześniej były wpisane na sztywno z sierpnia
   (187 i 152 kliknięcia), a niżej na tej samej stronie stały bieżące. */

/* 24.12.2026 (runda 6): stała siatka zamiast karuzeli. Karuzela przewijała się sama, zanim ktoś ją zobaczył,
   a liczniki pokazywały przez chwilę inne liczby niż opis karty. Na komputerze widać wszystkie pięć kart naraz
   (3 + 2), na telefonie karty przewija się palcem albo strzałkami. */

/* 25.12.2026 (runda 7): na telefonie strzałki stoją pod kartami razem z licznikiem „1 / 5” i gasną na końcach. */
const LICZNIK = {
  pl: (nr, ile) => `Karta ${nr} z ${ile}`,
  en: (nr, ile) => `Card ${nr} of ${ile}`,
  de: (nr, ile) => `Karte ${nr} von ${ile}`,
};

/* Zakresy, które nie mogą łamać się na łączniku: „24.09-23.12.2026”, „05.-22.08.2026”, „5-22 Aug 2026”, „81-94/100”. */
const NIELAMLIWE = /(\d[\d.]*-\d[\d.]*\d{4}|\d{1,2}-\d{1,2} [A-Z][a-z]+ \d{4}|\d+-\d+\/\d+)/;
const bezLamania = (tekst) => tekst.split(NIELAMLIWE).map((czesc, i) => (
  // split z grupą: nieparzyste elementy to dopasowane zakresy
  i % 2 ? <span key={i} style={{ whiteSpace: 'nowrap' }}>{czesc}</span> : czesc
));

/* Odległość między początkami dwóch sąsiednich kart (szerokość karty + odstęp siatki). */
function krokKart(el) {
  const karty = el.querySelectorAll('.wu-karta');
  return (karty.length > 1 && karty[1].offsetLeft - karty[0].offsetLeft) || el.clientWidth;
}

export default function WhyUs({ isMainContent = false }) {
  const lang = useLocale();
  const t3 = (pl, en, de) => (lang === 'de' ? de : lang === 'pl' ? pl : en);
  const siatka = useRef(null);
  // Która karta jest przy lewej krawędzi i czy rząd dojechał do końca (tylko telefon: niżej siatka się nie przewija).
  const [poz, setPoz] = useState({ nr: 1, koniec: false });

  useEffect(() => {
    const el = siatka.current;
    if (!el) return undefined;
    let klatka = 0;
    const odczytaj = () => {
      klatka = 0;
      const ile = el.querySelectorAll('.wu-karta').length;
      const koniec = el.scrollLeft > 0 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      const nr = koniec ? ile : Math.min(ile, Math.round(el.scrollLeft / krokKart(el)) + 1);
      setPoz((p) => (p.nr === nr && p.koniec === koniec ? p : { nr, koniec }));
    };
    const naPrzewijanie = () => { if (!klatka) klatka = requestAnimationFrame(odczytaj); };
    el.addEventListener('scroll', naPrzewijanie, { passive: true });
    return () => {
      el.removeEventListener('scroll', naPrzewijanie);
      cancelAnimationFrame(klatka);
    };
  }, []);

  const przewin = (kierunek) => {
    const el = siatka.current;
    if (!el) return;
    el.scrollBy({ left: kierunek * krokKart(el), behavior: zachowaniePrzewijania() });
  };

  const Wrapper = isMainContent ? 'section' : 'aside';
  const wrapperProps = isMainContent ? {} : { 'data-nosnippet': 'true', 'aria-label': t3('Dlaczego my', 'Why us', 'Warum wir') };

  const { metryki, serie } = useRealizacjeGsc();
  const klientGsc = (id) => {
    const m = metryki[id];
    return { n: m.totalClicks, klik: dokladnie(m.totalClicks, lang), wysw: wSkrocie(m.totalImpr, lang), dni: m.days, okres: okresGsc(m.startDate, m.endDate, lang) };
  };
  const mt = klientGsc('madamethai');
  const st = klientGsc('staniax');
  const jednostka = (n) => t3(`${odmianaPl(n, 'kliknięcie', 'kliknięcia', 'kliknięć')} z Google`, 'Google clicks', 'Google-Klicks');

  const whyUsCards = [
    {
      id: 1,
      figura: 'lista', motyw: 'noc',
      // 29.10.2026 (D3): karty z liczbami bez zrodla (81%, +80%, +23%, +310%) zastapione
      // panelem klienta i danymi z Google Search Console z wpisu "Wyniki wdrozen SEO 2026".
      mikro: lang === 'de'
        ? ['SLA-Garantie: 99,9%', 'Reaktionszeit: ≤ 24 Std.']
        : lang === 'pl'
          ? ['Gwarancja SLA: 99,9%', 'Czas reakcji: ≤ 24 h']
          : ['SLA Guarantee: 99.9%', 'Response: ≤ 24 h'],
      tag: t3('Panel klienta', 'Client portal', 'KUNDENPORTAL'),
      metric: '24/7',
      title: t3('Wyniki widoczne codziennie', 'Results you can see every day', 'Ergebnisse täglich im Blick'),
      description: t3(
        'Każdy klient dostaje panel z danymi z Google Search Console, zapytaniami z formularza i telefonu, dziennikiem naszych prac i opisem każdej zmiany kodu strony. Widzisz wzrost zapytań i to, za co płacisz, zanim przyjdzie raport miesięczny.',
        'Partnering with a professional SEO company and marketing agency is a critical step for growth. Every client gets a 24/7 portal with Google Search Console data, form and phone enquiries, a log of our work and a plain-language summary of every change to the site.',
        'Jeder Kunde erhält ab dem ersten Tag ein 24/7-Kundenportal mit echten Daten aus der Google Search Console, Anfragen per Formular und Telefon, unserem Arbeitsprotokoll mit Datum und verständlichen Beschreibungen jeder Code-Änderung (Oberfläche auf Polnisch und Englisch).'
      )
    },
    {
      id: 2,
      tygodnie: serie.madamethai, motyw: 'pomarancz',
      mikro: lang === 'de'
        ? ['Quelle: Search Console', 'Messung: Täglich']
        : lang === 'pl'
          ? ['Źródło: Search Console', 'Pomiar: Codzienny']
          : ['Source: Search Console', 'Tracking: Daily'],
      tag: t3('SEO lokalne', 'Local SEO', 'Lokales SEO'),
      metric: mt.n,
      podpis: [jednostka(mt.n), mt.okres],
      title: t3('Wzrost widoczności lokalnej restauracji', 'Local visibility growth for a restaurant', 'Lokales Sichtbarkeitswachstum für ein Restaurant'),
      description: t3(
        `Madame Thai, nowa strona lokalnej restauracji: ${mt.klik} ${odmianaPl(mt.n, 'kliknięcie', 'kliknięcia', 'kliknięć')} i\u00A0${mt.wysw} wyświetleń w\u00A0Google w\u00A0${mt.dni} dni (${mt.okres}, Google Search Console). W\u00A0gastronomii wzrost napędzają zapytania lokalne i Mapy.`,
        `Most search engine optimisation companies stop at rankings and leave identity to somebody else; we treat the two as one project. Madame Thai, a new website for a local restaurant: ${mt.klik} clicks and ${mt.wysw} Google impressions in ${mt.dni} days (${mt.okres}, Google Search Console).`,
        `Madame Thai, neue Website eines lokalen Restaurants: ${mt.klik} Klicks und ${mt.wysw} Impressionen in Google innerhalb von ${mt.dni} Tagen (${mt.okres}, Google Search Console). Lokale Suchanfragen und Google Maps treiben die Sichtbarkeit vom Start weg.`
      )
    },
    {
      id: 3,
      tygodnie: serie.staniax,
      mikro: lang === 'de'
        ? ['Strategie: B2B-Cluster', 'Daten: GSC Live']
        : lang === 'pl'
          ? ['Strategia: Klastry B2B', 'Dane: GSC Live']
          : ['Strategy: B2B Clusters', 'Data: GSC Live'],
      tag: t3('B2B od zera', 'B2B from zero', 'B2B von null'),
      metric: st.n,
      podpis: [jednostka(st.n), st.okres],
      title: t3('Wzrost widoczności producenta B2B', 'Visibility growth for a B2B manufacturer', 'Sichtbarkeitsaufbau für einen B2B-Hersteller'),
      description: t3(
        `Staniax, producent z branży metalizacji próżniowej: start w\u00A0maju 2026 od zerowej widoczności. W\u00A0ostatnich ${st.dni} dniach pomiaru: ${st.klik} ${odmianaPl(st.n, 'kliknięcie', 'kliknięcia', 'kliknięć')} i\u00A0${st.wysw} wyświetleń w\u00A0Google (${st.okres}, Google Search Console). Wzrost widoczności przyszedł z\u00A0treści odpowiadających na pytania klientów przemysłowych, a\u00A0nie z\u00A0ogólnych fraz, na które młoda domena nie ma szans.`,
        `Merely being online is not enough. Unlike traditional SEO firms, we provide SEO for companies that combines advanced optimization with conversion psychology. Staniax, a vacuum metallising manufacturer, started from zero visibility in May 2026. The last ${st.dni} days measured brought ${st.klik} clicks and ${st.wysw} Google impressions (${st.okres}, Google Search Console).`,
        `Staniax, B2B-Hersteller für Vakuummetallisierung, startete im Mai 2026 ohne Sichtbarkeit. In den letzten ${st.dni} gemessenen Tagen: ${st.klik} Klicks und ${st.wysw} Impressionen in Google (${st.okres}, Google Search Console).`
      )
    },
    {
      id: 4,
      figura: 'umowa', motyw: 'brzoskwinia',
      mikro: lang === 'de'
        ? ['Indexierung: IndexNow']
        : lang === 'pl'
          ? ['Indeksacja: IndexNow']
          : ['Indexing: IndexNow'],
      tag: t3('Nowa domena', 'New domain', 'Neue Domain'),
      metric: t3('18 dni', '18 days', '18 Tage'),
      title: t3('Dynamiczny wzrost widoczności nowej strony', 'Dynamic visibility growth for a new domain', 'Schnelle Indexierung einer neuen Domain'),
      description: t3(
        'TQL, świeżo uruchomiona strona firmy wdrażającej normy ISO: pierwsze 296 wyświetleń i średnia pozycja 34,6 w pierwszych 18 dniach od startu (5-22.08.2026). Optymalizujemy intencjonalne frazy komercyjne, dostarczając klientów z Google gotowych do zakupu.',
        'We meticulously optimize for high-intent commercial keywords. As one of the top SEO optimization companies, we drive qualified buyers directly from Google. TQL, a freshly launched ISO consultancy website: its first 296 impressions and an average position of 34.6 in the first 18 days after launch (5-22 Aug 2026).',
        'TQL, neu gestartete Website einer ISO-Beratung: die ersten 296 Impressionen und eine durchschnittliche Position von 34,6 bereits in den ersten 18 Tagen nach dem Start (05.-22.08.2026) dank klarer kaufnaher Themenstruktur.'
      )
    },
    {
      id: 5,
      figura: 'predkosc',
      mikro: lang === 'de'
        ? ['INP ≤ 200 ms · CLS ≤ 0,1', 'Uptime: 99,99%']
        : lang === 'pl'
          ? ['INP ≤ 200 ms · CLS ≤ 0,1', 'Uptime: 99,99%']
          : ['INP ≤ 200 ms · CLS ≤ 0.1', 'Uptime: 99.99%'],
      tag: t3('Wydajność i UX', 'Performance & UX', 'Performance & UX'),
      metric: lang === 'en' ? 'LCP ≤ 2.5 s' : 'LCP ≤ 2,5 s',
      title: t3('Błyskawiczna wydajność i ocena Google', 'Lightning performance & Google score', 'Schnelle Ladezeiten & Core Web Vitals'),
      description: t3(
        'Eliminujemy opóźnienia, dostarczając strony ładujące się w ułamku sekundy, co obniża wskaźnik odrzuceń do minimum. Celujemy w progi Google dla dobrego wyniku: LCP do 2,5 s, INP do 200 ms, CLS do 0,1 (dane polowe). Nasze strony ofertowe uzyskały w teście laboratoryjnym Lighthouse na telefonie z 19.11.2026 (mediana z trzech pomiarów) 81-94/100; do oceny służą dane polowe, Lighthouse do debugowania.',
        'Page speed is where businesses and search engine optimization agencies lose most rankings, so we treat it as a core deliverable: we eliminate frustrating loading delays, serving split-second optimized web pages that drastically reduce bounce rates. Our advanced caching strategies and streamlined code architectures help your site meet the Core Web Vitals thresholds: LCP up to 2.5 s, INP up to 200 ms, CLS up to 0.1 (field data). Lab test with Lighthouse on a phone, 19 November 2026 (median of three runs): 81-94/100 on our own pages; field data is used for assessment and Lighthouse for debugging.',
        'Wir optimieren konsequent auf die offiziellen Google-Schwellenwerte: LCP bis 2,5 s, INP bis 200 ms, CLS bis 0,1 (Felddaten). Im mobilen Lighthouse-Labortest vom 19.11.2026 (Median aus drei Läufen) erreichten unsere Angebotsseiten 81-94/100 Punkte.'
      )
    }
  ];

  return (
    <Wrapper className="why-us" id="why-us" data-kursor="obraz" data-petla="" {...wrapperProps}>
      {/* 7.11.2026: mgla nad gorami w swicie (dekoracja, app/wyglad.css). */}
      <div className="mgla-dryf" aria-hidden="true"><span /></div>
      <div className="container">
        <Reveal className="section-header">
          <div className="section-tag">
            <span className="asterisk">✳</span> {t3('Dlaczego my', 'Why us', 'Warum wir')}
          </div>
          <h2>
            <Dwuton tekst={t3(
                'Twój projekt, strony i skuteczne pozycjonowanie - agencja marketingowa nastawiona na wyniki',
                'An SEO and marketing agency for companies that measure pipeline, not rankings',
                'Messbare Sichtbarkeit in Google und KI-Systemen - belegt durch echte Projektdaten'
              )} />
          </h2>
          <div className="glowa-prawa">
          {lang === 'en' && (
            <h2 className="wu-podtytul">
              Selected B2B projects delivered end to end - strategy, build and search visibility.
            </h2>
          )}
          <p>
              {t3(
                'Tworzymy rozwiązania poparte twardymi danymi analitycznymi i psychologią podejmowania decyzji zakupowych. Agencja SEO Warszawa to nasz adres, nie slogan - jako agencja marketingowa prowadzimy projekt, strony i pozycjonowanie w jednym zespole.',
                'We craft digital solutions backed by hard analytics and buyer psychology. Whether you call us an SEO firm or a search engine optimization agency, our job is the same: measurable pipeline growth.',
                'Wir verbinden technisches SEO, Datenanalyse und Kaufpsychologie in einem festen Team - mit nachprüfbaren Zahlen aus der Google Search Console statt unverbindlicher Versprechen.'
              )}
          </p>
          </div>
        </Reveal>

        <div className="wu-siatka" ref={siatka} tabIndex={0} role="group" aria-label={t3('Dlaczego my: pięć powodów', 'Why us: five reasons', 'Warum wir: fünf Gründe')}>
          {whyUsCards.map((item) => (
            <RevealItem key={item.id} className={`wu-karta wu-karta--${item.id} z-figura`} data-motyw={item.motyw}>
              <div className="wu-gora">
                <span className="wu-tag">{item.tag}</span>
              </div>
              <div className="wu-liczba">
                <strong>{typeof item.metric === 'number' ? dokladnie(item.metric, lang) : item.metric}</strong>
                {item.podpis && <span>{item.podpis[0]}<br /><span style={{ whiteSpace: 'nowrap' }}>{item.podpis[1]}</span></span>}
              </div>
              {/* Obraz karty: prawdziwe tygodnie z Search Console albo figura pojęcia. */}
              {item.tygodnie && (
                <div className="wu-slupki" data-w-oknie="" aria-hidden="true">
                  {item.tygodnie.map((t, i) => <span key={t[0]} style={{ '--h': `${Math.max(4, Math.round((t[2] / Math.max(...item.tygodnie.map((x) => x[2]), 1)) * 100))}%`, '--i': i }} />)}
                </div>
              )}
              {item.figura && <div className="karta-figura wu-figura"><Figura nazwa={item.figura} /></div>}
              <h3>{item.title}</h3>
              <p>{bezLamania(item.description)}</p>
              <div className="wu-mikro">
                {item.mikro.map((m) => <span key={m}>{m}</span>)}
              </div>
            </RevealItem>
          ))}
        </div>

        {/* Sterowanie rzędem kart na telefonie (od 680 px ukryte w CSS): pod kartami, w zasięgu kciuka. */}
        <div className="wu-strzalki">
          <p className="wu-licznik" aria-live="polite">
            <span className="sr-only">{(LICZNIK[lang] ?? LICZNIK.en)(poz.nr, whyUsCards.length)}</span>
            <span aria-hidden="true"><b>{poz.nr}</b> / {whyUsCards.length}</span>
          </p>
          <button type="button" onClick={() => przewin(-1)} aria-disabled={poz.nr === 1} aria-label={t3('Poprzednia karta', 'Previous card', 'Vorherige Karte')}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button type="button" onClick={() => przewin(1)} aria-disabled={poz.koniec} aria-label={t3('Następna karta', 'Next card', 'Nächste Karte')}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      </div>
    </Wrapper>
  );
}
