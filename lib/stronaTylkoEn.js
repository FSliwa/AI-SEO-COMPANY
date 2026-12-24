// Metadane i bramka stron tylko po angielsku (lib/stronyTylkoEn.js), 24.12.2026.
// TYLKO serwer (page.js): importuje notFound z next/navigation.
// Strona bez wersji PL: canonical = sam adres EN, hreflang en + x-default na ten sam adres.
import { notFound } from 'next/navigation';
import { DEFAULT_ROBOTS } from './blogPosts';
import { opublikowanaTylkoEn, wpisTylkoEn } from './stronyTylkoEn';

const BASE = 'https://www.ai-seo-company.pl';
const OBRAZ_DOMYSLNY = { url: `${BASE}/og-image.jpg`, width: 1024, height: 1024, alt: 'AI SEO COMPANY | SEO agency in Warsaw' };

export function metadataTylkoEn(locale, klucz, { obraz, ogType = 'article' } = {}) {
  const w = wpisTylkoEn(klucz);
  if (!w || !w.opublikowana || locale !== 'en') return {};
  const url = `${BASE}/en${w.en}`;
  return {
    title: w.tytul,
    description: w.opis,
    alternates: { canonical: url, languages: { en: url, 'x-default': url } },
    robots: DEFAULT_ROBOTS,
    openGraph: {
      title: w.tytul,
      description: w.opis,
      url,
      type: ogType,
      locale: 'en_US',
      siteName: 'AI SEO COMPANY',
      images: [obraz ?? OBRAZ_DOMYSLNY],
    },
  };
}

/** 404 dla każdego innego języka i dla strony przed publikacją. */
export function wymagajTylkoEn(locale, klucz) {
  if (locale !== 'en' || !opublikowanaTylkoEn(klucz)) notFound();
}
