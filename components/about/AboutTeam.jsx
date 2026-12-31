'use client';

import { useLocale } from 'next-intl';
import ZespolFilary from './ZespolFilary';
import './om.css';

// Zespół obok prezesa (decyzja Filipa z 31.12.2026): opis po dziedzinach, bez nazwisk i liczby osób.
// Nazwiska dopisuje się dopiero po zgodzie tych osób. Zakres prac = to, co opisują strony usług i cennik.
const ZESPOL = [
  {
    figura: 'okno',
    nazwa: ['Programowanie', 'Development'],
    rola: ['Wydajność • Skalowalność • Next.js', 'Performance • Scalability • Next.js'],
    lead: ['Błyskawiczne działanie i perfekcyjny kod.', 'Lightning fast performance and perfect code.'],
    tresc: [
      'Zespół deweloperski odpowiedzialny jest za wdrażanie nowoczesnych rozwiązań opartych na Next.js i architekturze serverless. Każda stworzona przez nas linijka kodu ma jeden cel: dbać o dobre wyniki Twojej strony w narzędziach Google i wygodne korzystanie z niej.',
      'Our development team implements modern solutions based on Next.js and serverless architecture. Every line of code we write has one goal: to keep your site performing well in Google tools and pleasant to use.',
    ],
    zadania: [
      ['Naprawia indeksację, przekierowania i mapę strony', 'Wdraża dane strukturalne i wersje językowe'],
      ['Fixes indexing, redirects and the sitemap', 'Adds structured data and language versions'],
    ],
    cel: ['Cel: LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1', 'Goal: LCP ≤ 2.5 s · INP ≤ 200 ms · CLS ≤ 0.1'],
  },
  {
    figura: 'wzrost',
    nazwa: ['Strategia i SEO', 'Strategy & SEO'],
    rola: ['Analityka • Link Building • AI', 'Analytics • Link Building • AI'],
    lead: ['Inżynieria widoczności oparta na danych.', 'Data-driven visibility engineering.'],
    tresc: [
      'Śledzimy zmiany w wyszukiwarkach i dokumentacji Google. Opieramy się na precyzyjnym mapowaniu słów kluczowych i rzetelnym link buildingu, aby zbudować organiczną widoczność Twojego biznesu.',
      'We follow changes in search engines and Google documentation. We rely on precise keyword mapping and sound link building to build the organic visibility of your business.',
    ],
    zadania: [
      ['Dobiera frazy i układa pod nie podstrony', 'Zdobywa linki, które widzisz na liście w panelu klienta'],
      ['Picks the keywords and plans the pages for them', 'Earns the links you see listed in the client portal'],
    ],
    cel: ['Cel: TOP 3', 'Goal: TOP 3'],
  },
  {
    figura: 'cel',
    nazwa: ['Projekt i UX', 'Design & UX'],
    rola: ['Design System • Branding • Konwersja', 'Design System • Branding • Conversion'],
    lead: ['Projektowanie, które sprzedaje.', 'Design that sells.'],
    tresc: [
      'Nasz zespół kreatywny łączy bezkompromisową, minimalistyczną estetykę Apple z twardą psychologią konsumencką. Każdy interfejs, który projektujemy, nie tylko wygląda premium, ale przede wszystkim prowadzi klienta za rękę prosto do koszyka lub formularza kontaktowego.',
      'Our creative team combines uncompromising, minimalist Apple aesthetics with hard consumer psychology. Every interface we design not only looks premium but, above all, guides the customer straight to the cart or contact form.',
    ],
    zadania: [
      ['Przygotowuje makietę nowej strony', 'Skraca drogę do telefonu i formularza'],
      ['Prepares the mockup of your new website', 'Shortens the path to the phone and the form'],
    ],
    cel: ['Cel: więcej zapytań', 'Goal: more enquiries'],
  },
  {
    figura: 'tekst',
    nazwa: ['Treści', 'Content'],
    rola: ['Poradniki • Opisy usług • Aktualizacje', 'Guides • Service pages • Updates'],
    lead: ['Teksty, które odpowiadają na pytania klientów.', 'Copy that answers what customers ask.'],
    tresc: [
      'Zespół treści przygotowuje artykuły i opisy usług pod uzgodnione frazy. Każdy poradnik na naszym blogu podpisuje Filip i to on odpowiada za jego treść.',
      'The content team prepares articles and service pages for the agreed keywords. Filip signs every guide on our blog and answers for what it says.',
    ],
    zadania: [
      ['Sprawdza fakty w źródłach pierwotnych', 'Odświeża starsze teksty, gdy zmieniają się dane'],
      ['Checks facts against primary sources', 'Refreshes older pages when the data changes'],
    ],
    cel: ['Od 2 do 4 treści miesięcznie', '2 to 4 pieces a month'],
  },
];

export default function AboutTeam() {
  const pl = useLocale() === 'pl';
  const j = pl ? 0 : 1;

  return (
    <section className="om-sekcja" id="about-team">
      <div className="om-szer">
        <div className="section-header om-glowa">
          <div className="section-tag">{pl ? 'Nasz zespół' : 'Our team'}</div>
          <h2 className="w-kropka">{pl ? 'Ludzie, którzy napędzają Twój biznes' : 'The people who drive your business'}</h2>
          <p>
            {pl
              ? 'Filip prowadzi projekt i odpowiada na Twoje wiadomości. Razem z nim nad stroną pracuje zespół od technologii, projektowania, optymalizacji i treści.'
              : 'Filip runs the project and answers your messages. The team working on your site with him covers technology, design, optimization and content.'}
          </p>
        </div>
        <ZespolFilary
          naglowek={pl ? 'W Twoim projekcie' : 'In your project'}
          osoby={ZESPOL.map((z) => ({ nazwa: z.nazwa[j], rola: z.rola[j], cel: z.cel[j], lead: z.lead[j], tresc: z.tresc[j], zadania: z.zadania[j], figura: z.figura }))}
        />
      </div>
    </section>
  );
}
