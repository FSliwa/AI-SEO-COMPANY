'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { useLocale } from 'next-intl';
import { postsForLocale } from '@/lib/blogPosts';
import Figura from './Figura';
import { figuraWpisu } from '@/lib/figuraWpisu';
import { Link } from '@/i18n/routing';

// Barwa dużego wpisu według tematu.
const MOTYW = { audyt: 'noc', ai: 'pomarancz', web: 'brzoskwinia', ceny: 'noc', lokalne: 'pomarancz' };

const dataJezyka = (p, lang) => new Date((lang === 'en' && p.dateEn) || (lang === 'pl' && p.datePl) || p.date);

const KATEGORIE_BLOG = [
  { id: 'all', pl: 'Wszystkie', en: 'All' },
  { id: 'audyt', pl: 'Techniczne SEO', en: 'Technical SEO' },
  { id: 'ai', pl: 'Pozycjonowanie w AI', en: 'AI Search (GEO)' },
  { id: 'web', pl: 'Strony WWW i UX', en: 'Web Design & UX' },
  { id: 'ceny', pl: 'Strategia i budżet', en: 'Strategy & Pricing' },
  { id: 'lokalne', pl: 'Lokalne SEO i analityka', en: 'Local SEO & Analytics' },
];

function kategoriaWpisu(post) {
  if (post.cta === 'audyt') return 'audyt';
  if (post.cta === 'ai') return 'ai';
  if (post.cta === 'web') return 'web';
  if (post.cta === 'ceny') return 'ceny';
  return 'lokalne';
}

export default function BlogGrid() {
  const lang = useLocale();
  const [expandedMissionCard, setExpandedMissionCard] = useState(null);
  const [activeCat, setActiveCat] = useState('all');

  const missionCards = [
    {
      id: 'edukacja',
      tagPl: 'Edukacja', tagEn: 'Education',
      titlePl: 'Wiedza, która napędza Twój zysk w internecie', titleEn: 'Knowledge that drives your online profit',
      textPl: 'Blog AI SEO COMPANY to miejsce, w którym na bieżąco analizujemy rynek marketingu internetowego. Dzielimy się sprawdzonymi metodami, innowacyjnymi strategiami biznesowymi oraz narzędziami ułatwiającymi codzienną pracę z pozycjonowaniem stron.',
      textEn: 'The AI SEO COMPANY Blog is a place where we continuously analyze the digital marketing market. We share proven methods, innovative business strategies, and tools that facilitate daily work with website positioning.',
      figura: 'tekst'
    },
    {
      id: 'metodologia',
      tagPl: 'Metodologia', tagEn: 'Methodology',
      titlePl: 'Twarde dane i testy A/B', titleEn: 'Hard data and A/B tests',
      textPl: 'Nasze wpisy opierają się na danych z Google Search Console i dokumentacji Google; dane własne oznaczamy datami i oknami pomiaru.',
      textEn: 'Our posts are based on Google Search Console data and Google documentation; we label our own data with dates and measurement windows.',
      figura: 'lista'
    },
    {
      id: 'zakres',
      tagPl: 'Zakres wiedzy', tagEn: 'Scope of knowledge',
      titlePl: 'Kompleksowe podejście', titleEn: 'Comprehensive approach',
      textPl: 'Odkrywamy kulisy działania algorytmów AI i tłumaczymy trudne zjawiska technologiczne przystępnym językiem. Oprócz artykułów związanych stricte z SEO, poruszamy zagadnienia UX, CRO oraz copywritingu sprzedażowego.',
      textEn: 'We reveal the behind-the-scenes workings of AI algorithms and explain complex technological phenomena. In addition to articles strictly related to SEO, we tackle topics of UX, CRO, and sales copywriting.',
      figura: 'klaster'
    },
    {
      id: 'rezultaty',
      tagPl: 'Rezultaty', tagEn: 'Results',
      titlePl: 'Bądź o krok przed konkurencją', titleEn: 'Stay one step ahead',
      textPl: 'Nie czekaj dłużej, zacznij aplikować nasze rozwiązania i patrz, jak rosną Twoje słupki w Google Analytics oraz Google Search Console. Bądź konsekwentny, cierpliwy i metodyczny: to zwiększa szanse na osiągnięcie zaplanowanych celów biznesowych i wizerunkowych.',
      textEn: 'Do not wait any longer, start applying our solutions today and watch your metrics grow in Google Analytics and GSC. Be consistent, patient, and methodical, and that increases your chances of reaching your planned business and image goals.',
      figura: 'wzrost'
    }
  ];

  const extraQualityTextPl = 'Jakość i wiarygodność: Każdy udostępniony materiał jest pieczołowicie sprawdzany. Ucząc się z naszych bezpłatnych zasobów, dajesz swojej stronie szansę na zdobycie rzeszy lojalnych odbiorców, którzy ufają Twojej marce tak samo mocno, jak Google ufa Twojej domenie.';
  const extraQualityTextEn = 'Quality and credibility: Every piece of material is meticulously checked. By learning from our free resources, you give your website a chance to gain loyal audiences who trust your brand just as strongly as Google trusts your domain.';

  const introTextPl = 'Nasz Blog to praktyczny Poradnik, stworzony przez ekspertów AI SEO COMPANY. Przeczytaj nasze Najnowsze Artykuły o SEO i Web Designie. Publikujemy tutaj sprawdzone strategie pozyskiwania ruchu organicznego, analizujemy najnowsze aktualizacje algorytmów Google oraz dzielimy się wiedzą z zakresu budowy konwertujących interfejsów B2B. Zrozumienie mechanizmów wyszukiwarki pozwala nie tylko na zwiększenie widoczności, ale przede wszystkim na budowanie długofalowej przewagi konkurencyjnej w internecie.';
  const introTextEn = 'Our Blog is a practical SEO and Web Design Guide, created by AI SEO COMPANY experts. Read our latest articles on optimization. We publish proven organic traffic strategies, analyze Google algorithm updates, and share knowledge on building converting B2B interfaces. Understanding search engine mechanisms allows not only to increase visibility, but above all to build a long-term competitive advantage online.';

  const mounted = typeof document !== 'undefined';

  // Zaznaczenie filtra to jeden element, który przesuwa się pod wybraną kategorię.
  const filtrRef = useRef(null);
  const znacznikRef = useRef(null);
  useEffect(() => {
    const ustaw = () => {
      const b = filtrRef.current?.querySelector('button[aria-pressed="true"]');
      const z = znacznikRef.current;
      if (!b || !z) return;
      z.style.width = `${b.offsetWidth}px`;
      z.style.height = `${b.offsetHeight}px`;
      z.style.translate = `${b.offsetLeft}px ${b.offsetTop}px`;
      z.parentElement.dataset.gotowy = '';
    };
    ustaw();
    window.addEventListener('resize', ustaw);
    document.fonts?.ready.then(ustaw);
    return () => window.removeEventListener('resize', ustaw);
  }, [activeCat, lang]);


  // Sort all posts by date (newest first)
  const sortedPosts = postsForLocale(lang)
    .sort((a, b) => dataJezyka(b, lang) - dataJezyka(a, lang));

  const kategorieZNaliczaniem = KATEGORIE_BLOG
    .map((k) => ({
      ...k,
      etykieta: lang === 'en' ? k.en : k.pl,
      liczba: k.id === 'all'
        ? sortedPosts.length
        : sortedPosts.filter((p) => kategoriaWpisu(p) === k.id).length,
    }))
    .filter((k) => k.liczba > 0);

  const widoczneWpisy = activeCat === 'all'
    ? sortedPosts
    : sortedPosts.filter((p) => kategoriaWpisu(p) === activeCat);

  // Display 4 posts (1 hero + 3 grid) in default 'all' view; all matching posts when a category filter is active
  const displayPosts = activeCat === 'all' ? widoczneWpisy.slice(0, 4) : widoczneWpisy;

  // The newest post is the hero
  const heroPost = displayPosts[0] || sortedPosts[0];
  // The rest are standard grid items
  const gridPosts = displayPosts.slice(1);

  const getPostData = (p) => ({
    date: lang === 'pl' ? p.displayDatePl : p.displayDateEn,
    tag: lang === 'pl' ? p.tagPl : p.tagEn,
    title: lang === 'pl' ? p.titlePl : p.titleEn,
    slug: p.slug,
    minuty: lang === 'en' ? p.readMinEn : p.readMinPl,
    kategoria: kategoriaWpisu(p),
  });

  if (!heroPost) return null;
  const heroData = getPostData(heroPost);

  // Wiersz listy: data, tytuł, miniatura, czas czytania, strzałka. Cały wiersz jest jednym polem dotyku.
  const wiersz = (post, Tytul) => {
    const d = getPostData(post);
    return (
      <li key={post.slug} className="wpis">
        <span className="wpis-data">{d.date}</span>
        <div className="wpis-srodek">
          <Tytul className="wpis-tytul"><Link href={d.slug}>{d.title}</Link></Tytul>
          <span className="wpis-temat">{d.tag}</span>
        </div>
        <span className="wpis-miniatura" data-motyw={MOTYW[d.kategoria] ?? 'brzoskwinia'}><Figura nazwa={figuraWpisu(d.slug)} /></span>
        <span className="wpis-czas">{d.minuty ? `${d.minuty} min` : ''}</span>
        <span className="wpis-strzalka" aria-hidden="true">→</span>
      </li>
    );
  };

  return (
    <section className="blog-grid sekcja-po-okruszkach">
      <div className="container blog-gora">
        <div className="blog-glowa">
          <div className="section-tag">Blog</div>
          <h1>{lang === 'pl' ? 'Artykuły o SEO i Web Designie' : 'SEO and Web Design Articles'}</h1>
        </div>

        <article className="blog-glowny z-figura" data-motyw={MOTYW[heroData.kategoria]} data-wskaznik="">
          <div className="blog-glowny-tresc">
            <p className="blog-glowny-temat">{heroData.tag}</p>
            <h3><Link href={heroData.slug}>{heroData.title}</Link></h3>
            <div className="blog-glowny-meta">
              <span>{heroData.date}{heroData.minuty ? ` · ${heroData.minuty} min` : ''}</span>
              <span className="blog-glowny-strzalka" aria-hidden="true">→</span>
            </div>
          </div>
          <div className="blog-glowny-figura">
            <Figura key={heroData.slug} nazwa={figuraWpisu(heroData.slug)} />
          </div>
        </article>

        <nav
          className="blog-filtr"
          aria-label={lang === 'en' ? 'Filter articles by topic' : 'Filtruj artykuły według tematu'}
        >
          <div className="blog-filtr-lista" ref={filtrRef}>
            <span className="blog-filtr-znacznik" ref={znacznikRef} aria-hidden="true" />
            {kategorieZNaliczaniem.map((kat) => (
              <button
                key={kat.id}
                type="button"
                className="blog-filtr-przycisk"
                aria-pressed={activeCat === kat.id}
                onClick={() => setActiveCat(kat.id)}
              >
                <span>{kat.etykieta}</span>
                <span className="blog-filtr-liczba">{kat.liczba}</span>
              </button>
            ))}
          </div>
          {sortedPosts.length > 4 && (
            <a href="#wszystkie-artykuly" className="blog-filtr-spis">
              {lang === 'en' ? 'Full index' : 'Pełny spis'} <span aria-hidden="true">↓</span>
            </a>
          )}
        </nav>
      </div>

      <div className="container blog-najnowsze">
        {/* Śródtytuł trzyma hierarchię: po H1 idą H2 i H3 wpisów. */}
        <h2 className="blog-h2">{lang === 'en' ? 'Latest articles' : 'Najnowsze artykuły'}</h2>
        <ul className="wpisy">{gridPosts.map((p) => wiersz(p, 'h3'))}</ul>
      </div>

      {/* Pełna lista pozostałych wpisów: siatka wyżej pokazuje cztery najnowsze, więc bez tej listy
          starsze artykuły nie miałyby linku w HTML z serwera. */}
      {sortedPosts.length > 4 && (
        <div id="wszystkie-artykuly" className="container blog-spis">
          <h2 className="blog-h2">{lang === 'pl' ? 'Wszystkie artykuły' : 'All articles'}</h2>
          <ul className="wpisy">{sortedPosts.slice(4).map((p) => wiersz(p, 'p'))}</ul>
        </div>
      )}

      <div className="blog-misja">
        <div className="container">
          <h2 className="blog-h2 blog-misja-h2">
            {lang === 'pl' ? 'Misja' : 'Mission'}
            {' '}
            {/* eslint-disable-next-line @next/next/no-img-element -- statyczny SVG logo */}
            <img src="/nowa/logo-z-napisem-na-ciemne.svg" alt="" width={137} height={42} className="blog-misja-logo" />
          </h2>

          {/* Cztery zasady jako wiersze. Plus otwiera okno z pełnym tekstem. */}
          <div className="blog-misja-lista">
            {missionCards.map((card) => (
              <div
                key={card.id}
                className="blog-misja-karta"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setExpandedMissionCard(card); } }}
                onClick={() => setExpandedMissionCard(card)}
              >
                <span className="blog-misja-etykieta">{lang === 'pl' ? card.tagPl : card.tagEn}</span>
                <h3 className="blog-misja-tytul">{lang === 'pl' ? card.titlePl : card.titleEn}</h3>
                <p className="blog-misja-tekst">{lang === 'pl' ? card.textPl : card.textEn}</p>
                <span className="blog-misja-plus" aria-hidden="true">+</span>
              </div>
            ))}
          </div>
        </div>
      </div>

        {expandedMissionCard && mounted && createPortal(
          <div style={{ 
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
            backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 2147483647, 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            padding: '1rem', WebkitBackdropFilter: 'blur(10px)', backdropFilter: 'blur(10px)' 
          }} onClick={() => setExpandedMissionCard(null)}>
            <div style={{ 
              backgroundColor: 'var(--w-karta)', border: '1px solid var(--w-linia)', borderRadius: '24px', 
              width: '100%', maxWidth: '800px', 
              maxHeight: '90vh', overflowY: 'auto', overflowX: 'hidden', position: 'relative',
              boxShadow: 'var(--w-cien-okno)'
            }} role="dialog" aria-modal="true" aria-label={lang === 'pl' ? expandedMissionCard.titlePl : expandedMissionCard.titleEn} onClick={e => e.stopPropagation()}>
              <button 
                onClick={() => setExpandedMissionCard(null)} 
                type="button"
                style={{ 
                  position: 'absolute', top: '1rem', right: '1rem', 
                  width: '44px', height: '44px', borderRadius: '50%', 
                  backgroundColor: '#FDF3EE', border: 'none', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  cursor: 'pointer', zIndex: 10
                }}
                aria-label={lang === 'pl' ? 'Zamknij' : 'Close'}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
              
              <div className="blog-okno-rysunek" data-motyw="noc"><Figura nazwa={expandedMissionCard.figura} /></div>
              
              <div style={{ padding: 'clamp(2rem, 5vw, 4rem)' }}>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--w-tusz-2)', marginBottom: '1rem', display: 'block' }}>
                  {lang === 'pl' ? expandedMissionCard.tagPl : expandedMissionCard.tagEn}
                </span>
                <h3 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.25rem)', fontWeight: 600, color: 'var(--w-tusz)', marginBottom: '2rem', lineHeight: 1.15, letterSpacing: '-0.025em' }}>
                  {lang === 'pl' ? expandedMissionCard.titlePl : expandedMissionCard.titleEn}
                </h3>
                <p style={{ color: 'var(--w-tusz)', fontSize: '1.125rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  {lang === 'pl' ? expandedMissionCard.textPl : expandedMissionCard.textEn}
                </p>
                <p style={{ color: 'var(--w-tusz)', fontSize: '1.125rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  {lang === 'pl' ? introTextPl : introTextEn}
                </p>
                
                <div style={{ height: '1px', backgroundColor: 'var(--w-linia)', margin: '2rem 0' }} />
                
                <p style={{ color: 'var(--w-tusz-2)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                  {lang === 'pl' ? extraQualityTextPl : extraQualityTextEn}
                </p>
              </div>
            </div>
          </div>, document.body
        )}

    </section>
  );
}
