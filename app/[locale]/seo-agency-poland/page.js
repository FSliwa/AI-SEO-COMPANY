import { setRequestLocale } from 'next-intl/server';
import StronaTresci from '@/components/StronaTresci';
import { metadataTylkoEn, wymagajTylkoEn } from '@/lib/stronaTylkoEn';
import { SEO_AGENCY_POLAND } from '@/lib/tylkoEn/seoAgencyPoland';

// Strona tylko po angielsku (lib/stronyTylkoEn.js); adres PL = 404. 24.12.2026, rozszerzenia airSlate.
const KLUCZ = '/seo-agency-poland';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return metadataTylkoEn(locale, KLUCZ, { ogType: 'website' });
}

export default async function Page({ params }) {
  const { locale } = await params;
  wymagajTylkoEn(locale, KLUCZ);
  setRequestLocale(locale);
  return <StronaTresci strona={SEO_AGENCY_POLAND} url="/en/seo-agency-poland" locale="en" />;
}
