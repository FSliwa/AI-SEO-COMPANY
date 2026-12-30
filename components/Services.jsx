'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Reveal, RevealStagger, RevealItem } from './ScrollReveal';
import { sectionId } from '@/lib/anchors';
import { Link } from '@/i18n/routing';
import { WSTEP_OFERTY } from '@/lib/wstepOferty';
import Dwuton from './Dwuton';
import Zwijka from './Zwijka';
import Figura from './Figura';

export default function Services() {
  const lang = useLocale();
  const t = useTranslations('services');

  // Filary idą w parze z blokami akapitu wstępnego (2 + 2 + reszta zdań).
  const pillarsCount = 3;
  const pillars = Array.from({ length: pillarsCount }).map((_, i) => ({
    num: t(`pillars.${i}.num`),
    title: t(`pillars.${i}.title`),
    desc: t(`pillars.${i}.desc`)
  }));

  // Zdania akapitu wstępnego (podział po kropce i spacji), grupy 2 + 2 + reszta.
  const zdaniaWstepu = WSTEP_OFERTY[lang === 'en' ? 'en' : 'pl'].split(/(?<=\.)\s+/);
  const blokiWstepu = [zdaniaWstepu.slice(0, 2), zdaniaWstepu.slice(2, 4), zdaniaWstepu.slice(4)].filter((b) => b.length);

  return (
    <section className="services cursor-light" id={sectionId('uslugi', lang)}>
      <div className="container" data-header-box="">
        <Reveal className="section-header">
          <div className="section-tag" style={{ color: 'var(--color-primary)' }}>
            <span className="asterisk" style={{ color: 'var(--color-primary)' }}>✳</span> {t('tag')}
          </div>
          <h2><Dwuton tekst={t('title')} /></h2>
          <p>{t('subtitle')}</p>
        </Reveal>

        {/* Szczegółowe kolumny usług (bez dolnych ilustracji; 4 równe kolumny w PL, 3 w EN) */}
        <RevealStagger className="services-grid">
          {/* Kolejność według tego, po co ktoś tu przyszedł: SEO, widoczność w AI, strona, marka (24.12.2026). */}
          {/* SEO */}
          <RevealItem className="service-card z-figura" data-motyw="pomarancz">
            <div className="karta-figura uslugi-figura"><Figura nazwa="wzrost" /></div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '1rem 0' }}>{lang === 'pl' ? 'Optymalizacja i marketing wzrostu' : 'Growth Marketing & Search Optimization'}</h3>
            <p>{lang === 'pl'
              ? 'Skuteczne pozycjonowanie stron, seo lokalne w Warszawie i całej Polsce, techniczna optymalizacja SEO oraz poprawa konwersji (CRO) napędzająca stabilny ruch z Google.'
              : <>High-impact search engine positioning, local <span style={{ fontWeight: 'bold' }}>SEO services</span>, and technical <span style={{ fontWeight: 'bold' }}>SEO optimization service</span> driving stable growth. We are recognized among top <strong>search engine optimization companies</strong>.</>
            }</p>
            <ul className="service-features">
              {lang === 'pl' ? (
                <>
                  <li>Audyt SEO i analiza konkurencji</li>
                  <li>Content marketing & optymalizacja techniczna</li>
                  <li>Monitorowanie widoczności i konwersji</li>
                </>
              ) : (
                <>
                  <li>SEO audit & competitor analysis</li>
                  <li>Content in marketing & technical SEO</li>
                  <li>Visibility & conversion tracking</li>
                </>
              )}
            </ul>
          </RevealItem>

          {/* AI (PL): Pozycjonowanie w AI (GEO) - pełnoprawna czwarta kolumna w tej samej siatce */}
          {lang === 'pl' && (
            <RevealItem className="service-card service-card--geo z-figura" data-motyw="brzoskwinia">
              <div className="karta-figura uslugi-figura"><Figura nazwa="rozmowa" /></div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '1rem 0' }}>Pozycjonowanie w AI (GEO)</h3>
              <p>Klienci coraz częściej pytają ChatGPT i Gemini, jaką firmę wybrać. Mierzymy, czy modele wymieniają Twoją markę w odpowiedziach na pytania Twoich klientów, i poprawiamy strony, z których korzystają. Pomiar co tydzień w panelu.</p>
              <div className="service-geo-footer">
                <Link href="/pozycjonowanie-w-ai" className="service-geo-link">
                  <span>Zobacz, jak działa pozycjonowanie w{'\u00A0'}AI</span>
                  <span className="service-geo-arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </RevealItem>
          )}
          {/* Strony */}
          <RevealItem className="service-card z-figura">
            <div className="karta-figura uslugi-figura"><Figura nazwa="okno" /></div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '1rem 0' }}>{lang === 'pl' ? 'Projektowanie stron i sklepów internetowych' : <>Web Design &amp; <span style={{ whiteSpace: 'nowrap' }}>E-Commerce</span> Development</>}</h3>
            <p>{lang === 'pl'
              ? 'Tworzymy responsywne, niezwykle szybkie strony internetowe (UX/UI), zoptymalizowane pod najwyższe współczynniki konwersji i estetykę premium.'
              : 'As a full-service marketing agency, we engineer responsive, high-speed websites (UX/UI), optimized for top conversion rates and premium aesthetic appeal.'
            }</p>
            <ul className="service-features">
              {lang === 'pl' ? (
                <>
                  <li>Makiety UX/UI w Figma</li>
                  <li>Programowanie (Next.js & React)</li>
                  <li>Integracje z CRM i systemami płatności</li>
                </>
              ) : (
                <>
                  <li>UX/UI Wireframes in Figma</li>
                  <li>Development (Next.js & React)</li>
                  <li>CRM & payment system integrations</li>
                </>
              )}
            </ul>
          </RevealItem>

          {/* Marka */}
          <RevealItem className="service-card z-figura">
            <div className="karta-figura uslugi-figura"><Figura nazwa="marka" /></div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '1rem 0' }}>{lang === 'pl' ? 'Strategia i identyfikacja marki' : 'Brand Strategy & Visual Identity'}</h3>
            <p>{lang === 'pl'
              ? 'Projektujemy spójną tożsamość wizualną: logo, system kolorystyczny, typografię oraz kompletną księgę znaku dostosowaną do wymagań cyfrowych.'
              : <>We design the part <strong>search engine optimisation agencies</strong> usually outsource: cohesive visual identities - logo systems, color palettes, typography, and comprehensive digital brand guidelines.</>
            }</p>
            <ul className="service-features">
              {lang === 'pl' ? (
                <>
                  <li>Projektowanie logo & sygnetu</li>
                  <li>Brand guidelines & styleguide</li>
                  <li>Materiały marketingowe i social media</li>
                </>
              ) : (
                <>
                  <li>Logo & mark system design</li>
                  <li>Brand guidelines & styleguide</li>
                  <li>Marketing assets & social media</li>
                </>
              )}
            </ul>
          </RevealItem>

        </RevealStagger>

        {/* Trzy filary: nazwa i opis filaru razem ze zdaniami wstępu (WSTEP_OFERTY). Wcześniej to samo
            zajmowało dwa osobne rzędy nad kartami i 1,8 tys. px na telefonie (24.12.2026). Pierwsze zdanie
            bloku to wyróżnienie (span, nie strong - CLAUDE.md). */}
        <div className="oferta-filary">
          {pillars.map((pillar, idx) => (
            <Zwijka
              key={pillar.num}
              className="oferta-filar"
              naglowek={(
                <span className="oferta-filar-glowa">
                  <span className="oferta-filar-tytul">{pillar.title}</span>
                </span>
              )}
            >
              <p className="oferta-filar-opis">{pillar.desc}</p>
              {blokiWstepu[idx] && (
                <p className="oferta-wstep">
                  <span className="oferta-wstep-wyroznienie">{blokiWstepu[idx][0]}</span>{' '}
                  {blokiWstepu[idx].slice(1).join(' ')}
                </p>
              )}
            </Zwijka>
          ))}
        </div>
      </div>
    </section>
  );
}
