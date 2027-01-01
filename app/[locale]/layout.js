import '../globals.css';
import '../wyglad.css';
import '../plynnosc.css';
import '../glowna.css';
import '../r7-gora.css';
import '../r7-srodek.css';
import '../r7-dol.css';
import '../r7-de.css';
import '../r7-uslugi.css';
import '../r7-tresc.css';
import '../r7-narzedzia.css';
import '../r9.css';
import '../r9-glowna.css';
import '../nowa-most.css';
import '../most-tresc.css';
import '../odstepy.css';
import '../r11/uslugi.css';
import '../r11/um.css';
import '../r11/sprzedaz.css';
import '../r11/ai.css';
import '../r11/narzedzia.css';
import '../r11/tresc.css';
import '../r12/uslugi.css';
import '../r12/tresci-uslug.css';
import '../r12/sprzedaz.css';
import '../r12/narzedzia.css';
import '../r12/ai.css';
import '../r12/tresc.css';
import '../r12/porownania.css';
import '../r14.css';
import '../wejscia.css';
import '@/components/nowa/zgody.css';
import '../skala.css';
import '../r16/uslugi.css';
import '../r16/branze.css';
import '../r16/narzedzia.css';
import '../r16/tresc.css';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import CookiesBanner from '@/components/CookiesBanner';
import AnalyticsEvents from '@/components/AnalyticsEvents';
import AttributionCapture from '@/components/AttributionCapture';
import WebVitals from '@/components/WebVitals';
import NewsletterPopupLoader from '@/components/NewsletterPopupLoader';
import SkryptyGoogle from '@/components/uklad/SkryptyGoogle';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Rewalidacja co godzine - tresc marketingowa zmienia sie deployami.
export const revalidate = 3600;

// Blok Open Graph byl statyczny i wspolny dla calego serwisu: og:url wskazywal
// strone glowna na 50 z 52 podstron, og:title i og:description dziedziczyly opis
// strony glownej po polsku (takze na /en), a og:locale zawsze mowil pl_PL.
// Teraz layout ustawia tylko to, co faktycznie jest wspolne - obraz, nazwe
// serwisu i locale zalezny od jezyka. og:title, og:description i og:url celowo
// nie sa tu ustawiane: bez nich scrapery biora tytul i opis z metadanych danej
// strony, czyli dokladnie te, ktore sa dla niej napisane.
// viewport-fit=cover: bez tego env(safe-area-inset-*) zwraca zero i paski przy dole ekranu wchodzą pod kreskę iPhone'a.
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export { metadaneUkladu as generateMetadata } from '@/lib/uklad';


import KursorWgTla from '@/components/KursorWgTla';
import PetleWidoczne from '@/components/PetleWidoczne';
import RuchStrony from '@/components/RuchStrony';
import Wejscia from '@/components/Wejscia';
import Typografia from '@/components/Typografia';

import { DM_Mono, Montserrat } from 'next/font/google';

// 30.12.2026: Montserrat jak w logo, na LinkedIn i w nowym układzie. Zmienna --font-geist zostaje, bo używa jej ok. 40 starych
// reguł; wskazuje teraz na Montserrat. DM Mono tylko w blokach kodu.
const geist = Montserrat({ subsets: ['latin', 'latin-ext'], variable: '--font-geist', display: 'swap' });
const dmMono = DM_Mono({ preload: false, weight: ['400', '500'], subsets: ['latin', 'latin-ext'], variable: '--font-dm-mono', display: 'swap' });

export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  // Statyczne generowanie + ISR: bez tego next-intl czyta naglowki
  // zadania i kazda strona renderuje sie na kazde wejscie
  // (cache-control: no-store, TTFB 0,5-2 s - audyt 24.08).
  setRequestLocale(locale);
  const messages = await getMessages();

  // Preload sceny 3D hero przeniesiony do app/[locale]/page.js: tylko strona
  // glowna ma hero, a stad 4,9 MB leciało z fetchPriority=high na KAZDEJ
  // podstronie - takze na landingach kampanii Ads (/cennik-pozycjonowania,
  // /audyt-seo, ...), gdzie nikt tego pliku nie uzywa (Lighthouse 22.09).

  return (
    <html lang={locale} className={`stary-uklad ${geist.variable} ${dmMono.variable}`}>
      <head>
        <SkryptyGoogle locale={locale} />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          <KursorWgTla />
          <PetleWidoczne />
          <RuchStrony />
          <Wejscia />
          <Typografia />
          {/* Baner zgody pierwszy w DOM (05.10.2026). Stal za <main> i <footer>,
              wiec z klawiatury "Odrzuc opcjonalne" wypadalo dopiero po 62-64 Tab
              na stronie glownej (48-54 na podstronach). Baner jest position:
              fixed, wiec kolejnosc w DOM nie zmienia wygladu, a fokusu nie
              przejmuje - po zmianie to 2.-3. Tab (symulacja w DOM, 390/1440 px).
              Plywajacy przycisk zgody wychodzi portalem na koniec body
              (CookiesBanner.jsx). "Ogranicz ruch" obsluguje CSS (app/plynnosc.css). */}
          <CookiesBanner />
          {children}
          <AnalyticsEvents />
          {/* 5.11.2026 (RUM, TS-01): Core Web Vitals tylko do GA4 547365077. */}
          <WebVitals />
          <AttributionCapture />
          {/* 12.11.2026: popup z lead magnetem (lib/popupOferty.js). Poza <main> i bez HTML z serwera
              (renderuje null do wyzwolenia), więc odcisk stron do lastmod się nie zmienia. */}
          <NewsletterPopupLoader />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}