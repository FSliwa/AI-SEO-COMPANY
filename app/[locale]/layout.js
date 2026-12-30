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
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { DEFAULT_ROBOTS } from '@/lib/blogPosts';
import { openGraphStrony } from '@/lib/obrazyOg';
import CookiesBanner from '@/components/CookiesBanner';
import AnalyticsEvents from '@/components/AnalyticsEvents';
import AttributionCapture from '@/components/AttributionCapture';
import WebVitals from '@/components/WebVitals';
import NewsletterPopupLoader from '@/components/NewsletterPopupLoader';
import { GODZINY_JSONLD } from '@/lib/godziny';
import { BIURO, MAPA_GOOGLE_URL, PROFILE_FIRMY } from '@/lib/firma';
import { STRONY_DE } from '@/lib/stronyDe';

// Google tag konta Google Ads 230-348-6643. Identyfikator jest publiczny (widać go
// w HTML każdej strony z tagiem), więc może być w kodzie; zmienna środowiskowa
// pozwala go podmienić bez commitu, np. przy zmianie konta.
const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || 'AW-18426058950';

// Druga właściwość GA4 (552660385, G-85M09H5733) należy do konta Google, które jest
// właścicielem konta Google Ads 230-348-6643, więc łączy się z Ads bezpośrednio
// (pierwsza, G-WVVRW8FP30, leży na innym loginie i takiego linku nie dostanie).
// Pierwsza zostaje na stronie; gtag wysyła każde zdarzenie do obu konfiguracji.
const GA4_ADS_ID = process.env.NEXT_PUBLIC_GA4_ADS_ID || 'G-85M09H5733';


// Wersja EN grafu: te same encje, angielskie pola tekstowe. Wczesniej /en
// serwowal polski opis Organization i polska nazwe WebSite.
// 14.10.2026: nazwa WebSite nie jest juz tlumaczona - to nazwa marki, a nie
// tekst. Jedna encja #website miala dwie nazwy (PL i EN), obie ze sloganem.
// Z tego samego powodu znika nadpisanie alternateName organizacji.
function localizedJsonLd(locale) {
  // Wersja niemiecka (18.11.2026): te same encje, niemieckie pola tekstowe, inLanguage de-DE.
  if (locale === 'de') {
    const de = JSON.parse(JSON.stringify(jsonLdDataPl));
    for (const node of de['@graph']) {
      if (node['@id'] === 'https://www.ai-seo-company.pl/#organization') {
        node.description = 'AI SEO COMPANY ist eine SEO Agentur aus Warschau mit Schwerpunkt Generative Engine Optimization (GEO) für kleine und mittlere Unternehmen: B2B SEO, SEO Audits, Optimierung für Antworten von ChatGPT, Perplexity, Gemini und Google AI Overviews sowie Websites auf Basis von Next.js. Transparente Preise ab 450 € netto pro Monat.';
        node.knowsAbout = ['Suchmaschinenoptimierung (SEO)', 'Generative Engine Optimization (GEO)', 'B2B SEO', 'SEO Audit', 'Webdesign'];
        if (node.areaServed && node.areaServed.name) node.areaServed.name = 'Polen (DACH-Raum auf Anfrage)';
      }
      if (node['@type'] === 'WebSite' && node.inLanguage) node.inLanguage = 'de-DE';
    }
    return de;
  }
  if (locale !== 'en') return jsonLdDataPl;
  const data = JSON.parse(JSON.stringify(jsonLdDataPl));
  for (const node of data['@graph']) {
    if (node['@id'] === 'https://www.ai-seo-company.pl/#organization') {
      // 5.11.2026 (PLAN-v2 6.24, E1; AV-05 po weryfikacji): zdanie encji EN, to samo co na
      // /en/about-us i w profilach EN. Pomiar AI tylko w SEO Premium - nie „każdy klient”.
      node.description = 'AI SEO COMPANY is a Warsaw-based SEO and AI search optimization (GEO) agency for small and medium businesses: website and Google Business Profile SEO, SEO audits, Next.js websites and, in SEO Premium, weekly visibility tracking in ChatGPT, Perplexity, Gemini and Google AI Overviews. Every client gets a 24/7 client portal, a monthly contract and transparent pricing from €450 net a month.';
      // Te same tematy co w wersji PL, po angielsku (zasada tej funkcji: angielskie pola tekstowe).
      node.knowsAbout = ['Search engine optimization', 'AI search optimization (GEO, Generative Engine Optimization)', 'Local SEO', 'SEO audit', 'Web design'];
      if (node.areaServed && node.areaServed.name) node.areaServed.name = 'Warsaw and Poland';
    }
    if (node['@type'] === 'WebSite') {
      if (node.inLanguage) node.inLanguage = 'en-US';
    }
  }
  return data;
}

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

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const isEn = locale === 'en';
  const isDe = locale === 'de';
  return {
    metadataBase: new URL('https://www.ai-seo-company.pl/'),
    title: isDe
      ? STRONY_DE['/'].tytul
      : isEn
      ? 'SEO Company, Marketing Agency | Search Engine Optimization'
      : 'Agencja SEO Warszawa | Pozycjonowanie Stron | AI SEO COMPANY',
    description: isDe
      ? STRONY_DE['/'].opis
      : isEn
      ? 'Modern SEO agency from Warsaw. We design websites that sell, run professional SEO audits and deliver measurable search engine optimization.'
      : 'Nowoczesna agencja SEO Warszawa. Projektujemy marki i strony internetowe, które sprzedają. Kompleksowe pozycjonowanie stron, audyt SEO i web design.',
    // 5.11.2026 (PLAN-v2 rozdz. 7, FAV; BL-10 po weryfikacji): iOS nie używa ikony SVG, a
    // /favicon.ico i /apple-touch-icon.png zwracały 404. Oba pliki w public/ są wygenerowane
    // z public/ai-seo-company-logotyp-v2.png (białe tło). SVG zostaje ikoną dla przeglądarek,
    // które go obsługują; ICO dla starszych klientów i czystych logów.
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/ai-seo-company-logotyp.svg?v=2', type: 'image/svg+xml', sizes: 'any' }
      ],
      shortcut: '/favicon.ico',
      apple: '/apple-touch-icon.png',
    },
    openGraph: openGraphStrony('strona', locale),
    // Bez images: Next bierze wtedy obraz z openGraph danej strony, wiec X pokazuje to samo co LinkedIn.
    twitter: {
      card: 'summary_large_image',
    },
    // 14.10.2026: bez tej reguly Google moze pokazac podglad obrazu tylko
    // w rozmiarze domyslnym; 'large' to samo zezwolenie na duzy podglad,
    // obrazu nie tworzy. Duza karta Discover wymaga obrazu >= 1200 px, ktory
    // nie jest logo. Taki obraz maja dzis tylko dane strukturalne czesci
    // artykulow (BlogPosting.image): w tresci artykulow nie ma <img>, a
    // og:image to ogolna grafika z logo (1024 px). Duza karta jest wiec
    // mozliwa, ale niepewna. Nie zmienia indeksowania ani snippetow
    // tekstowych. Artykuly nadpisuja robots przez articleRobots, ktory zwraca
    // te sama stala (lib/blogPosts.js).
    robots: DEFAULT_ROBOTS,
  };
}

const jsonLdDataPl = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['LocalBusiness', 'ProfessionalService'],
      '@id': 'https://www.ai-seo-company.pl/#organization',
      'name': 'AI SEO COMPANY',
      // The brand and the registered firm differ; both belong in the graph so the
      // entity resolves against public registers as well as the brand name.
      'legalName': 'AI SIGNALS COMPANY Prosta Spółka Akcyjna',
      // 14.10.2026: usuniety alternateName 'Agencja SEO Warszawa AI SEO COMPANY'
      // (fraza, a nie nazwa firmy). Google: Organization ma miec ten sam name
      // i alternateName co nazwa witryny (WebSite nizej nie ma alternateName).
      'identifier': [
        { '@type': 'PropertyValue', 'propertyID': 'KRS', 'value': '0001239983' },
        { '@type': 'PropertyValue', 'propertyID': 'REGON', 'value': '544761611' }
      ],
      // 5.11.2026 (PLAN-v2 6.24, E1; AV-05 po weryfikacji): jedno zdanie encji (59 słów) w JSON-LD,
      // public/llms.txt, pierwszym akapicie /o-nas i w profilach Clutch, Sortlist, LinkedIn - modele
      // AI składają encję z powtarzalnego opisu, a dotąd każde miejsce mówiło co innego. Zmiana
      // dotyczy tylko <script> (strażnik fraz go pomija); title i description strony głównej bez zmian.
      'description': 'AI SEO COMPANY to agencja SEO i pozycjonowania w AI (GEO) z Warszawy dla małych i średnich firm: pozycjonowanie stron i wizytówek Google, audyty SEO, strony w Next.js oraz, w SEO Premium, cotygodniowy pomiar widoczności w ChatGPT, Perplexity, Gemini i przeglądach AI Google. Każdy klient ma panel klienta 24/7, umowę miesięczną i jawny cennik od 1 900 zł netto miesięcznie.',
      'url': 'https://www.ai-seo-company.pl/',
      'logo': 'https://www.ai-seo-company.pl/ai-seo-company-logotyp-v2.svg',
      'image': 'https://www.ai-seo-company.pl/ai-seo-company-logotyp-v2.png',
      'email': 'kontakt@ai-seo-company.pl',
      'telephone': '+48518815055',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': BIURO.ulica,
        'addressLocality': 'Warszawa',
        'postalCode': BIURO.kod,
        'addressCountry': 'PL'
      },
      // 18.11.2026: adres i punkt to BIURO (Grzybowska 5A, adres Profilu Firmy w Google), z lib/firma.js;
      // siedziba z KRS (12/14 lok. B-3) jest tylko w danych spolki. Punkt z rejestru GUGiK (usluga UUG).
      // 7 miejsc po przecinku: Google wymaga co najmniej 5. Przy zmianie biura zmienic lib/firma.js.
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': BIURO.lat,
        'longitude': BIURO.lon
      },
      'hasMap': MAPA_GOOGLE_URL,
      // 14.10.2026: bylo 'vatID': 'PL5253090237', ale VIES zwraca dla tego
      // numeru isValid: false, a spolki nie ma w wykazie VAT MF. NIP z KRS
      // (ten sam co w stopce) to taxID. vatID przywrocic dopiero, gdy VIES
      // potwierdzi rejestracje VAT-UE.
      'taxID': '5253090237',
      // 18.11.2026: godziny z Profilu Firmy w Google (pon-sob 7:00-23:00, niedziela zamkniete),
      // te same co widoczny tekst w stopce i w Kontakcie (lib/godziny.js: jedno zrodlo).
      // Poprzedni wariant pn-pt 9-18 nie byl nigdzie widoczny i zostal usuniety.
      'openingHoursSpecification': GODZINY_JSONLD,
      'areaServed': {
        '@type': 'AdministrativeArea',
        'name': 'Warszawa i Polska'
      },
      'priceRange': '$$$',
      // 5.11.2026 (PLAN-v2 6.24, E1; AV-04 po weryfikacji): założyciel jako odwołanie do węzła
      // Person z /o-nas (AUTHOR_ID w components/about/AboutAuthor.jsx - tamten plik jest
      // 'use client', więc stałej nie importujemy do layoutu serwerowego, tylko powtarzamy adres).
      'founder': { '@id': 'https://www.ai-seo-company.pl/o-nas#filip-sliwa' },
      // Rozwinięcie skrótu GEO (AV-19): bez niego modele czytają „GEO” jako geotargetowanie.
      'knowsAbout': [
        'Pozycjonowanie stron',
        'Pozycjonowanie w AI (GEO, Generative Engine Optimization)',
        'SEO lokalne',
        'Audyt SEO',
        'Projektowanie stron internetowych'
      ],
      // 4.11.2026: profile firmy poza stroną (modele AI i Google łączą je w jedną encję).
      // 5.11.2026 (AV-04): + Clutch (profil cytowany przez Perplexity). Nazwę wyświetlaną
      // „AI SEO COMPANY” (nazwa prawna w danych firmy) na obu profilach ustawia Filip (E1).
      // Adres LinkedIn firmy czytany z PROFILE_FIRMY.linkedinFirma (lib/firma.js) - aktywny od razu po wpisaniu adresu 200 OK.
      'sameAs': [
        PROFILE_FIRMY.sortlist,
        PROFILE_FIRMY.clutch,
        PROFILE_FIRMY.githubAutor,
        PROFILE_FIRMY.githubFirma,
        PROFILE_FIRMY.goodfirms,
        PROFILE_FIRMY.designrush,
        PROFILE_FIRMY.linkedinFirma,
      ].filter(Boolean)
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.ai-seo-company.pl/#website',
      'url': 'https://www.ai-seo-company.pl/',
      // 14.10.2026: bylo 'AI SEO COMPANY | Agencja SEO Warszawa'. Google
      // (Search Central, nazwy witryn) chce krotkiej nazwy marki bez sloganu,
      // spojnej z og:site_name i Organization.name na wszystkich jezykach.
      'name': 'AI SEO COMPANY',
      'publisher': {
        '@id': 'https://www.ai-seo-company.pl/#organization'
      },
      'inLanguage': 'pl-PL'
    }
  ]
};

import KursorWgTla from '@/components/KursorWgTla';
import PetleWidoczne from '@/components/PetleWidoczne';
import RuchStrony from '@/components/RuchStrony';
import Typografia from '@/components/Typografia';
import Script from 'next/script';

import { Geist, DM_Mono } from 'next/font/google';

// 23.11.2026: Geist (tekst i naglowki) + DM Mono (Colophon Foundry - pigulki, etykiety sekcji, indeksy i bloki kodu).
// Podzbior latin-ext zapewnia pelna obsluge polskich i niemieckich znakow diakrytycznych.
// Stare zmienne --font-inter i --font-space wskazuja na Geist w app/wyglad.css.
const geist = Geist({ subsets: ['latin', 'latin-ext'], variable: '--font-geist', display: 'swap' });
const dmMono = DM_Mono({ weight: ['400', '500'], subsets: ['latin', 'latin-ext'], variable: '--font-dm-mono', display: 'swap' });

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
    <html lang={locale} className={`${geist.variable} ${dmMono.variable}`}>
      <head>
        <link rel="icon" href="/ai-seo-company-logotyp.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localizedJsonLd(locale)) }}
        />
        {/* Consent Mode v2 defaults. This must execute before the gtag library
            loads, otherwise Analytics writes _ga cookies on first paint -
            before the banner has been answered, which art. 173 of the Polish
            electronic communications law does not allow. The banner calls
            gtag('consent','update',…) once the user decides. */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            /* RODO obowiązuje terytorialnie, więc blankietowe „denied" kosztowało
               pomiar konwersji wszędzie tam, gdzie nie jest wymagane. EOG + UK +
               Szwajcaria zachowują restrykcyjny domyślny stan i czekają na baner;
               pozostałe regiony startują z granted. */
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: 'denied',
              functionality_storage: 'granted',
              security_storage: 'granted',
              wait_for_update: 500,
              region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LI','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','IS','GB','CH']
            });
            gtag('consent', 'default', {
              ad_storage: 'granted',
              ad_user_data: 'granted',
              ad_personalization: 'granted',
              analytics_storage: 'granted',
              functionality_storage: 'granted',
              security_storage: 'granted'
            });
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-WVVRW8FP30"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            /* Tylko domena produkcyjna. Podglądy *.vercel.app wysyłały dane do
               produkcyjnego Ads i GA4 (Tag diagnostics, 24.09.2026), a localhost
               mógłby dopisać konwersję testową do konta. Bez config zdarzenia
               nie mają celu; konwersję Ads osobno blokuje flaga w Contact.jsx. */
            window.__aiscTracking = /^(www\\.)?ai-seo-company\\.pl$/.test(location.hostname);
            try {
              var _q = new URLSearchParams(location.search);
              if (_q.get('internal') === '1') localStorage.setItem('aisc_internal', '1');
              else if (_q.get('internal') === '0') localStorage.removeItem('aisc_internal');
            } catch (e) {}
            var __aiscInternal = false;
            try { __aiscInternal = localStorage.getItem('aisc_internal') === '1'; } catch (e) {}
            window.__aiscInternal = __aiscInternal;
            if (window.__aiscTracking) {
              var __gaCfg = __aiscInternal ? { traffic_type: 'internal' } : {};
              var __adsCfg = { allow_enhanced_conversions: true };
              /* Osobisty link z follow-upu prospektingu (/r/<kod> -> audyt z ?url=<domena firmy>&r=<kod>):
                 do Google nie idzie ani kod, ani domena firmy. Znacznik ustawia lib/narzedzia/linkOsobisty.js. */
              try {
                var __loc = new URL(location.href);
                if (window.__aiscLinkOsobisty || __loc.searchParams.has('r')) {
                  __loc.searchParams.delete('r');
                  __loc.searchParams.delete('url');
                  __gaCfg.page_location = __adsCfg.page_location = __loc.toString();
                }
              } catch (e) {}
              /* Pierwsze page_view wysyłamy sami, z typem strony (gtag('set') nie przekazuje własnych
                 parametrów do automatycznego page_view; sprawdzone na żądaniach /g/collect 23.12.2026). */
              __gaCfg.send_page_view = false;
              gtag('config', 'G-WVVRW8FP30', __gaCfg);
              gtag('config', '${GA4_ADS_ID}', __gaCfg);
              var __pv = { send_to: ['G-WVVRW8FP30', '${GA4_ADS_ID}'] };
              if (window.__aiscPageType) __pv.page_type = window.__aiscPageType;
              if (__aiscInternal) __pv.traffic_type = 'internal';
              gtag('event', 'page_view', __pv);
              if (!__aiscInternal) {
                gtag('config', '${GOOGLE_ADS_ID}', __adsCfg);
              }
            }
          `}
        </Script>
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          <KursorWgTla />
          <PetleWidoczne />
          <RuchStrony />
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
