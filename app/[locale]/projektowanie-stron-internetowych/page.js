import { hreflangDe, metadataDe } from '@/lib/stronyDe';
import WebdesignAgenturDe from '@/components/de/WebdesignAgenturDe';

const SCIEZKA = '/projektowanie-stron-internetowych';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const deAlt = hreflangDe(SCIEZKA);
  // Wersja niemiecka (23.12.2026): title i opis z rejestru lib/stronyDe.js
  if (locale === 'de') {
    return metadataDe(SCIEZKA, { languages: { pl: 'https://www.ai-seo-company.pl/projektowanie-stron-internetowych', en: 'https://www.ai-seo-company.pl/en/web-design' } });
  }
  return {
  title: locale === 'en' ? 'Web Design Agency | Web Design and Development for B2B' : 'Projektowanie Stron Internetowych | Web Design dla Firm',
  description: locale === 'en' ? 'We create intuitive and visually stunning Headless websites based on Next.js. Laser-focused on maximizing ROI and UX.' : 'Projektowanie stron internetowych dla firm i tworzenie stron internetowych w Next.js (Headless): szybkie strony nastawione na konwersję i leady.',
      alternates: {
    canonical: locale === 'en' ? 'https://www.ai-seo-company.pl/en/web-design' : 'https://www.ai-seo-company.pl/projektowanie-stron-internetowych',
    languages: {
      'pl': 'https://www.ai-seo-company.pl/projektowanie-stron-internetowych',
      'x-default': 'https://www.ai-seo-company.pl/projektowanie-stron-internetowych',
      'en': 'https://www.ai-seo-company.pl/en/web-design',
      ...deAlt
    }
  },
};
}

import Header from '@/components/Header';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import ProjektowanieClient from '@/components/ProjektowanieClient';
import ServiceSchema from '@/components/ServiceSchema';

const faqWebDesign = [
  {
    question: 'Ile kosztuje projektowanie strony internetowej?',
    questionEn: 'How much does a website cost?',
    answer: 'Strona firmowa w Next.js kosztuje od 5 900 zł netto. Cena zależy od liczby podstron, integracji (CRM, płatności) i treści do przygotowania. Stronę możesz też dostać w Booster Pack: nowa strona i pozycjonowanie w abonamencie od 2 500 zł netto miesięcznie przy umowie na minimum 3 miesiące. Wycenę dostajesz w 24 h w dni robocze.',
    answerEn: 'A Next.js company website starts at €1,400 net. The price depends on the number of pages, integrations (CRM, payments) and the content to prepare. You can also get the website in the Booster Pack: a new website and SEO for a monthly fee from €590 net with a minimum 3-month contract. You get a quote within 24 h on business days.'
  },
  {
    question: 'Dlaczego strony w Next.js ładują się szybciej niż WordPress?',
    questionEn: 'Why do Next.js websites load faster than WordPress?',
    answer: 'Next.js wykorzystuje mechanizmy statycznego generowania (SSG) oraz renderowania po stronie serwera (SSR). Domyślnie serwuje wstępnie wygenerowane strony, a WordPress bez pamięci podręcznej składa stronę z zapytań do bazy danych przy każdym żądaniu.',
    answerEn: 'Next.js uses Static Site Generation (SSG) and Server-Side Rendering (SSR). By default it serves pre-generated pages, while WordPress without a page cache builds the page from database queries on every request.'
  },
  {
    question: 'Czy po zmianie strony nie spadną mi pozycje w Google?',
    questionEn: 'Will my Google rankings drop after changing the website?',
    answer: 'Przeprowadzamy bezpieczne migracje z zachowaniem struktury adresów URL lub tworzymy mapę przekierowań 301. Gwarantuje to zachowanie dotychczasowej widoczności, a nowa, szybsza architektura często wręcz podbija aktualne pozycje.',
    answerEn: 'We conduct safe migrations maintaining URL structures or creating a 301 redirect map. This guarantees maintaining current visibility, and the new, faster architecture often boosts current positions.'
  },
  {
    question: 'Czy zajmujecie się także identyfikacją wizualną (logo)?',
    questionEn: 'Do you also design visual identities (logos)?',
    answer: 'Tak. Nasze projekty zaczynamy często od całkowitego re-brandingu marki, włączając w to projektowanie księgi znaku, typografii i systemu kolorystycznego, by strona idealnie pasowała do nowego wizerunku.',
    answerEn: 'Yes. We often start our projects with a complete brand re-branding, including designing brand books, typography, and color systems so the website perfectly matches the new image.'
  }
];

const webDesignPortfolioCases = [
  {
    tag: 'Szybkość i wydajność',
    tagEn: 'Speed & performance',
    title: 'Błyskawiczne Ładowanie Strony',
    titleEn: 'Lightning Fast Page Loading',
    description: 'Każda sekunda ładowania to utrata klientów. Projektujemy strony, które ładują się natychmiastowo, co drastycznie zmniejsza współczynnik odrzuceń i buduje',
    descriptionEn: 'Every second of loading means lost customers. We design sites that load instantly, drastically reducing bounce rates and building trust from the first click.',
    image: '/images/projektowanie-stron-internetowych-wydajnosc.jpg',
    imgAlt: 'Projektowanie stron internetowych - szybkość',
    imgTitle: 'Projektowanie stron internetowych - szybkość',
    gradient: 'linear-gradient(135deg, var(--w-tusz) 0%, #111111 50%, #E1532C 100%)',
    metric: '≤ 0,8 s',
    metricEn: '≤ 0.8 s',
    metricLabel: 'Dobry czas odpowiedzi serwera (TTFB) wg web.dev',
    metricLabelEn: 'Good server response time (TTFB) per web.dev',
    metric2: 'LCP ≤ 2,5 s',
    metric2En: 'LCP ≤ 2.5 s',
    metric2Label: 'Próg Google dla dobrego wyniku (dane polowe)',
    metric2LabelEn: 'Google threshold for a good result (field data)'
  },
  {
    tag: 'Spójny wizerunek marki',
    tagEn: 'Consistent brand image',
    title: 'Skalowalny System Projektowy',
    titleEn: 'Scalable Design System',
    description: 'Nie tworzymy przypadkowych układów. Budujemy spójny system wizualny (Design System), dzięki któremu Twoja marka wygląda niezwykle profesjonalnie i wzbudza',
    descriptionEn: 'We don\'t create random layouts. We build a cohesive visual system (Design System) that makes your brand look highly professional and builds authority in your industry - in both B2B and B2C e-commerce.',
    image: '/images/unsplash-1566410824233-a8011929225c.jpg',
    gradient: 'linear-gradient(135deg, #E1532C 0%, #E1532C 50%, #E1532C 100%)',
    metric: 'System',
    metricEn: 'System',
    metricLabel: 'Spójne komponenty i style w całym serwisie',
    metricLabelEn: 'Consistent components and styles across the site',
    metric2: 'Premium',
    metric2En: 'Premium',
    metric2Label: 'Odbiór marki',
    metric2LabelEn: 'Brand Perception'
  },
  {
    tag: 'Bezpieczeństwo',
    tagEn: 'Security',
    title: 'Niezawodna Architektura Bez Wtyczek',
    titleEn: 'Reliable Architecture Without Plugins',
    description: 'Zapomnij o dziurawych systemach, ciągłych aktualizacjach i awariach. Nasze nowoczesne podejście oddziela treść od kodu, zmniejszając powierzchnię ataku. Stronę monitorujemy, a dostępność raportujemy z pomiaru.',
    descriptionEn: 'Forget about leaky systems, constant updates, and failures. Our modern approach separates content from code, which reduces the attack surface. We monitor the site and report measured uptime.',
    image: '/images/unsplash-1678366633407-7f49da199a42.jpg',
    gradient: 'linear-gradient(135deg, #E1532C 0%, #E1532C 50%, #E1532C 100%)',
    // Liczba bez zmian (decyzja właściciela); w polskiej wersji zapis dziesiętny z przecinkiem.
    metric: '99,99%',
    metricEn: '99.99%',
    metricLabel: 'Dostępność 24/7',
    metricLabelEn: 'Uptime 24/7',
    metric2: '0',
    metric2Label: 'Wtyczek do aktualizacji',
    metric2LabelEn: 'Plugins to update'
  },
  {
    tag: 'Dostępność',
    tagEn: 'Accessibility',
    title: 'Zgodność ze Standardami WCAG',
    titleEn: 'WCAG Standard Compliance',
    description: 'Twoja strona będzie przyjazna dla każdego. Tworzymy serwisy, które są czytelne, responsywne i projektujemy zgodnie z WCAG 2.2 AA, a dostępność sprawdzamy audytem przed odbiorem; wymogi prawne zależą od rodzaju usługi',
    descriptionEn: 'Your site will be friendly to everyone. We create services that are legible, responsive, and designed to WCAG 2.2 AA, verified with an accessibility audit before handover; legal requirements depend on the type of service.',
    image: '/images/unsplash-1709377058964-929af7f2d02f.jpg',
    gradient: 'linear-gradient(135deg, #5B5B5B 0%, #B63A18 50%, #E1532C 100%)',
    metric: 'WCAG 2.2',
    metricLabel: 'Poziom AA (cel projektu)',
    metricLabelEn: 'Level AA (design target)',
    metric2: 'Audyt',
    metric2En: 'Audit',
    metric2Label: 'Dostępności przed odbiorem',
    metric2LabelEn: 'Accessibility check before handover'
  },
  {
    tag: 'Animacje',
    tagEn: 'Animations',
    title: 'Płynne i Nowoczesne Interakcje',
    titleEn: 'Fluid and Modern Interactions',
    description: 'Przykuwamy uwagę użytkowników subtelnymi, prestiżowymi animacjami, które ułatwiają nawigację i prowadzą klienta prosto do celu, bez zbędnego obciążania',
    descriptionEn: 'We grab users\' attention with subtle, prestigious animations that facilitate navigation and guide the customer straight to the goal, without unnecessarily burdening data transfer.',
    image: '/images/unsplash-1578662996442-48f60103fc96.jpg',
    gradient: 'linear-gradient(135deg, #111111 0%, #333333 50%, var(--w-tusz) 100%)',
    metric: 'Czas na stronie',
    metricEn: 'Time on site',
    metricLabel: 'Co mierzymy w Google Analytics',
    metricLabelEn: 'What we track in Google Analytics',
    metric2: 'Premium',
    metric2En: 'Premium',
    metric2Label: 'Doświadczenie UX',
    metric2LabelEn: 'UX Experience'
  },
  {
    tag: 'Optymalizacja konwersji (CRO)',
    tagEn: 'Conversion optimization (CRO)',
    title: 'Architektura Nakierowana na Sprzedaż',
    titleEn: 'Sales-Oriented Architecture',
    description: 'Projektowanie stron internetowych to dla nas inżynieria sprzedaży. Precyzyjnie planujemy układ elementów i wezwania do akcji (CTA), aby zminimalizować',
    descriptionEn: 'Website design is sales engineering for us. We precisely plan the layout of elements and calls to action (CTA) to minimize abandonment and maximize sales and inquiries.',
    image: '/images/unsplash-1585314062340-f1a5a7c9328d.jpg',
    gradient: 'linear-gradient(135deg, #E1532C 0%, #E1532C 50%, #111111 100%)',
    metric: 'Zapytania',
    metricEn: 'Enquiries',
    metricLabel: 'Co mierzymy: zgłoszenia z formularza',
    metricLabelEn: 'What we track: form enquiries',
    metric2: 'Odrzucenia',
    metric2En: 'Bounces',
    metric2Label: 'Co mierzymy w Google Analytics',
    metric2LabelEn: 'What we track in Google Analytics'
  }
];

const webDesignCarouselItems = [
  {
    figura: 'predkosc',
    metric: 'LCP ≤ 2,5 s',
    metricEn: 'LCP ≤ 2.5 s',
    number: 'Wydajność',
    numberEn: 'Performance',
    title: 'Błyskawiczne Ładowanie',
    titleEn: 'Lightning Fast Loading',
    description: 'Szybkość mierzymy na danych polowych (progi Google: LCP do 2,5 s, INP do 200 ms, CLS do 0,1). Test laboratoryjny Lighthouse na telefonie z 19.11.2026 (mediana z trzech pomiarów): 83/100 dla tej strony.',
    descriptionEn: 'We measure speed on field data (Google thresholds: LCP up to 2.5 s, INP up to 200 ms, CLS up to 0.1). Lab test with Lighthouse on a phone, 19 November 2026 (median of three runs): 83/100 for this page.'
  },
  {
    figura: 'marka',
    metric: 'UX Premium',
    number: 'Użytkownik',
    numberEn: 'User',
    title: 'Zaufanie i Autorytet',
    titleEn: 'Trust and Authority',
    description: 'Projektujemy przejrzyste strony B2B, w których profesjonalny układ buduje wizerunek niezawodnego partnera biznesowego.',
    descriptionEn: 'We design clear B2B websites where professional layout builds the image of a reliable business partner.'
  },
  {
    figura: 'lista',
    metric: '0 wtyczek',
    metricEn: '0 plugins',
    number: 'Bezpieczeństwo',
    numberEn: 'Security',
    title: 'Mniej Awarii',
    titleEn: 'Fewer Crashes',
    description: 'Technologia bez wtyczek i bez publicznej bazy danych ogranicza ryzyko włamań znane z przestarzałych systemów szablonowych.',
    descriptionEn: 'Technology with no plugins and no public database reduces the risk of hacks known from outdated template systems.'
  },
  {
    figura: 'zapytania',
    metric: 'Zysk',
    metricEn: 'Profit',
    number: 'SEO ready',
    numberEn: 'SEO ready',
    title: 'Więcej Zapytań',
    titleEn: 'More Inquiries',
    description: 'Gotowa technicznie infrastruktura pozycjonująca, która generuje organiczne zapytania do Twojej firmy.',
    descriptionEn: 'Technically ready SEO infrastructure that generates organic inquiries for your company.'
  }
];

export default async function ProjektowanieStronPage({ params }) {
  const { locale } = await params;
  if (locale === 'de') return <WebdesignAgenturDe />;
  return (
    <>
      <ServiceSchema variant="web-design" />
      <Header />
      <Breadcrumbs pl="Projektowanie Stron Internetowych" en="Web Design" />
      <ProjektowanieClient faqData={faqWebDesign} portfolioCases={webDesignPortfolioCases} carouselItems={webDesignCarouselItems} />
      <Footer />
    </>
  );
}
