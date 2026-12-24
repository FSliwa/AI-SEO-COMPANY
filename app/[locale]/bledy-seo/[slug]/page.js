import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import StronaTresci from '@/components/StronaTresci';
import { metadataStronyPl, parametryPl, wymagajStronyPl } from '@/lib/stronaPl';
import { BLEDY_SEO, bladBySlug } from '@/lib/bledySeo';

// Strony pojedynczych błędów SEO (24.12.2026, rozszerzenia airSlate): jeden błąd z audytu = jedna strona
// z odsetkiem domen z naszej próby, instrukcją naprawy i linkiem do darmowego audytu. Tylko PL.
// Rodzicem w okruszkach jest raport /raport-bledow-seo-w-polsce (nie ma osobnego huba /bledy-seo).
export const dynamicParams = false;

export function generateStaticParams() {
  return parametryPl('/bledy-seo/', BLEDY_SEO.map((b) => b.slug));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const b = bladBySlug(slug);
  if (!b) return {};
  return metadataStronyPl({ locale, sciezka: `/bledy-seo/${slug}`, title: b.title, description: b.description });
}

export default async function BladPage({ params }) {
  const { locale, slug } = await params;
  wymagajStronyPl(locale, `/bledy-seo/${slug}`);
  const b = bladBySlug(slug);
  if (!b) notFound();
  setRequestLocale(locale);
  return <StronaTresci strona={b} url={`/bledy-seo/${slug}`} />;
}
