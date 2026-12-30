'use client';

// Pakiet P3 - Fala 3 (24.11.2026): Wspolny komponent kliencki PL i EN dla 4 glebokich stron branzowych
// (/seo-dla-firm-budowlanych, /seo-dla-firm-produkcyjnych-b2b, /seo-dla-restauracji-i-gastronomii,
// /seo-dla-firm-szkoleniowych-i-iso). Header, Breadcrumbs i Footer renderuje page.js (wzorzec MazowszeClient.jsx).

import { Fragment } from 'react';
import { useLocale } from 'next-intl';
import Contact from '@/components/Contact';
import AppleFaq from '@/components/service/AppleFaq';
import AnswerBox from '@/components/AnswerBox';
import Byline from '@/components/Byline';
import CompareTable from '@/components/CompareTable';
import Zrodla from '@/components/Zrodla';
import { Reveal } from '@/components/ScrollReveal';
import SeriaTygodniowaGsc from '@/components/SeriaTygodniowaGsc';
import NextLink from 'next/link';
import { Link } from '@/i18n/routing';
import { hash } from '@/lib/anchors';
import { hrefJesliOpublikowana } from '@/lib/publikacja';
import { BIURO } from '@/lib/firma';
import { BRANZE_SEO } from '@/lib/branzeSeo';
import { glownyKpi } from '@/lib/glownyKpi';
import Wiersze from '@/components/Wiersze';
import { Pas, Glowa, Liczby, FIGURY_BRANZ } from '@/components/lokalne/Klocki';

const kontener = { maxWidth: 'var(--w-kolumna)', margin: '0 auto' };

export default function BranzaSeoClient({ kluczBranzy }) {
  const lang = useLocale();
  const en = lang === 'en';
  const kontakt = hash('kontakt', lang);
  const d = BRANZE_SEO[kluczBranzy];
  if (!d) return null;

  const t = en ? d.en : d.pl;
  const narzedziaAktywne = d.powiazaneNarz.filter((n) => hrefJesliOpublikowana(n.href));
  const uslugiAktywne = d.powiazaneUslugi.filter((u) => hrefJesliOpublikowana(u.href));
  const hrefCennik = hrefJesliOpublikowana('/cennik-pozycjonowania');
  const hrefKalkulator = hrefJesliOpublikowana('/narzedzia/kalkulator-strat-seo');

  return (
    <main className="subpage-main lb-main" style={{ backgroundColor: 'var(--w-papier)', color: 'var(--w-tusz)', minHeight: '100vh' }}>
      <section style={{ paddingTop: 'clamp(136px, 14vw, 166px)', paddingBottom: '2rem' }}>
        <div className="container" style={kontener}>
          {/* Runda 8: jeden układ hero do lewej (.hero-uklad w app/r7-uslugi.css); kolejność w kodzie = kolejność na telefonie i komputerze. */}
          <Reveal className="hero-2kol hero-uklad">
            <div className="section-tag">{t.tag}</div>
            <h1>{t.h1}</h1>
            <div className="hero-cta-row" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', margin: '0 0 1.75rem' }}>
              <a href={kontakt} className="hero-btn-primary" data-cta={`branza_${d.klucz}_hero`} data-plan="standard">
                {t.ctaPrimary}{' '}<span aria-hidden="true">→</span>
              </a>
              <a href={en ? '#verified-results' : '#wyniki-gsc'} className="hero-btn-secondary" data-cta={`branza_${d.klucz}_gsc`}>
                {t.ctaSecondary}
              </a>
            </div>
            <p className="hero-dowod lb-dowod">
              <span aria-hidden="true">GSC</span> <span>{t.gscBadge}</span>
            </p>
            <Byline sciezka={d.sciezka} takzeEn />
            <div className="hero-bok">
              <AnswerBox etykieta={en ? 'Short answer' : undefined}>
                {t.answerBox}
              </AnswerBox>
            </div>
          </Reveal>
        </div>
      </section>

      <Pas id={en ? 'pillars' : 'filary-strategii'}>
        <Glowa tag={en ? 'Strategy' : 'Strategia'} tytul={t.filaryTytul}>
          <p>{t.filaryWstep}</p>
        </Glowa>
        <Wiersze
          pozycje={t.filary.map((f, i) => ({
            figura: FIGURY_BRANZ[d.klucz]?.[i],
            tytul: f.tytul,
            tresc: (
              <>
                <p><strong>{f.nr}</strong></p>
                <p>{f.opis}</p>
                {f.dostarczenie && <ul className="lb-lista-dost">{f.dostarczenie.map((el) => <li key={el}>{el}</li>)}</ul>}
              </>
            ),
          }))}
        />
      </Pas>

      <Pas ton="noc" id={en ? 'verified-results' : 'wyniki-gsc'}>
        <Glowa
          tag={t.caseStudy.kicker}
          tytul={String(t.caseStudy.tytul).split(/(\(sc-domain:[\w.-]+\w\):?)/).map((c, i) => (i % 2 ? <span key={c} style={{ whiteSpace: 'nowrap' }}>{c}</span> : c))}
        >
          <p>{t.caseStudy.opis}</p>
        </Glowa>
        <Liczby kpis={t.caseStudy.kpis} glowny={glownyKpi(t.caseStudy.kpis)} />
        <h3 className="lb-podtytul">{t.caseStudy.wykresTytul}</h3>
        <SeriaTygodniowaGsc seria={d.gscSeria} en={en} klientNazwa={d.gscMetryki.nazwa} />
      </Pas>

      <Pas ton="bialy">
        <CompareTable
          id={`tabela-gsc-${d.klucz}`}
          caption={en
            ? `Verified Google Search Console milestones: ${d.gscMetryki.nazwa} (${d.gscMetryki.url})`
            : `Kluczowe punkty pomiarowe w Google Search Console: ${d.gscMetryki.nazwa} (${d.gscMetryki.url})`}
          columns={t.caseStudy.kolumny}
          rows={t.caseStudy.etapy}
          przypis={t.caseStudy.przypis}
        />
      </Pas>

      <Pas ton="brzoskwinia" id={en ? 'comparison' : 'porownanie-kanalow'}>
        <Glowa tag={en ? 'Channel comparison' : 'Porównanie kanałów'} tytul={t.porownanie.tytul}>
          <p>{t.porownanie.wstep}</p>
        </Glowa>
        <CompareTable
          id={`tabela-porownanie-${d.klucz}`}
          caption={t.porownanie.caption}
          columns={t.porownanie.kolumny}
          rows={t.porownanie.wiersze}
          przypis={t.porownanie.przypis}
        />
        {(narzedziaAktywne.length > 0 || uslugiAktywne.length > 0) && (
          <div className="kolumny-tekstu">
            {narzedziaAktywne.length > 0 && (
              <div>
                <p>
                  <strong>{en ? 'Test your website free before booking a call:' : 'Sprawdź swoją stronę za darmo przed rozmową:'}</strong>{' '}
                  {en ? 'run a live check in our ' : 'przetestuj swój obecny serwis w '}
                  {narzedziaAktywne.map((n, idx) => (
                    <Fragment key={n.href}>
                      {idx > 0 && (idx === narzedziaAktywne.length - 1 ? (en ? ' or ' : ' lub ') : ', ')}
                      <Link href={n.href}>{en ? n.en : n.pl}</Link>
                    </Fragment>
                  ))}
                  .
                </p>
              </div>
            )}
            {uslugiAktywne.length > 0 && (
              <div>
                <p>
                  <strong>{en ? `Related services from our Warsaw team (${BIURO.ulica}):` : `Powiązane usługi naszego zespołu (${BIURO.ulica}):`}</strong>{' '}
                  {uslugiAktywne.map((u, idx) => (
                    <Fragment key={u.href}>
                      {idx > 0 && (idx === uslugiAktywne.length - 1 ? (en ? ' and ' : ' oraz ') : ', ')}
                      <Link href={u.href}>{en ? u.en : u.pl}</Link>
                    </Fragment>
                  ))}
                  .
                </p>
              </div>
            )}
          </div>
        )}
      </Pas>

      <Pas id={en ? 'pricing' : 'cennik'}>
        <div className="lb-bok">
          <div className="lb-bok-glowa">
            <div className="section-tag">{en ? 'Pricing' : 'Cennik'}</div>
            <h2 className={/[?!.]$/.test(t.cennik.tytul) ? undefined : 'w-kropka'}>{t.cennik.tytul}</h2>
            <p className="lb-tekst" style={{ marginTop: '1.5rem' }}>{t.cennik.wstep}</p>
          </div>
          <div>
            <CompareTable
              id={`tabela-cennik-${d.klucz}`}
              caption={t.cennik.caption}
              columns={en
                ? [
                    { key: 'opcja', label: 'Service / Plan' },
                    { key: 'kwota', label: 'Net price' },
                    { key: 'umowa', label: 'Contract term' },
                    { key: 'zakres', label: 'Included vertical scope' },
                  ]
                : [
                    { key: 'opcja', label: 'Usługa / Pakiet' },
                    { key: 'kwota', label: 'Cena netto' },
                    { key: 'umowa', label: 'Warunki umowy' },
                    { key: 'zakres', label: 'Zakres prac w Twojej branży' },
                  ]}
              rows={t.cennik.wiersze}
              przypis={t.cennik.przypis}
            />
            {(hrefCennik || hrefKalkulator) && (
              <p className="lb-tekst">
                {en ? (
                  <>
                    Compare all package deliverables side-by-side on our{' '}
                    {hrefCennik ? <Link href="/cennik-pozycjonowania">SEO pricing page</Link> : 'SEO pricing page'}
                    {hrefKalkulator && <>, or estimate your monthly payback timeline in our <Link href="/narzedzia/kalkulator-strat-seo">SEO ROI &amp; loss calculator</Link></>}.
                    {d.sciezka === '/seo-dla-firm-produkcyjnych-b2b' && <> For other B2B industries, see our <NextLink href="/en/b2b-seo-agency">B2B SEO agency</NextLink> page.</>}
                  </>
                ) : (
                  <>
                    Pełne porównanie pakietów sprawdzisz na stronie{' '}
                    {hrefCennik ? <Link href="/cennik-pozycjonowania">cennik pozycjonowania</Link> : 'cennik pozycjonowania'}
                    {hrefKalkulator && <>, a orientacyjny miesiąc zwrotu z inwestycji wyliczysz w <Link href="/narzedzia/kalkulator-strat-seo">kalkulatorze strat i zwrotu z SEO</Link></>}.
                    {d.sciezka === '/seo-dla-firm-produkcyjnych-b2b' && <> Eksportujesz? Zobacz <Link href="/pozycjonowanie-stron-w-niemczech">pozycjonowanie stron w Niemczech</Link>.</>}
                  </>
                )}
              </p>
            )}
          </div>
        </div>
      </Pas>

      <AppleFaq
        faqData={t.faq}
        title={t.faqTytul}
        sectionId={en ? 'faq' : 'pytania'}
      />

      <section>
        <div className="container" style={kontener}>
          <Zrodla zrodla={t.zrodla} en={en} />
        </div>
      </section>

      <Contact />
    </main>
  );
}
