import { setRequestLocale } from 'next-intl/server';
import StronaTresci from '@/components/StronaTresci';
import { metadataTylkoEn, wymagajTylkoEn } from '@/lib/stronaTylkoEn';
import { B2B_SEO_AGENCY } from '@/lib/tylkoEn/b2bSeoAgency';

// Strona tylko po angielsku (lib/stronyTylkoEn.js); adres PL = 404. 24.12.2026, rozszerzenia airSlate.
const KLUCZ = '/b2b-seo-agency';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return metadataTylkoEn(locale, KLUCZ, { ogType: 'website' });
}

export default async function Page({ params }) {
  const { locale } = await params;
  wymagajTylkoEn(locale, KLUCZ);
  setRequestLocale(locale);
  return <StronaTresci strona={B2B_SEO_AGENCY} url="/en/b2b-seo-agency" locale="en" />;
}
