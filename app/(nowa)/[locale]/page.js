import { setRequestLocale } from 'next-intl/server';
import { metadataDe, hreflangDe } from '@/lib/stronyDe';
import Naglowek from '@/components/nowa/Naglowek';
import Hero from '@/components/nowa/Hero';
import Uslugi from '@/components/nowa/Uslugi';
import Dlaczego from '@/components/nowa/Dlaczego';
import Portfolio from '@/components/nowa/Portfolio';
import Audyt from '@/components/nowa/Audyt';
import Cennik from '@/components/nowa/Cennik';
import Panel from '@/components/nowa/Panel';
import Narzedzia from '@/components/nowa/Narzedzia';
import BlogGlowna from '@/components/nowa/BlogGlowna';
import PytaniaGlowna from '@/components/nowa/PytaniaGlowna';
import Kafle from '@/components/nowa/Kafle';
import Kontakt from '@/components/nowa/Kontakt';
import Stopka from '@/components/nowa/Stopka';
import PasekTel from '@/components/nowa/PasekTel';
import Leistungen from '@/components/nowa/de/Leistungen';
import Arbeitsweise from '@/components/nowa/de/Arbeitsweise';
import Referenzen from '@/components/nowa/de/Referenzen';
import Vorgehen from '@/components/nowa/de/Vorgehen';
import { HOME_SCHRITTE } from '@/lib/de/home';

// Tytuł i opis bez zmian (frazy właściciela, uwagi o długości w historii pliku app/[locale]/page.js z 23.10.2026).
export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (locale === 'de') return metadataDe('/', { languages: { pl: 'https://www.ai-seo-company.pl/', en: 'https://www.ai-seo-company.pl/en' } });
  return {
    title: locale === 'en' ? 'SEO Company, Marketing Agency | Search Engine Optimization' : 'Agencja SEO i Marketingowa Warszawa | Pozycjonowanie Stron',
    description: locale === 'en' ? 'SEO agency and marketing agency for companies in Warsaw. One of the search engine optimization agencies for B2B, with a client portal.' : 'Twój projekt i strony to nasz priorytet. Agencja SEO Warszawa i agencja marketingowa. Pozycjonowanie stron z AI, które generuje realny wzrost firmy.',
    alternates: {
      canonical: locale === 'en' ? 'https://www.ai-seo-company.pl/en' : 'https://www.ai-seo-company.pl/',
      languages: { pl: 'https://www.ai-seo-company.pl/', 'x-default': 'https://www.ai-seo-company.pl/', en: 'https://www.ai-seo-company.pl/en', ...hreflangDe('/') },
    },
  };
}

export default async function StronaGlowna({ params }) {
  const { locale: lang } = await params;
  setRequestLocale(lang);
  const de = lang === 'de';
  return (
    <>
      <Naglowek />
      <main>
        <Hero lang={lang} />
        <Panel lang={lang} />
        {de ? <Referenzen /> : <Portfolio lang={lang} />}
        <Dlaczego lang={lang} />
        {de ? <><Leistungen /><Arbeitsweise /></> : <Uslugi lang={lang} />}
        <Cennik lang={lang} />
        <Audyt lang={lang} />
        <Kafle lang={lang} />
        <Narzedzia lang={lang} />
        {de
          ? <Vorgehen pole="biale" nad="Ablauf" tytul="Unser Vorgehen" wstep="Von der Analyse bis zur Messung in Google und in KI-Antworten." kroki={HOME_SCHRITTE} />
          : <BlogGlowna lang={lang} />}
        <PytaniaGlowna lang={lang} />
        <Kontakt lang={lang} isMainContent dane={false} />
      </main>
      <Stopka />
      <PasekTel />
    </>
  );
}
