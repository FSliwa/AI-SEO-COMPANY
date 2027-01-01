'use client';

import { useLocale } from 'next-intl';
import { hash } from '@/lib/anchors';
import { Link } from '@/i18n/routing';
import PortretPole from './PortretPole';
import Zasady from './Zasady';
import './om.css';

// children: zespół, zaraz po pierwszym ekranie (1.01.2027). Przychodzi z serwera, żeby dane osób nie trafiły do plików JS.
export default function AboutMission({ children }) {
  const lang = useLocale();
  const pl = lang === 'pl';

  // 5.11.2026 (PLAN-v2 6.24, EEAT1; MSA-13): bez obietnicy „gwarantując najwyższą skuteczność”.
  const zasady = [
    {
      haslo: '100%', etykieta: 'AI & data-driven',
      tytul: pl ? 'Strategia oparta na twardych danych' : 'Strategy based on hard data',
      tresc: pl
        ? 'Nie zgadujemy. Wykorzystujemy zaawansowaną analitykę i algorytmy AI do precyzyjnego pozycjonowania i architektury treści, żeby każda decyzja miała pokrycie w danych.'
        : 'We don’t guess. We use advanced analytics and AI algorithms for precise positioning and content architecture, so that every decision is backed by data.',
    },
    {
      haslo: 'UX', etykieta: 'Apple-grade design',
      tytul: pl ? 'Bezkompromisowa estetyka i minimalizm' : 'Uncompromising aesthetics and minimalism',
      tresc: pl
        ? 'Wierzymy, że premium design sprzedaje. Tworzymy czyste, minimalistyczne interfejsy inspirowane najwyższymi standardami w branży tech, aby budować bezwzględne zaufanie.'
        : 'We believe premium design sells. We craft clean, minimalist interfaces inspired by the highest standards in the tech industry to build absolute trust.',
    },
    {
      haslo: 'ROI', etykieta: pl ? 'CRO & konwersja' : 'CRO & conversion',
      tytul: pl ? 'Hiper-optymalizacja konwersji sprzedażowej' : 'Hyper-optimization of sales conversion',
      tresc: pl
        ? 'Ruch to tylko początek. Nasze projekty są zaprojektowane od podstaw w taki sposób, aby zamieniać anonimowych odwiedzających w płacących, lojalnych klientów.'
        : 'Traffic is just the beginning. Our projects are designed from the ground up to turn anonymous visitors into paying, loyal customers.',
    },
    {
      haslo: '1:1', etykieta: pl ? 'Partnerstwo' : 'Partnership',
      tytul: pl ? 'Traktujemy Twój biznes jak własny' : 'We treat your business as our own',
      tresc: pl
        ? 'Nie jesteśmy tylko wykonawcą - stajemy się przedłużeniem Twojego zespołu. Angażujemy się w zrozumienie Twojego modelu biznesowego, by wspólnie budować długoterminowy sukces.'
        : 'We are not just a contractor - we become an extension of your team. We commit to understanding your business model to build long-term success together.',
    },
    {
      haslo: '∞', etykieta: pl ? 'Innowacja' : 'Innovation',
      tytul: pl ? 'Nigdy nie osiadamy na laurach' : 'We never rest on our laurels',
      tresc: pl
        ? 'Technologia i algorytmy zmieniają się każdego dnia. Dlatego uczymy się i adaptujemy jeszcze szybciej, wyznaczając nowe standardy w branży, a nie tylko za nimi podążając.'
        : 'Technology and algorithms change every day. That’s why we learn and adapt even faster, setting new industry standards rather than just following them.',
    },
  ];

  return (
    <>
      <section className="om-hero" id="about-mission">
        <div className="om-szer om-hero-siatka">
          <div className="om-hero-tekst">
            <div className="section-tag">{pl ? 'Kim jesteśmy' : 'Who we are'}</div>
            <h1 className={'h-dlugi-tel'}>{pl ? 'Nie jesteśmy zwykłą agencją. Jesteśmy architektami Twojego wzrostu' : 'We are not just an agency. We are the architects of your growth'}</h1>
            {/* 5.11.2026 (PLAN-v2 6.24, EEAT1; AV-05): pierwszy akapit = zdanie encji, identyczne jak opis
                #organization w app/[locale]/layout.js, public/llms.txt i opisy profili. */}
            <p className="om-lead">
              {pl
                ? 'AI SEO COMPANY to agencja SEO i pozycjonowania w AI (GEO) z Warszawy dla małych i średnich firm: pozycjonowanie stron i wizytówek Google, audyty SEO, strony w Next.js oraz, w SEO Premium, cotygodniowy pomiar widoczności w ChatGPT, Perplexity, Gemini i przeglądach AI Google. Każdy klient ma panel klienta 24/7, umowę miesięczną i jawny cennik od 1 900 zł netto miesięcznie.'
                : 'AI SEO COMPANY is a Warsaw-based SEO and AI search optimization (GEO) agency for small and medium businesses: website and Google Business Profile SEO, SEO audits, Next.js websites and, in SEO Premium, weekly visibility tracking in ChatGPT, Perplexity, Gemini and Google AI Overviews. Every client gets a 24/7 client portal, a monthly contract and transparent pricing from €450 net a month.'}
            </p>
            <div className="hero-cta-row om-przyciski">
              <a href={hash('kontakt', lang)} className="btn btn-primary" data-cta="about_hero">{pl ? 'Wyceń projekt' : 'Get Proposal'}</a>
              <Link href="/panel-klienta" className="btn btn-secondary" data-cta="about_hero_panel">{pl ? 'Co jest w panelu klienta' : 'See the client portal'}</Link>
            </div>
          </div>
          <PortretPole imie="Filip Śliwa" rola={pl ? 'Prezes AI SEO COMPANY' : 'CEO, AI SEO COMPANY'} />
        </div>
      </section>
      {children}
      <section className="om-sekcja om-sekcja--zasady">
        <div className="om-szer">
          {/* 5.11.2026 (PLAN-v2 6.24, SA-07): h2, bo zasady stoją bezpośrednio pod H1. */}
          <Zasady Tytul="h2" pozycje={zasady} />
        </div>
      </section>
    </>
  );
}
