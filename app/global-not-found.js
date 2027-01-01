// 5.11.2026 (PLAN-v2 rozdz. 7, „404”; TS-12 i BL-05 po weryfikacji): strona dla adresow, ktore
// nie pasuja do zadnej trasy (/nie-istnieje-123, /en/xyz, stare linki zewnetrzne). Wlaczona
// flaga experimental.globalNotFound w next.config.mjs.
//
// Dlaczego ten plik, a nie [...rest] + not-found (lataka T6): w Next 16.2.12 tamten wariant
// oddawal z serwera pusta powloke __next_error__ (0 linkow, bez H1), nawigacja pojawiala sie
// dopiero po hydracji, a kazdy skan botow wolal funkcje. Ten plik renderuje sie statycznie:
// status 404, <html lang>, H1 i linki sa w HTML z serwera (build weryfikacyjny 5.11: 404,
// x-nextjs-cache HIT). noindex Next dokleja sam do kazdej odpowiedzi 404 (takze tej), wiec
// metadata nie ustawia robots - druga meta robots bylaby duplikatem.
//
// Ograniczenia (swiadome):
// - Plik omija layout app/[locale]/layout.js: brak naglowka, stopki, banera zgody i gtag.
//   Zdarzenie page_404 (BL-05) wysyla tylko app/[locale]/not-found.js, czyli notFound()
//   w istniejacych trasach. Wczytanie tu gtag wymagaloby osobnego trybu zgody (art. 173 Pt)
//   bez banera - nie robimy tego. Wejscia na nieznane adresy widac w logach Vercel.
// - Jeden wariant jezykowy: polski z angielskim podtytulem i linkiem do /en (plik nie zna
//   locale, bo nie przechodzi przez segment [locale]).
// - Linki przez next/link bez prefetchu (w HTML to zwykle <a href>): ta strona ma inny root
//   layout niz reszta serwisu, wiec przejscie i tak jest pelnym przeladowaniem, a prefetch
//   7 tras z kazdej odslony 404 bylby zbednym ruchem. Link z next/link, nie z @/i18n/routing,
//   bo tu nie ma NextIntlClientProvider.
import './globals.css';
import './wyglad.css';
// Rozmiary pisma (--t-h2, --t-wstep…) są w :root tego pliku. Bez niego nagłówki 404 miały wielkość tekstu.
import './nowa-most.css';
import '@/components/Strona404.css';
import './skala.css';
import Link from 'next/link';
import Rysunek404 from '@/components/Rysunek404';
import { Montserrat } from 'next/font/google';

// Te same pisma co w app/[locale]/layout.js (30.12.2026: Montserrat zamiast Geist).
const geist = Montserrat({ subsets: ['latin', 'latin-ext'], variable: '--font-geist', display: 'swap' });

export const metadata = {
  title: 'Nie ma takiej strony (404) - AI SEO COMPANY',
  description: 'Strona pod tym adresem nie istnieje. Przejdź do usług, cennika, audytu SEO albo bloga AI SEO COMPANY.',
};

const LINKI = [
  ['/pozycjonowanie-stron-internetowych', 'Pozycjonowanie stron'],
  ['/pozycjonowanie-w-ai', 'Pozycjonowanie w AI'],
  ['/cennik-pozycjonowania', 'Cennik pozycjonowania'],
  ['/audyt-seo', 'Audyt SEO'],
  ['/blog', 'Blog'],
  ['/#kontakt', 'Kontakt'],
];

export default function GlobalNotFound() {
  return (
    <html lang="pl" className={geist.variable}>
      <body style={{ fontFamily: 'var(--font-geist), sans-serif', fontWeight: 500 }}>
        <main className="n404">
          <div className="n404-pole">
            <div className="n404-tekst">
              <Link href="/" prefetch={false} className="n404-logo" aria-label="AI SEO COMPANY - strona główna">
                {/* eslint-disable-next-line @next/next/no-img-element -- statyczny SVG logotypu, bez optymalizacji */}
                <img src="/marka/logo-na-ciemne.svg" alt="Logotyp AI SEO COMPANY" width={165} height={40} />
              </Link>
              <h1>Nie ma takiej strony (404)</h1>
              <p className="n404-podtytul" lang="en">Page not found</p>
              <p className="n404-lead">
                Adres mógł się zmienić albo zawiera literówkę. Wybierz jedną z najczęściej odwiedzanych stron:
              </p>
              <Link href="/" prefetch={false} className="n404-akcja">Strona główna</Link>
            </div>
            <Rysunek404 />
          </div>
          <div className="container n404-dol">
            <ul className="n404-lista">
              {LINKI.map(([href, etykieta]) => (
                <li key={href}>
                  <Link href={href} prefetch={false} className="n404-wiersz"><span>{etykieta}</span><span aria-hidden="true">→</span></Link>
                </li>
              ))}
            </ul>
            <p className="n404-dopisek">
              Telefon: <a href="tel:+48518815055">+48 518 815 055</a>
            </p>
            <p className="n404-dopisek" lang="en">
              Looking for the English site? <Link href="/en" prefetch={false} hrefLang="en">Go to the English homepage</Link>
            </p>
            <p className="n404-dopisek" lang="de">
              Auf Deutsch weiter? <Link href="/de" prefetch={false} hrefLang="de">Zur deutschen Startseite</Link>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
