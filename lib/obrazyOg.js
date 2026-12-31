// Obrazy podglądu linku (og:image), 24.12.2026: LinkedIn, Facebook, Messenger, WhatsApp, X.
// Poziome 1200 x 630 zamiast jednego kwadratu 1024 x 1024 (public/og-image.jpg zostaje tylko dla starych linków).
// Pliki generuje scripts/obrazy-og.mjs. Czysty ESM bez React.
export const WERSJA = 2; // 31.12.2026: logo z brandbooka zamiast napisu
const BASE = 'https://www.ai-seo-company.pl';

const ALT = {
  strona: { pl: 'AI SEO COMPANY | Agencja SEO Warszawa', en: 'AI SEO COMPANY | SEO Agency Warsaw', de: 'AI SEO COMPANY | SEO Agentur Warschau' },
  panel: { pl: 'Panel klienta AI SEO COMPANY', en: 'AI SEO COMPANY client portal', de: 'Kundenportal von AI SEO COMPANY' },
  audyt: { pl: 'Darmowy audyt SEO strony', en: 'Free SEO audit', de: 'Kostenloses SEO-Audit' },
};

/** rodzaj: 'strona' (domyślny dla całego serwisu), 'panel' albo 'audyt' (tylko darmowe narzędzie). */
export function obrazOg(rodzaj = 'strona', locale = 'pl') {
  const jezyk = locale === 'en' || locale === 'de' ? locale : 'pl';
  return { url: `${BASE}/og/${rodzaj}-${jezyk}-v${WERSJA}.png`, width: 1200, height: 630, type: 'image/png', alt: ALT[rodzaj][jezyk] };
}

/** Blok openGraph bez title, description i url: scrapery biorą je z metadanych danej strony. */
export function openGraphStrony(rodzaj, locale) {
  return {
    siteName: 'AI SEO COMPANY',
    locale: locale === 'de' ? 'de_DE' : locale === 'en' ? 'en_US' : 'pl_PL',
    type: 'website',
    images: [obrazOg(rodzaj, locale)],
  };
}
