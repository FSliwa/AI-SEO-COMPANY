export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (locale === 'de') return metadataDe('/pozycjonowanie-stron-internetowych', { languages: { pl: 'https://www.ai-seo-company.pl/pozycjonowanie-stron-internetowych', en: 'https://www.ai-seo-company.pl/en/seo-services' } });
  return {
  title: locale === 'en' ? 'SEO Optimization Services & Digital Marketing for Agencies' : 'Profesjonalne Pozycjonowanie Stron Internetowych | SEO B2B',
  description: locale === 'en' ? 'SEO optimization service, search engine and digital marketing for companies and agencies. Content strategy, growth. Your optimisation agency.' : 'Profesjonalne pozycjonowanie stron internetowych dla firm B2B. Skuteczne pozycjonowanie stron i pełna optymalizacja SEO - zdobywamy pozycje w Google.',
      alternates: {
    canonical: locale === 'en' ? 'https://www.ai-seo-company.pl/en/seo-services' : 'https://www.ai-seo-company.pl/pozycjonowanie-stron-internetowych',
    languages: {
      'pl': 'https://www.ai-seo-company.pl/pozycjonowanie-stron-internetowych',
      'x-default': 'https://www.ai-seo-company.pl/pozycjonowanie-stron-internetowych',
      'en': 'https://www.ai-seo-company.pl/en/seo-services',
      ...hreflangDe('/pozycjonowanie-stron-internetowych')
    }
  },
};
}

import { setRequestLocale } from 'next-intl/server';
import { metadataDe, hreflangDe } from '@/lib/stronyDe';
import { PYTANIA_USLUGI } from '@/lib/nowa/uslugaPytania';
import { powiazane } from '@/lib/nowa/uslugaPozycjonowanie2';
import ServiceSchema from '@/components/ServiceSchema';
import Naglowek from '@/components/nowa/Naglowek';
import UslugaHero from '@/components/nowa/UslugaHero';
import KafleWynikow from '@/components/nowa/KafleWynikow';
import Filary from '@/components/nowa/Filary';
import ProcesKrzywa from '@/components/nowa/ProcesKrzywa';
import Scenariusze from '@/components/nowa/Scenariusze';
import Strategie from '@/components/nowa/Strategie';
import TekstUslugi from '@/components/nowa/TekstUslugi';
import Cennik from '@/components/nowa/Cennik';
import Powiazane from '@/components/nowa/Powiazane';
import Pytania from '@/components/nowa/Pytania';
import Kontakt from '@/components/nowa/Kontakt';
import Stopka from '@/components/nowa/Stopka';
import PasekTel from '@/components/nowa/PasekTel';
import SeoFuerUnternehmen from '@/components/nowa/de/SeoFuerUnternehmen';

// FAQPage = pytania widoczne na stronie: PL 9, EN 8 (bez pytań tylkoPl).
function pytania(lang) {
  const pl = lang === 'pl';
  return PYTANIA_USLUGI.filter((f) => pl || !f.tylkoPl).map((f) => ({
    id: (pl ? f.id : (f.idEn ?? f.id)) || undefined,
    pytanie: pl ? f.question : (f.questionEn || f.question),
    odpowiedz: pl ? f.answer : (f.answerEn || f.answer),
  }));
}

export default async function PozycjonowanieStron({ params }) {
  const { locale: lang } = await params;
  setRequestLocale(lang);
  return (
    <>
      <ServiceSchema variant="pozycjonowanie" />
      <Naglowek />
      <main>
        {lang === 'de' ? <SeoFuerUnternehmen /> : (
          <>
            <UslugaHero lang={lang} />
            <KafleWynikow lang={lang} />
            <Filary lang={lang} />
            <ProcesKrzywa lang={lang} />
            <Scenariusze lang={lang} />
            <Strategie lang={lang} />
            <TekstUslugi lang={lang} />
            <Cennik lang={lang} naPodstronie />
            <Powiazane {...powiazane(lang)} />
            <Pytania
              lang={lang}
              pytania={pytania(lang)}
              tytul={lang === 'pl' ? 'Najczęstsze pytania o pozycjonowanie stron internetowych' : 'Frequently Asked Questions About Our SEO Services'}
            />
            <Kontakt lang={lang} />
          </>
        )}
      </main>
      <Stopka />
      <PasekTel />
    </>
  );
}
