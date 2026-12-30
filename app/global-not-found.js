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

// Style w pliku, bo ta strona ładuje tylko globals.css i wyglad.css.
const CSS = `
body { font-family: var(--font-geist), sans-serif; font-weight: 500; }
.n404 { position: relative; z-index: 1; min-height: 100vh; }
.n404-pole { display: grid; grid-template-columns: minmax(0, 1fr); background: #111111; color: #FFFFFF; }
.n404-tekst { padding: 20px 24px 48px; }
.n404-logo { display: inline-flex; align-items: center; min-height: 44px; margin-bottom: clamp(40px, 9vw, 120px); }
.n404 h1 { max-width: 11ch; margin: 0; font-size: clamp(2.5rem, 1.35rem + 4.1vw, 5rem); font-weight: 700 !important; line-height: 1.02; letter-spacing: -0.05em !important; color: #FFFFFF; text-wrap: balance; }
.n404-podtytul { margin-top: 12px; font-size: 1.25rem; font-weight: 600; letter-spacing: -0.02em; color: #CAC6C3; }
.n404-lead { max-width: 42ch; margin-top: 24px; font-size: 1.125rem; line-height: 1.6; color: #CAC6C3; }
.n404-akcja { display: inline-flex; align-items: center; min-height: 60px; margin-top: 28px; padding: 8px 32px; border-radius: 999px; background: #FFFFFF; color: #111111; font-size: 1.125rem; font-weight: 700; letter-spacing: -0.02em; text-decoration: none; transition: scale 160ms var(--r-ease); }
.n404-akcja:active { scale: 0.97; }
.n404-rysunek { display: grid; align-content: center; justify-items: center; gap: 24px; padding: 40px 24px 48px; background: #E1532C; color: #111111; overflow: hidden; }
.n404-numer { font-size: clamp(9rem, 38vw, 22rem); font-weight: 700; line-height: 0.76; letter-spacing: -0.08em; }
.n404-lupa { width: 100%; max-width: 300px; height: auto; overflow: visible; }
.n404-szklo { transition: translate 280ms var(--r-ease); }
.n404-rysunek:hover .n404-szklo { translate: -48px 24px; }
.n404-dol { padding-top: 56px; padding-bottom: 72px; }
.n404-lista { margin: 0; padding: 0; list-style: none; border-bottom: 2px solid #111111; }
.n404-lista li { border-top: 2px solid #111111; }
.n404-wiersz { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 84px; color: #111111; font-size: clamp(1.5rem, 1rem + 1.6vw, 2.25rem); font-weight: 700; letter-spacing: -0.045em; text-decoration: none; }
.n404-wiersz span:first-child { transition: translate 240ms var(--r-ease); }
.n404-wiersz span:last-child { display: grid; flex: none; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: #FBE6DD; transition: rotate 240ms var(--r-ease), background-color 240ms var(--r-ease); }
.n404 a:focus-visible { outline: 3px solid #E1532C; outline-offset: 3px; }
.n404-pole a:focus-visible { outline-color: #FFFFFF; }
.n404-dopisek { margin-top: 16px; color: #5B5B5B; }
.n404-dopisek a { display: inline-flex; align-items: center; min-height: 44px; font-weight: 700; color: #111111; text-decoration: underline; text-underline-offset: 4px; }
@media (hover: hover) {
  .n404-wiersz:hover span:first-child { translate: 12px 0; }
  .n404-wiersz:hover span:last-child { rotate: -45deg; background: #E1532C; }
}
@media (min-width: 900px) {
  .n404-pole { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); min-height: min(100svh, 760px); }
  .n404-tekst { padding: 20px 48px 64px max(24px, calc((100vw - var(--container-width)) / 2 + 24px)); }
  .n404-numer { font-size: clamp(9rem, 23vw, 22rem); }
}
@media (prefers-reduced-motion: reduce) {
  .n404-wiersz span, .n404-szklo, .n404-akcja { transition: none; }
}
`;

export default function GlobalNotFound() {
  return (
    <html lang="pl" className={geist.variable}>
      <body>
        <style>{CSS}</style>
        <main className="n404">
          <div className="n404-pole">
            <div className="n404-tekst">
              <Link href="/" prefetch={false} className="n404-logo" aria-label="AI SEO COMPANY - strona główna">
                {/* eslint-disable-next-line @next/next/no-img-element -- statyczny SVG logotypu, bez optymalizacji */}
                <img src="/nowa/logo-z-napisem-na-ciemne.svg" alt="Logotyp AI SEO COMPANY" width={137} height={42} />
              </Link>
              <h1>Nie ma takiej strony (404)</h1>
              <p className="n404-podtytul" lang="en">Page not found</p>
              <p className="n404-lead">
                Adres mógł się zmienić albo zawiera literówkę. Wybierz jedną z najczęściej odwiedzanych stron:
              </p>
              <Link href="/" prefetch={false} className="n404-akcja">Strona główna</Link>
            </div>
            <div className="n404-rysunek" aria-hidden="true">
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
