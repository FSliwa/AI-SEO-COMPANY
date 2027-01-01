// Wspólne części głównych układów (stary app/[locale]/layout.js i nowy app/(nowa)/[locale]/layout.js):
// dane strukturalne firmy, metadane i identyfikatory Google. Jedno źródło, żeby oba układy mówiły to samo.
import { DEFAULT_ROBOTS } from '@/lib/blogPosts';
import { openGraphStrony } from '@/lib/obrazyOg';
import { GODZINY_JSONLD } from '@/lib/godziny';
import { BIURO, MAPA_GOOGLE_URL, PROFILE_FIRMY } from '@/lib/firma';
import { STRONY_DE } from '@/lib/stronyDe';


// Google tag konta Google Ads 230-348-6643. Identyfikator jest publiczny (widać go
// w HTML każdej strony z tagiem), więc może być w kodzie; zmienna środowiskowa
// pozwala go podmienić bez commitu, np. przy zmianie konta.
export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || 'AW-18426058950';

// Druga właściwość GA4 (552660385, G-85M09H5733) należy do konta Google, które jest
// właścicielem konta Google Ads 230-348-6643, więc łączy się z Ads bezpośrednio
// (pierwsza, G-WVVRW8FP30, leży na innym loginie i takiego linku nie dostanie).
// Pierwsza zostaje na stronie; gtag wysyła każde zdarzenie do obu konfiguracji.
export const GA4_ADS_ID = process.env.NEXT_PUBLIC_GA4_ADS_ID || 'G-85M09H5733';


// Wersja EN grafu: te same encje, angielskie pola tekstowe. Wczesniej /en
// serwowal polski opis Organization i polska nazwe WebSite.
// 14.10.2026: nazwa WebSite nie jest juz tlumaczona - to nazwa marki, a nie
// tekst. Jedna encja #website miala dwie nazwy (PL i EN), obie ze sloganem.
// Z tego samego powodu znika nadpisanie alternateName organizacji.
export function localizedJsonLd(locale) {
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

export async function metadaneUkladu({ params }) {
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
    // z plików brandbooka 1.0 (31.12.2026): w karcie sam przycisk, na ekranie telefonu awatar. SVG zostaje ikoną dla przeglądarek,
    // które go obsługują; ICO dla starszych klientów i czystych logów.
    // 31.12.2026: awatar z brandbooka (AI i słuchawka), ten sam znak co na LinkedIn i Facebooku. ?v podbijać przy zmianie
    // ikony: przeglądarki pamiętają faviconę po adresie i bez nowego adresu długo pokazują starą.
    icons: {
      icon: [
        { url: '/favicon.ico?v=3', sizes: '48x48' },
        { url: '/marka/favicon.svg?v=3', type: 'image/svg+xml', sizes: 'any' }
      ],
      shortcut: '/favicon.ico?v=3',
      apple: '/apple-touch-icon.png?v=3',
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
      'logo': 'https://www.ai-seo-company.pl/ai-seo-company-logotyp-v3.png',
      'image': 'https://www.ai-seo-company.pl/ai-seo-company-logotyp-v3-kwadrat.png',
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
      // 1.01.2027: otwarte 7 dni w tygodniu, 7:00-23:00 (tak samo ma byc w Profilu Firmy w Google),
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
      // 30.12.2026: + LinkedIn firmy i Facebook (te same adresy co w stopce).
      'sameAs': [
        PROFILE_FIRMY.sortlist,
        PROFILE_FIRMY.clutch,
        PROFILE_FIRMY.githubAutor,
        PROFILE_FIRMY.githubFirma,
        PROFILE_FIRMY.goodfirms,
        PROFILE_FIRMY.designrush,
        PROFILE_FIRMY.linkedinFirma,
        PROFILE_FIRMY.facebook,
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
