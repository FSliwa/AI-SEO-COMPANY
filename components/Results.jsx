'use client';

import { useEffect, useRef } from 'react';
import { useLocale } from 'next-intl';
import { Reveal } from './ScrollReveal';
import { sectionId, hash } from '@/lib/anchors';
import { AUDYT, AUTORYTET, WIDOCZNOSC } from '@/lib/narzedziaLiczby';
import { przekazAdresAudytu } from '@/lib/startAudytu';
import { track } from '@/lib/track';
import TarczaDiagnostyki from './TarczaDiagnostyki';
import './Results.css';

/* Znak kolumny = kształt z tarczy pod spodem, więc kolumny są jej legendą. */
const ZNAKI = [
  <path key="k" d="M12 3v18" strokeWidth="5" />,
  <path key="p" d="M3 3h18v18H3z" fill="#FBE6DD" stroke="none" />,
  <circle key="d" cx="12" cy="12" r="7" fill="#FFFFFF" stroke="none" />,
  <path key="c" d="M12 7v10" strokeWidth="10" />,
];

export default function Results() {
  const lang = useLocale();
  const pl = lang === 'pl';
  const de = lang === 'de';
  const mlnDomen = pl ? '135 mln' : de ? '135-Mio.' : '135M';

  const filary = pl
    ? [
        {
          nr: '01',
          tytul: `Crawler ${AUDYT.regul} reguł i CWV`,
          opis: 'Bada kody HTTP, indeksację, strukturę nagłówków oraz mobilny PageSpeed Insights na żywo.',
          ryzyko: false,
        },
        {
          nr: '02',
          tytul: `${WIDOCZNOSC.silnikow} silników odpowiedzi AI`,
          opis: 'Odpytuje ChatGPT, Gemini, Perplexity, Claude i AI Overviews prawdziwymi pytaniami klientów.',
          ryzyko: false,
        },
        {
          nr: '03',
          tytul: `Graf ${mlnDomen} domen`,
          opis: `Wylicza autorytet linków 0-100 z publicznego grafu sieciowego i zestawia z ${AUTORYTET.konkurentow} konkurentami.`,
          ryzyko: false,
        },
        {
          nr: '04',
          tytul: 'Detekcja blokad i strat',
          opis: 'Wskazuje zablokowane boty AI w robots.txt oraz miesięczny zysk uciekający poza TOP 3.',
          ryzyko: true,
        },
      ]
    : de
      ? [
          {
            nr: '01',
            tytul: `${AUDYT.regul}-Regeln-Crawler & CWV`,
            opis: 'Prüft HTTP-Statuscodes, Indexierbarkeit, Überschriftenstruktur und mobiles PageSpeed Insights live.',
            ryzyko: false,
          },
          {
            nr: '02',
            tytul: `${WIDOCZNOSC.silnikow} KI-Antwortsysteme`,
            opis: 'Fragt ChatGPT, Gemini, Perplexity, Claude und Google AI Overviews mit echten Kundenfragen ab.',
            ryzyko: false,
          },
          {
            nr: '03',
            tytul: `${mlnDomen}-Domain-Graph`,
            opis: `Berechnet die Link-Autorität von 0-100 aus dem öffentlichen Webgraphen im Vergleich zu ${AUTORYTET.konkurentow} Wettbewerbern.`,
            ryzyko: false,
          },
          {
            nr: '04',
            tytul: 'Blockaden- & Verlustanalyse',
            opis: 'Erkennt in der robots.txt gesperrte KI-Crawler und beziffert den monatlichen Gewinnverlust außerhalb der TOP 3.',
            ryzyko: true,
          },
        ]
      : [
          {
            nr: '01',
            tytul: `${AUDYT.regul}-rule crawler & CWV`,
            opis: 'Inspects HTTP status codes, indexability, heading hierarchy and mobile PageSpeed Insights live.',
            ryzyko: false,
          },
          {
            nr: '02',
            tytul: `${WIDOCZNOSC.silnikow} AI answer engines`,
            opis: 'Queries ChatGPT, Gemini, Perplexity, Claude and Google AI Overviews with real buyer prompts.',
            ryzyko: false,
          },
          {
            nr: '03',
            tytul: `${mlnDomen}-domain link graph`,
            opis: `Computes a 0-100 authority score from the public web graph against up to ${AUTORYTET.konkurentow} competitors.`,
            ryzyko: false,
          },
          {
            nr: '04',
            tytul: 'Bot blocks & revenue gap',
            opis: 'Flags AI crawlers blocked in robots.txt and estimates profit lost outside Google TOP 3.',
            ryzyko: true,
          },
        ];

  const ctaNaglowek = pl
    ? 'Chcesz osiągnąć podobne wyniki?'
    : de
      ? 'Möchten Sie ähnliche Ergebnisse erzielen?'
      : 'Want to achieve similar results?';
  const ctaOpis = pl
    ? 'Sprawdź, co blokuje Twoją stronę w Google: darmowy audyt SEO online w 49 regułach albo wycena pełnego audytu w 24 h.'
    : de
      ? 'Prüfen Sie kostenlos in 49 Regeln, was Ihre Website in Google bremst, oder fordern Sie ein Angebot innerhalb von 24 Stunden an.'
      : 'Find out what holds your site back: run the free online SEO audit (49 rules) or request a quote for a full audit within 24 h.';
  const ctaHref = pl
    ? '/narzedzia/audyt-seo'
    : de
      ? '/de/tools/kostenloser-seo-audit'
      : '/en/tools/free-seo-audit';
  const ctaTekst = pl ? 'Sprawdź stronę za darmo' : de ? 'Website kostenlos prüfen' : 'Run the free audit';
  const ctaCenyTekst = pl ? 'Zobacz ceny pakietów' : de ? 'Paketpreise ansehen' : 'See package prices';
  const polePodpis = pl ? 'Adres Twojej strony' : de ? 'Adresse Ihrer Website' : 'Your website address';
  const polePrzyklad = pl ? 'twojafirma.pl' : de ? 'ihre-firma.de' : 'yourcompany.com';
  const wyslane = useRef(false);
  useEffect(() => {
    // Powrót przyciskiem „wstecz” przywraca stronę z pamięci: pasek ma znów działać.
    const odblokuj = () => { wyslane.current = false; };
    window.addEventListener('pageshow', odblokuj);
    return () => window.removeEventListener('pageshow', odblokuj);
  }, []);
  const sprawdz = (e) => {
    if (wyslane.current) {
      e.preventDefault();
      return;
    }
    const pole = e.currentTarget.elements.url;
    const adres = pole.value.trim();
    if (!adres) {
      e.preventDefault();
      pole.value = '';
      pole.reportValidity();
      return;
    }
    wyslane.current = true;
    track('cta_click', { cta_location: 'results_free_audit', cta_text: ctaTekst, page_path: window.location.pathname, link_url: ctaHref });
    if (!przekazAdresAudytu(adres)) return;
    e.preventDefault();
    window.location.assign(ctaHref);
  };
  const h3Linia1 = pl ? 'Zbudowane pod twardą analitykę' : de ? 'Entwickelt für präzise Analytik' : 'Built for technical precision';
  const h3Linia2 = pl ? 'i widoczność w Google oraz AI' : de ? 'und Sichtbarkeit in Google & KI' : 'and visibility in Google & AI';
  const analitykaOpis = pl
    ? 'Cztery warstwy diagnostyki zasilające nasze darmowe narzędzia oraz panel klienta 24/7'
    : de
      ? 'Vier Diagnoseschichten für unsere kostenlosen SEO-Tools und das 24/7-Kundenportal'
      : 'Four diagnostic layers powering our free tools and the 24/7 client portal';

  return (
    <section
      className="results results--kopula"
      id={sectionId('wyniki', lang)}
      data-kursor="obraz"
      data-kursor-przezroczyste="jasne"
      data-petla=""
    >
      {/* Pasmo gór przechodzące w pomarańcz z grafik na LinkedIn */}
      <div className="results-noc-kopula" aria-hidden="true" />

      <div className="container" data-header-box="">
        <Reveal className="results-content results-cta-karta">
          <div className="results-text">
            <h2>{ctaNaglowek}</h2>
            <p>{ctaOpis}</p>
          </div>
          <div className="results-cta-akcje">
            {/* Pasek wyszukiwarki z banera na LinkedIn jako pole darmowego audytu (24.12.2026). Bez JS formularz
                wysyła GET ?url=, które tylko wypełnia pole narzędzia. */}
            <form className="results-pasek" action={ctaHref} method="get" onSubmit={sprawdz}>
              <label htmlFor="results-audyt-url" className="sr-only">{polePodpis}</label>
              <span className="results-pasek-pole">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7" /><path d="m20 20-4.2-4.2" /></svg>
                <input
                  id="results-audyt-url"
                  name="url"
                  type="text"
                  required
                  maxLength={300}
                  inputMode="url"
                  autoComplete="url"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder={polePrzyklad}
                />
              </span>
              <button type="submit" className="results-pasek-przycisk">{ctaTekst}</button>
            </form>
            <a href={hash('cennik', lang)} className="results-cta-ceny" data-cta="results_pricing">
              {ctaCenyTekst} <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>
      </div>

      {/* Cztery warstwy diagnostyki i tarcza, na której każdy kształt jest liczbą */}
      <div className="results-analityka" data-header-box="">
        <div className="results-analityka-nagl">
          <h3 className="results-analityka-h3">
            <span className="results-h3-jasny">{h3Linia1}</span>{' '}
            <span className="results-h3-akcent">{h3Linia2}</span>
          </h3>
          <p className="results-analityka-opis">{analitykaOpis}</p>
        </div>

        <div className="results-scena-globu">
          <ul className="results-filary">
            {filary.map((f, idx) => {
              return (
                <li
                  key={f.nr}
                  className={`results-filar${f.ryzyko ? ' results-filar--ryzyko' : ''}`}
                >
                  <div className="results-filar-tresc r-odsl">
                    <div className="results-filar-meta">
                      <span className="results-filar-ikona" aria-hidden="true">
                        <svg viewBox="0 0 24 24">{ZNAKI[idx]}</svg>
                      </span>
                    </div>
                    <h4 className="results-filar-tytul">{f.tytul}</h4>
                    {/* Zakres „0-100” nie łamie się po łączniku (runda 7). */}
                    <p className="results-filar-opis">
                      {f.opis.split(/(\d+-\d+)/).map((cz, i) => (i % 2 ? <span key={cz} style={{ whiteSpace: 'nowrap' }}>{cz}</span> : cz))}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <TarczaDiagnostyki lang={lang} />
        </div>
      </div>
    </section>
  );
}
