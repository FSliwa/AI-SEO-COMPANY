'use client';

import React, { useEffect, useRef, useState } from 'react';

import { useLocale } from 'next-intl';
import { postsForLocale } from '@/lib/blogPosts';
import Figura from './Figura';
import { figuraWpisu } from '@/lib/figuraWpisu';
import { Link } from '@/i18n/routing';
import Misja from './r13-rt-Misja';
import Spis from './r13-rt-Spis';
import '@/app/r13/tresc.css';
import Ikona from '@/components/nowa/Ikony';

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
  const [filtrowane, setFiltrowane] = useState(false);
  const [activeCat, setActiveCat] = useState('all');

  const missionCards = [
    {
      id: 'edukacja',
      tagPl: 'Edukacja', tagEn: 'Education',
      titlePl: 'Wiedza, która napędza Twój zysk w internecie', titleEn: 'Knowledge that drives your online profit',
      textPl: 'Blog AI SEO COMPANY to miejsce, w którym na bieżąco analizujemy rynek marketingu internetowego. Dzielimy się sprawdzonymi metodami, innowacyjnymi strategiami biznesowymi oraz narzędziami ułatwiającymi codzienną pracę z pozycjonowaniem stron.',
      textEn: 'The AI SEO COMPANY Blog is a place where we continuously analyze the digital marketing market. We share proven methods, innovative business strategies, and tools that facilitate daily work with website positioning.'
    },
    {
      id: 'metodologia',
      tagPl: 'Metodologia', tagEn: 'Methodology',
      titlePl: 'Twarde dane i testy A/B', titleEn: 'Hard data and A/B tests',
      textPl: 'Nasze wpisy opierają się na danych z Google Search Console i dokumentacji Google; dane własne oznaczamy datami i oknami pomiaru.',
      textEn: 'Our posts are based on Google Search Console data and Google documentation; we label our own data with dates and measurement windows.'
    },
    {
      id: 'zakres',
      tagPl: 'Zakres wiedzy', tagEn: 'Scope of knowledge',
      titlePl: 'Kompleksowe podejście', titleEn: 'Comprehensive approach',
      textPl: 'Odkrywamy kulisy działania algorytmów AI i tłumaczymy trudne zjawiska technologiczne przystępnym językiem. Oprócz artykułów związanych stricte z SEO, poruszamy zagadnienia UX, CRO oraz copywritingu sprzedażowego.',
      textEn: 'We reveal the behind-the-scenes workings of AI algorithms and explain complex technological phenomena. In addition to articles strictly related to SEO, we tackle topics of UX, CRO, and sales copywriting.'
    },
    {
      id: 'rezultaty',
      tagPl: 'Rezultaty', tagEn: 'Results',
      titlePl: 'Bądź o krok przed konkurencją', titleEn: 'Stay one step ahead',
      textPl: 'Nie czekaj dłużej, zacznij aplikować nasze rozwiązania i patrz, jak rosną Twoje słupki w Google Analytics oraz Google Search Console. Bądź konsekwentny, cierpliwy i metodyczny: to zwiększa szanse na osiągnięcie zaplanowanych celów biznesowych i wizerunkowych.',
      textEn: 'Do not wait any longer, start applying our solutions today and watch your metrics grow in Google Analytics and GSC. Be consistent, patient, and methodical, and that increases your chances of reaching your planned business and image goals.'
    }
  ];

  const extraQualityTextPl = 'Jakość i wiarygodność: Każdy udostępniony materiał jest pieczołowicie sprawdzany. Ucząc się z naszych bezpłatnych zasobów, dajesz swojej stronie szansę na zdobycie rzeszy lojalnych odbiorców, którzy ufają Twojej marce tak samo mocno, jak Google ufa Twojej domenie.';
  const extraQualityTextEn = 'Quality and credibility: Every piece of material is meticulously checked. By learning from our free resources, you give your website a chance to gain loyal audiences who trust your brand just as strongly as Google trusts your domain.';

  const introTextPl = 'Nasz Blog to praktyczny Poradnik, stworzony przez ekspertów AI SEO COMPANY. Przeczytaj nasze Najnowsze Artykuły o SEO i Web Designie. Publikujemy tutaj sprawdzone strategie pozyskiwania ruchu organicznego, analizujemy najnowsze aktualizacje algorytmów Google oraz dzielimy się wiedzą z zakresu budowy konwertujących interfejsów B2B. Zrozumienie mechanizmów wyszukiwarki pozwala nie tylko na zwiększenie widoczności, ale przede wszystkim na budowanie długofalowej przewagi konkurencyjnej w internecie.';
  const introTextEn = 'Our Blog is a practical SEO and Web Design Guide, created by AI SEO COMPANY experts. Read our latest articles on optimization. We publish proven organic traffic strategies, analyze Google algorithm updates, and share knowledge on building converting B2B interfaces. Understanding search engine mechanisms allows not only to increase visibility, but above all to build a long-term competitive advantage online.';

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

  const doSpisu = (p) => {
    const d = dataJezyka(p, lang);
    const g = getPostData(p);
    const miesiac = d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'pl-PL', { month: 'long', timeZone: 'UTC' });
    return {
      slug: g.slug, tytul: g.title, temat: g.tag, data: g.date, minuty: g.minuty, kat: g.kategoria,
      motyw: MOTYW[g.kategoria] ?? 'brzoskwinia', figura: figuraWpisu(g.slug),
      miesiac: miesiac.charAt(0).toUpperCase() + miesiac.slice(1), rok: d.getUTCFullYear(),
      miesiacKlucz: `${d.getUTCFullYear()}-${d.getUTCMonth()}`,
    };
  };
  const intro = lang === 'pl' ? introTextPl : introTextEn;

  if (!heroPost) return null;
  const heroData = getPostData(heroPost);

  // Wpis: rysunek na polu koloru, tytuł i jedna linia „temat · data · czas”. Całość jest jednym polem dotyku.
  const wiersz = (post, Tytul, i = 0) => {
    const d = getPostData(post);
    return (
      <li key={post.slug} className="wpis r12-wpis" style={{ '--i': Math.min(i, 6) }}>
        <span className="wpis-miniatura" data-motyw={MOTYW[d.kategoria] ?? 'brzoskwinia'}><Figura nazwa={figuraWpisu(d.slug)} /></span>
        <div className="wpis-srodek">
          <Tytul className="wpis-tytul"><Link href={d.slug}>{d.title}</Link></Tytul>
          <p className="r12-wpis-meta">
            <span className="wpis-temat">{d.tag}</span>{' '}
            <span className="wpis-data">{d.date}</span>{' '}
            {d.minuty ? <span className="wpis-czas">{d.minuty} min</span> : null}
          </p>
        </div>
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
              <span className="blog-glowny-strzalka" aria-hidden="true"><Ikona nazwa="strzalka" /></span>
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
                onClick={() => { setActiveCat(kat.id); setFiltrowane(true); }}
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
        <ul key={activeCat} className="wpisy r12-karty" data-filtrowane={filtrowane ? '' : undefined}>{gridPosts.map((p, i) => wiersz(p, 'h3', i))}</ul>
      </div>

      {/* Pełna lista pozostałych wpisów: siatka wyżej pokazuje cztery najnowsze, więc bez tej listy
          starsze artykuły nie miałyby linku w HTML z serwera. */}
      {sortedPosts.length > 4 && (
        <div id="wszystkie-artykuly" className="container blog-spis">
          <h2 className="blog-h2">{lang === 'pl' ? 'Wszystkie artykuły' : 'All articles'}</h2>
          <Spis
            wpisy={sortedPosts.slice(4).map(doSpisu)}
            kategorie={kategorieZNaliczaniem}
            wybrana={activeCat}
            onWybierz={(id) => { setActiveCat(id); setFiltrowane(true); }}
            en={lang === 'en'}
          />
        </div>
      )}

      <div className="blog-misja">
        <div className="container">
          <h2 className="blog-h2 blog-misja-h2">
            {lang === 'pl' ? 'Misja' : 'Mission'}
            {' '}
            {/* eslint-disable-next-line @next/next/no-img-element -- statyczny SVG logo */}
            <img src="/marka/logo-na-ciemne.svg" alt="" width={198} height={48} className="blog-misja-logo" />
          </h2>

          <Misja
            karty={missionCards}
            wpisy={sortedPosts.slice(0, 3).map(doSpisu)}
            kategorie={kategorieZNaliczaniem.filter((k) => k.id !== 'all')}
            en={lang === 'en'}
          />

          <div className="rt-dopisek">
            <p>
              <span>{intro.slice(0, intro.indexOf('. ') + 1)}</span>
              {intro.slice(intro.indexOf('. ') + 1)}
            </p>
            <p>{lang === 'pl' ? extraQualityTextPl : extraQualityTextEn}</p>
          </div>
        </div>
      </div>

    </section>
  );
}
