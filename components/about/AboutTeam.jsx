'use client';

import { useLocale } from 'next-intl';
import ZespolFilary from './ZespolFilary';
import './om.css';

const teamData = [
  {
    skrot: 'DEV',
    name: 'Tech & Architecture',
    role: 'Wydajność • Skalowalność • Next.js',
    roleEn: 'Performance • Scalability • Next.js',
    metricBadge: 'Cel: LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1',
    metricBadgeEn: 'Goal: LCP ≤ 2.5 s · INP ≤ 200 ms · CLS ≤ 0.1',
    image: '/images/unsplash-1614729939124-032f0b56c9ce.jpg',
    leadPl: 'Błyskawiczne działanie i perfekcyjny kod.',
    leadEn: 'Lightning fast performance and perfect code.',
    bodyPl: 'Zespół deweloperski odpowiedzialny jest za wdrażanie nowoczesnych rozwiązań opartych na Next.js i architekturze serverless. Każda stworzona przez nas linijka kodu ma jeden cel: dbać o dobre wyniki Twojej strony w narzędziach Google i wygodne korzystanie z niej.',
    bodyEn: 'Our development team implements modern solutions based on Next.js and serverless architecture. Every line of code we write has one goal: to keep your site performing well in Google tools and pleasant to use.',
  },
  {
    skrot: 'SEO',
    name: 'Strategia & SEO',
    nameEn: 'Strategy & SEO',
    role: 'Analityka • Link Building • AI',
    roleEn: 'Analytics • Link Building • AI',
    metricBadge: 'Cel: TOP 3',
    metricBadgeEn: 'Goal: TOP 3',
    image: '/images/unsplash-1550745165-9bc0b252726f.jpg',
    leadPl: 'Inżynieria widoczności oparta na danych.',
    leadEn: 'Data-driven visibility engineering.',
    bodyPl: 'Śledzimy zmiany w wyszukiwarkach i dokumentacji Google. Opieramy się na precyzyjnym mapowaniu słów kluczowych i rzetelnym link buildingu, aby zbudować organiczną widoczność Twojego biznesu.',
    bodyEn: 'We follow changes in search engines and Google documentation. We rely on precise keyword mapping and sound link building to build the organic visibility of your business.',
  },
  {
    skrot: 'UX',
    name: 'Kreatywność & UX',
    nameEn: 'Creative & UX',
    role: 'Design System • Branding • Konwersja',
    roleEn: 'Design System • Branding • Conversion',
    metricBadge: 'Maksymalizacja ROI',
    metricBadgeEn: 'ROI Maximization',
    image: '/images/unsplash-1618005182384-a83a8bd57fbe.jpg',
    leadPl: 'Projektowanie, które sprzedaje.',
    leadEn: 'Design that sells.',
    bodyPl: 'Nasz zespół kreatywny łączy bezkompromisową, minimalistyczną estetykę Apple z twardą psychologią konsumencką. Każdy interfejs, który projektujemy, nie tylko wygląda premium, ale przede wszystkim prowadzi klienta za rękę prosto do koszyka lub formularza kontaktowego.',
    bodyEn: 'Our creative team combines uncompromising, minimalist Apple aesthetics with hard consumer psychology. Every interface we design not only looks premium but, above all, guides the customer straight to the cart or contact form.',
  },
];

export default function AboutTeam() {
  const lang = useLocale();
  const pl = lang === 'pl';

  return (
    <section className="om-sekcja" id="about-team">
      <div className="om-szer">
        <div className="section-header om-glowa">
          <div className="section-tag">{pl ? 'Nasz zespół' : 'Our team'}</div>
          <h2 className="w-kropka">{pl ? 'Ludzie, którzy napędzają Twój biznes' : 'The people who drive your business'}</h2>
          <p>
            {pl
              ? 'Poznaj filary naszego zespołu i zobacz, dlaczego potrafimy dostarczać tak wyjątkowe rezultaty w technologii, projektowaniu i optymalizacji.'
              : 'Meet the pillars of our team and see why we deliver such exceptional results in technology, design, and optimization.'}
          </p>
        </div>
        <ZespolFilary osoby={teamData.map((t) => ({
          nazwa: pl ? t.name : (t.nameEn || t.name),
          alt: t.name,
          dodatek: t.skrot,
          rola: pl ? t.role : t.roleEn,
          cel: pl ? t.metricBadge : t.metricBadgeEn,
          lead: pl ? t.leadPl : t.leadEn,
          tresc: pl ? t.bodyPl : t.bodyEn,
          obraz: t.image,
        }))} />
      </div>
    </section>
  );
}
