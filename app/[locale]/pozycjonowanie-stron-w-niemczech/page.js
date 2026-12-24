import { setRequestLocale } from 'next-intl/server';
import StronaTresci from '@/components/StronaTresci';
import { metadataStronyPl, wymagajStronyPl } from '@/lib/stronaPl';
import { wpisPublikacji } from '@/lib/publikacja';
import { NIEMCY } from '@/lib/pozycjonowanieNiemcy';

// Strona tylko po polsku (lib/plOnly.js); adres EN = 404. 24.12.2026, rozszerzenia airSlate.
const SCIEZKA = '/pozycjonowanie-stron-w-niemczech';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const w = wpisPublikacji(SCIEZKA);
  return metadataStronyPl({ locale, sciezka: SCIEZKA, title: w.tytul, description: w.opis, ogType: 'website' });
}

export default async function Page({ params }) {
  const { locale } = await params;
  wymagajStronyPl(locale, SCIEZKA);
  setRequestLocale(locale);
  return <StronaTresci strona={NIEMCY} url={SCIEZKA} />;
}
