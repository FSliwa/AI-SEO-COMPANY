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
import Link from 'next/link';
import { Geist, DM_Mono } from 'next/font/google';

// Ta sama konfiguracja Geist + DM_Mono + latin-ext co w app/[locale]/layout.js (pelna obsluga polskich znakow i deduplikacja .woff2).
const geist = Geist({ subsets: ['latin', 'latin-ext'], variable: '--font-geist', display: 'swap' });
const dmMono = DM_Mono({ weight: ['400', '500'], subsets: ['latin', 'latin-ext'], variable: '--font-dm-mono', display: 'swap' });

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

// Style w pliku, bo ta strona ładuje tylko globals.css i wyglad.css.
const CSS = `
.n404 { position: relative; z-index: 1; min-height: 100vh; }
.n404 .n404-gora { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; padding-top: 24px; padding-bottom: 56px; }
.n404-logo { display: inline-block; margin-bottom: 40px; }
.n404 h1 { max-width: 14ch; margin: 0; font-size: var(--w-h1, clamp(2.25rem, 1.2rem + 4vw, 4.5rem)); font-weight: 500; line-height: 1.04; letter-spacing: -0.045em; color: var(--w-tusz); text-wrap: balance; }
.n404-podtytul { margin-top: 8px; font-size: 1.125rem; color: var(--w-tusz-2); }
.n404-lead { max-width: 52ch; margin-top: 24px; font-size: 1.125rem; color: var(--w-tusz); }
.n404-akcja.btn { min-height: 52px; margin-top: 24px; }
.n404-pole { display: grid; align-content: center; justify-items: center; gap: 8px; padding: 32px; border-radius: 32px; background: #E1532C; color: #111111; }
.n404-numer { font-size: clamp(7rem, 4rem + 14vw, 15rem); font-weight: 500; line-height: 0.85; letter-spacing: -0.07em; }
.n404-lupa { width: 100%; max-width: 280px; height: auto; overflow: visible; }
.n404-szklo { transition: translate 280ms var(--r-ease); }
.n404-pole:hover .n404-szklo { translate: -48px 24px; }
.n404-dol { padding-bottom: 64px; }
.n404-lista { margin: 0; padding: 0; list-style: none; border-bottom: 1px solid var(--w-tusz); }
.n404-lista li { border-top: 1px solid var(--w-tusz); }
.n404-wiersz { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 80px; color: var(--w-tusz); font-size: clamp(1.5rem, 1rem + 1.6vw, 2.25rem); font-weight: 500; letter-spacing: -0.04em; text-decoration: none; }
.n404-wiersz span:first-child { transition: translate 240ms var(--r-ease); }
.n404-wiersz span:last-child { display: grid; flex: none; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: #FBE6DD; font-size: 1.25rem; transition: rotate 240ms var(--r-ease), background-color 240ms var(--r-ease); }
.n404-wiersz:hover span:first-child { translate: 12px 0; }
.n404-wiersz:hover span:last-child { rotate: -45deg; background: #E1532C; }
.n404 a:focus-visible { outline: 3px solid var(--w-pomarancz-tekst); outline-offset: 2px; }
.n404-dopisek { margin-top: 16px; color: var(--w-tusz-2); }
.n404-dopisek a { display: inline-flex; align-items: center; min-height: 44px; font-weight: 500; color: var(--w-pomarancz-tekst); text-decoration: underline; }
@media (min-width: 900px) {
  .n404 .n404-gora { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 56px; align-items: stretch; }
  .n404-pole { min-height: 460px; }
}
@media (max-width: 640px) {
  .n404-akcja.btn { display: flex; width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .n404-wiersz span, .n404-szklo { transition: none; }
}
`;

export default function GlobalNotFound() {
  return (
    <html lang="pl" className={`${geist.variable} ${dmMono.variable}`}>
      <body>
        <style>{CSS}</style>
        <main className="n404">
          <div className="container n404-gora">
            <div>
              <Link href="/" prefetch={false} className="n404-logo" aria-label="AI SEO COMPANY - strona główna">
                {/* eslint-disable-next-line @next/next/no-img-element -- statyczny SVG logotypu, bez optymalizacji */}
                <img src="/ai-seo-company-logotyp.svg" alt="Logotyp AI SEO COMPANY" width={160} height={59} />
              </Link>
              <h1>Nie ma takiej strony (404)</h1>
              <p className="n404-podtytul" lang="en">Page not found</p>
              <p className="n404-lead">
                Adres mógł się zmienić albo zawiera literówkę. Wybierz jedną z najczęściej odwiedzanych stron:
              </p>
              <Link href="/" prefetch={false} className="btn btn-primary n404-akcja">Strona główna</Link>
            </div>
            <div className="n404-pole" aria-hidden="true">
              <span className="n404-numer">404</span>
              <svg className="n404-lupa" viewBox="0 0 320 240" focusable="false">
                <rect x="24" y="34" width="176" height="30" rx="15" fill="#FFFFFF" />
                <rect x="24" y="84" width="140" height="30" rx="15" fill="#F06A45" />
                <rect x="24" y="134" width="156" height="30" rx="15" fill="#F06A45" />
                <rect x="24" y="184" width="118" height="30" rx="15" fill="#F06A45" />
                <g className="n404-szklo">
                  <path d="m262 118 38 44" stroke="#111111" strokeWidth="22" strokeLinecap="round" />
                  <circle cx="226" cy="76" r="48" fill="#FBE6DD" fillOpacity="0.85" stroke="#111111" strokeWidth="16" />
                </g>
              </svg>
            </div>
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
