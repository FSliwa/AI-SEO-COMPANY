'use client';

import { useTranslations, useLocale } from 'next-intl';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import Pricing from '@/components/Pricing';
import ServiceCarousel from '@/components/service/ServiceCarousel';
import AppleFaq from '@/components/service/AppleFaq';
import SubpagePortfolio from '@/components/service/SubpagePortfolio';
import { Reveal } from '@/components/ScrollReveal';
import R12Obszary from '@/components/R12Obszary';
import OknoBudowa from '@/components/OknoBudowa';
import './Projektowanie.css';
import { hash } from '@/lib/anchors';
import { Link } from '@/i18n/routing';
import TloGory from '@/components/TloGory';
import DowodyGsc from '@/components/DowodyGsc';
import PowiazaneUslugi from '@/components/service/PowiazaneUslugi';
import CenaWHero from '@/components/CenaWHero';

export default function ProjektowanieClient({ faqData, portfolioCases, carouselItems }) {
  const lang = useLocale();

  return (
    <main className="subpage-main" style={{ paddingTop: '6.25rem', backgroundColor: 'var(--w-papier)', color: 'var(--w-tusz)', minHeight: '100vh', overflowX: 'clip' }}>
      
      {/* Hero Banner - Apple Style */}
      <section className="subpage-hero tlo-gory-hero" data-petla="" data-wskaznik="" style={{ position: 'relative' }}>
        <TloGory lang={lang} />
        <div className="container">
          <Reveal>
            <div className="section-tag">
              {lang === 'pl' ? 'Webdesign & development' : 'Webdesign & development'}
            </div>
            
            <h1 className={['hu-h1', lang === 'pl' ? undefined : 'h-dlugi-tel'].filter(Boolean).join(' ')} style={{ fontWeight: 500, color: 'var(--w-tusz)', letterSpacing: '-0.04em' }}>
              {lang === 'pl' ? 'Tworzenie i projektowanie stron internetowych' : 'Web design agency: web design and development for B2B companies'}
            </h1>

            <p className="hu-pod">
              {lang === 'pl' ? (
                <>Nowoczesne Strony<br/>Wysoka Konwersja</>
              ) : (
                <>Modern Websites<br/>High Conversion</>
              )}
            </p>

            <p className="hero-lead">
              {lang === 'pl' 
                ? <>Profesjonalne <span style={{ fontWeight: 'bold' }}>projektowanie stron internetowych</span> i <span style={{ fontWeight: 'bold' }}>tworzenie stron internetowych</span> to inwestycja w stabilny fundament. <span style={{ color: 'var(--w-tusz)' }}>Tworzymy nowoczesne i szybkie strony internetowe dla firm i B2B w Next.js, chroniące przed atakami i zamieniające ruch organiczny w stałych klientów</span>.</> 
                : <>We are a web design agency in Warsaw. Professional Web Design and Development is an investment in a stable foundation. <span style={{ color: 'var(--w-tusz)' }}>We create fast Business Websites that protect against attacks and turn organic traffic into customers</span>.</>}
            </p>
            
            <div className="hero-cta-row">
              {/* Jak na /pozycjonowanie-stron-internetowych (22.10.2026). */}
              <a href={hash('kontakt', lang)} className="hero-btn-primary" data-cta="service_hero_webdesign">
                {lang === 'pl' ? 'Wyceń projekt' : 'Get Proposal'} 
                <span aria-hidden="true">→</span>
              </a>
              <a href={lang === 'pl' ? '/#portfolio' : '/en#portfolio'} className="hero-btn-secondary">
                {lang === 'pl' ? 'Zobacz case studies' : 'View case studies'}
              </a>
            </div>
            <p className="hero-proof hu-mikro">
              {lang === 'pl' ? 'Bezpłatna wycena w 24 h · bez handlowca' : 'Free quote within 24 h · no sales rep'}
            </p>
            <CenaWHero locale={lang === 'pl' ? 'pl' : 'en'} pozycje={[{ klucz: 'strona', nazwa: lang === 'pl' ? 'Strona firmowa w Next.js' : 'Next.js company website' }]} />
          </Reveal>
        </div>
      </section>

      <DowodyGsc />

      {/* Carousel */}
      <ServiceCarousel 
        tag={lang === 'pl' ? "Standardy interfejsu & UX" : "Interface & UX standards"}
        title={lang === 'pl' ? "Inżynieria Nowoczesnych Stron" : "Modern Web Engineering"}
        subtitle={lang === 'pl' ? "Zobacz parametry techniczne i projektowe wyróżniające nasze realizacje serwisów internetowych." : "Explore the technical and design parameters that distinguish our web developments."}
        items={carouselItems}
      />

      <section className="pr-standardy obsz-jasne">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">{lang === 'pl' ? 'Filary' : 'Pillars'}</div>
            <h2>{lang === 'pl' ? 'Standardy: projektowanie stron internetowych' : 'Web Engineering Standards'}</h2>
            <p>{lang === 'pl' ? 'Czym wyróżniają się interfejsy i architektura kodowana przez AI SEO COMPANY.' : 'What makes the interfaces and architecture coded by AI SEO COMPANY stand out.'}</p>
          </div>
          <R12Obszary Tytul="div" pozycje={[
            {
              rodzaj: 'headless',
              tytul: lang === 'pl' ? 'Niezawodność i Bezpieczeństwo' : 'Reliability & Security',
              tresc: (
                <>
                  <span className="sr-only">{lang === 'pl' ? 'Filar 1' : 'Pillar 1'}</span>
                  <p>{lang === 'pl' ? <>Nasze <strong>projektowanie stron internetowych</strong> łączy nowoczesną architekturę Headless z biznesowymi korzyściami. To nie tylko niezrównana szybkość, ale też całkowite odcięcie hakerów od Twojej bazy danych. Zyskujesz spokój ducha i bezpieczeństwo znane z systemów klasy Enterprise, zapominając o awariach.</> : "Our website design combines modern Headless architecture with business benefits. It's not just unmatched speed, but also a complete cut-off for hackers from your database. You gain peace of mind and Enterprise-grade security, forgetting about crashes."}</p>
                </>
              ),
            },
            {
              rodzaj: 'zapytania',
              tytul: lang === 'pl' ? 'Wzrost Konwersji i Leady' : 'Conversion Growth & Leads',
              tresc: (
                <>
                  <span className="sr-only">{lang === 'pl' ? 'Filar 2' : 'Pillar 2'}</span>
                  <p>{lang === 'pl' ? 'Eliminujemy zbędny szum informacyjny. Budujemy przejrzyste interfejsy i formularze, które w logiczny sposób prowadzą klienta prosto do kontaktu z Twoim działem sprzedaży.' : 'We eliminate unnecessary information noise. We build clean interfaces and forms that logically guide the client straight to contacting your sales department.'}</p>
                </>
              ),
            },
            {
              rodzaj: 'warstwy',
              tytul: lang === 'pl' ? 'Fundament pod SEO' : 'SEO Foundation',
              tresc: (
                <>
                  <span className="sr-only">{lang === 'pl' ? 'Filar 3' : 'Pillar 3'}</span>
                  <p>{lang === 'pl' ? 'Od pierwszego dnia strona jest zoptymalizowana pod Google (szybkość wczytywania, tagi strukturalne). Tworzenie stron internetowych z myślą o SEO daje solidną bazę, gotową na bezkompromisowe pozycjonowanie stron.' : 'From day one, the site is optimized for Google (loading speed, structured tags). We create a solid base, ready for uncompromising SEO.'}</p>
                </>
              ),
            },
          ]} />
        </div>
      </section>

      {/* Mocny moment strony: okno przykładowej strony składa się z bloków obok dwóch kroków. */}
      <section className="pr-budowa w-ciemne">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">{lang === 'pl' ? 'Kroki projektowe' : 'Project steps'}</div>
            <h2>{lang === 'pl' ? 'Od Koncepcji do Kodowania' : 'From Concept to Code'}</h2>
            <p>{lang === 'pl' ? 'Przejrzysty proces realizacji Twojego projektu webowego.' : 'A transparent realization process for your web project.'}</p>
          </div>
          <OknoBudowa Tytul="div" podpis={lang === 'pl' ? 'Przykład układu' : 'Example layout'} kroki={[
            {
              tytul: lang === 'pl' ? 'Profesjonalny Design i Makiety' : 'Professional Design and Mockups',
              tresc: (
                <>
                  <p>{lang === 'pl' ? <>Nasze <strong>projektowanie stron internetowych</strong> zaczyna się od stworzenia czytelnych makiet i prototypów, w pełni dopasowanych do Twojej identyfikacji wizualnej i grupy docelowej.</> : 'Our web design begins with clean mockups and prototypes, perfectly tailored to your visual identity and target audience.'}</p>
                  {lang === 'pl' && <p>Zanim przebudujemy obecny serwis, weryfikujemy ścieżki konwersji według zasad opisanych w poradniku <Link href="/blog/audyt-ux-strony">audyt UX strony internetowej</Link> oraz możesz sprawdzić <Link href="/narzedzia/makieta-redesignu">darmową makietę redesignu z AI</Link>.</p>}
                </>
              ),
            },
            {
              tytul: lang === 'pl' ? 'Wdrożenie i Skalowanie Sprzedaży' : 'Deployment and Sales Scaling',
              tresc: (
                <>
                  <p>{lang === 'pl' ? 'Tworzenie stron internetowych kończymy wdrożeniem gotowego projektu w bezpiecznym i niezawodnym środowisku, dbając o zoptymalizowanie ścieżek zakupowych klienta (generowanie leadów).' : 'We transition the ready design into a secure and reliable environment, ensuring optimized customer purchase paths (lead generation).'}</p>
                  {lang === 'pl' && <p>Wymogi prawne wobec stron firmowych (cookies, formularze, polityka prywatności) opisujemy w poradniku <Link href="/blog/rodo-na-stronie-internetowej">RODO na stronie internetowej</Link>.</p>}
                </>
              ),
            },
          ]} />
        </div>
      </section>

      {/* Portfolio Section */}
      <SubpagePortfolio 
        title={lang === 'pl' ? "Standardy Architektury Web Design" : "Web Design Architecture Standards"} 
        subtitle={lang === 'pl' ? "Nowoczesne wzorce projektowe łączące estetykę z maksymalizacją zapytań. Liczby na kartach to przykładowe scenariusze, nie wyniki konkretnych klientów." : "Modern design patterns combining aesthetics with inquiry maximization. Figures on the cards are illustrative scenarios, not results of specific clients."}
        cases={portfolioCases} 
        layout="vertical"
      />

      {/* Pricing */}
      <Pricing />

      {/* FAQ Section */}
      <AppleFaq faqData={faqData} title={lang === 'pl' ? "Najczęstsze pytania" : "Frequently Asked Questions"} />

      <PowiazaneUslugi locale={lang} bez="/projektowanie-stron-internetowych" items={['/pozycjonowanie-stron-internetowych', '/audyt-seo', '/cennik-pozycjonowania']} />
      <Contact />
    </main>
  );
}
