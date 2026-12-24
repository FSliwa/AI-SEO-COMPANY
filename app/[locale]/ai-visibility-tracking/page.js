import { setRequestLocale } from 'next-intl/server';
import StronaTresci from '@/components/StronaTresci';
import { metadataTylkoEn, wymagajTylkoEn } from '@/lib/stronaTylkoEn';
import { AI_VISIBILITY_TRACKING } from '@/lib/tylkoEn/aiVisibilityTracking';

// Strona tylko po angielsku (lib/stronyTylkoEn.js); adres PL = 404. 24.12.2026, rozszerzenia airSlate.
const KLUCZ = '/ai-visibility-tracking';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return metadataTylkoEn(locale, KLUCZ, { ogType: 'website' });
}

export default async function Page({ params }) {
  const { locale } = await params;
  wymagajTylkoEn(locale, KLUCZ);
  setRequestLocale(locale);
  return <StronaTresci strona={AI_VISIBILITY_TRACKING} url="/en/ai-visibility-tracking" locale="en" />;
}
