// Wspólny układ stron treściowych poza /porownania (24.12.2026, rozszerzenia airSlate): strony usług
// tylko EN, /pozycjonowanie-stron-w-niemczech i /bledy-seo/[slug]. Ten sam wygląd i te same bloki co
// PorownanieLayout (Sekcja, tabele, FAQ, źródła, CTA, formularz), inne okruszki i schema.
// Komponent serwerowy: cała treść jest w HTML z serwera.
//
// Dane (strona): sciezka (klucz routingu), okruszek, rodzic? { href, pl, en }, tag, h1, ujawnienie?,
// zrodlaDanych?, answer (HTML), opis (schema), published, updated?, sections (jak w lib/porownania.js,
// plus obraz { src, w, h, alt, podpis } i seria { klucz, nazwa }), faqTytul, faq, sources, cta,
// usluga? { nazwa, typ, opis, obszar?, cenaOd? } -> JSON-LD Service zamiast Article.

import { Fragment } from 'react';
import { klasaH1 } from '@/lib/klasaH1';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import Breadcrumbs from '@/components/Breadcrumbs';
import Byline from '@/components/Byline';
import AnswerBox from '@/components/AnswerBox';
import ArticleSchema from '@/components/ArticleSchema';
import Zrodla from '@/components/Zrodla';
import AppleFaq from '@/components/service/AppleFaq';
import { BlokCta, Sekcja, Tabela } from '@/components/porownania/PorownanieLayout';
import { sekcjaBledu } from '@/components/porownania/RpBledy';
import { hash } from '@/lib/anchors';
import { LASTMOD, pierwszaPublikacja } from '@/lib/lastmod';
import styles from '@/components/porownania/porownania.module.css';
import Figura from '@/components/Figura';
import R12Hero from '@/components/R12Hero';
import R12Pytajnik from '@/components/R12Pytajnik';
import { R12Pakiety, R12Os } from '@/components/R12Tabele';
import przedmiotStrony from '@/components/R12Przedmiot';
import './lokalne/lokalne.css';
import './lokalne/StronaTresci.css';

const BASE = 'https://www.ai-seo-company.pl';

// Runda 9: układ sekcji według treści. Domyślnie nagłówek po lewej, treść po prawej. Ton (tło) i figura według id
// sekcji; „os” = lista numerowana jako duża pomarańczowa oś, „szeroka” = tabela na całą szerokość.
const UKLAD = {
  // /pozycjonowanie-stron-w-niemczech
  'rynek-niemiecki-w-liczbach': { ton: 'brzoskwinia' },
  'dlaczego-samo-tlumaczenie-nie-wystarcza': {},
  'krok-po-kroku': { ton: 'noc' },
  'wizytowka-google-w-niemczech': { ton: 'pomarancz', figura: 'mapa' },
  'kiedy-to-nie-ma-sensu': { ton: 'papier' },
  // /en/b2b-seo-agency
  'weekly-series': { ton: 'noc' },
  'how-b2b-search-differs': { klasa: 'r12-trzy' },
  'first-three-months': { ton: 'brzoskwinia', klasa: 'r12-os' },
  'pages-b2b-companies-need': { klasa: 'r12-mapa-stron' },
  'scope-and-price': { klasa: 'r12-pakiety' },
  'who-we-are-not-for': { ton: 'pomarancz', klasa: 'r12-dwa' },
  'compare-b2b-agencies': { klasa: 'r12-pytania' },
  // /en/seo-agency-poland
  'polish-search-market': { ton: 'brzoskwinia' },
  'translated-keywords': { ton: 'pomarancz', figura: 'mapa' },
  'what-we-do': { ton: 'noc' },
  'contact-and-language': { figura: 'rozmowa' },
  'when-not-needed': { ton: 'papier' },
  // /en/ai-visibility-tracking
  'what-we-measure': { ton: 'brzoskwinia' },
  'one-week': { ton: 'noc' },
  limits: { ton: 'papier', figura: 'lupa' },
  'how-to-start': { ton: 'pomarancz' },
};

const TABELE = { 'r12-pytania': R12Pytajnik, 'r12-pakiety': R12Pakiety, 'r12-os': R12Os };

// Ta sama budowa co <Sekcja>, tylko tabela w układzie z TABELE.
function SekcjaZTabela({ sekcja: s, Tabela }) {
  return (
    <div id={s.id} className={`${styles.karta} karta-tresci`} role="region" aria-labelledby={`${s.id}-naglowek`}>
      <div className="kolumna-tytul">
        <div className="section-tag"><span className="asterisk" aria-hidden="true">✳</span> {s.etykieta}</div>
        <h2 id={`${s.id}-naglowek`} className={styles.h2}>{s.h2}</h2>
      </div>
      <div className={styles.tresc} dangerouslySetInnerHTML={{ __html: s.html }} />
      <Tabela tabela={s.tabela} />
      {s.htmlPo && <div className={styles.tresc} dangerouslySetInnerHTML={{ __html: s.htmlPo }} />}
    </div>
  );
}

function SchemaUslugi({ u, url, en }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: u.nazwa,
    description: u.opis,
    serviceType: u.typ,
    url,
    inLanguage: en ? 'en' : 'pl',
    provider: { '@id': `${BASE}/#organization` },
    ...(u.obszar ? { areaServed: u.obszar.map((name) => ({ '@type': 'Country', name })) } : {}),
    ...(u.cenaOd ? {
      offers: {
        '@type': 'Offer',
        name: u.cenaOd.nazwa,
        priceCurrency: u.cenaOd.waluta,
        price: u.cenaOd.kwota,
        priceSpecification: { '@type': 'UnitPriceSpecification', priceCurrency: u.cenaOd.waluta, price: u.cenaOd.kwota, unitCode: 'MON', valueAddedTaxIncluded: false },
        availability: 'https://schema.org/InStock',
        url,
      },
    } : {}),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}

export default function StronaTresci({ strona: p, url, locale = 'pl' }) {
  const en = locale === 'en';
  const adres = `${BASE}${url}`;
  const data = LASTMOD[adres] ?? p.published;
  return (
    <main className={p.usluga ? 'tresc-2kol st-strona' : undefined} style={{ backgroundColor: 'var(--w-papier)', color: 'var(--w-tusz)', minHeight: '100vh', overflowX: p.usluga ? undefined : 'hidden' }}>
      <Header />
      <Breadcrumbs pl={p.okruszek} en={p.okruszek} {...(p.rodzic ? { parent: p.rodzic } : {})} />
      {p.usluga
        ? <SchemaUslugi u={p.usluga} url={adres} en={en} />
        : (
          <ArticleSchema
            type="Article"
            breadcrumb={null}
            locale={en ? 'en' : 'pl'}
            url={url}
            title={p.h1}
            description={p.opis}
            datePublished={pierwszaPublikacja(adres) ?? p.published}
            dateModified={data}
          />
        )}

      <article>
        {/* Strona usługi: hero jak na pozostałych stronach oferty (.hero-uklad, app/r7-uslugi.css): przycisk na pierwszym
            ekranie telefonu, od 1100 px „Krótka odpowiedź” w prawej kolumnie. */}
        {p.usluga ? (
          <R12Hero
            tag={p.tag}
            h1={p.h1}
            wstep={p.ujawnienie}
            przyciski={(
              <a href={hash('kontakt', locale)} className="hero-btn-primary" data-cta={`${p.dataCta}_hero`} {...(p.cta.plan ? { 'data-plan': p.cta.plan } : {})}>
                {p.ctaHero ?? p.cta.tekst}{' '}<span aria-hidden="true">→</span>
              </a>
            )}
            autor={<Byline sciezka={p.sciezka} data={data} takzeEn />}
            przedmiot={przedmiotStrony(p)}
            odpowiedz={(
              <>
                <AnswerBox {...(en ? { etykieta: 'Short answer' } : {})}>
                  <p className={styles.tresc} style={{ margin: 0 }} dangerouslySetInnerHTML={{ __html: p.answer }} />
                </AnswerBox>
                {p.zrodlaDanych && <p className="dane-nota">{p.zrodlaDanych}</p>}
              </>
            )}
          />
        ) : (
          <div className="container" style={{ maxWidth: 'var(--w-kolumna)', margin: '0 auto', paddingTop: 'clamp(0.75rem, 2.5vw, 1.75rem)', paddingBottom: '1.5rem' }}>
            <div className="section-tag" style={{ color: 'var(--w-pomarancz-tekst)', fontWeight: 500, fontSize: '0.875rem' }}>
              <span className="asterisk" style={{ color: 'var(--w-pomarancz)' }}>✳</span> {p.tag}
            </div>
            <h1 className={klasaH1(p.h1)} style={{ fontSize: 'var(--w-h1)', lineHeight: 1.08, fontWeight: 500, letterSpacing: '-0.04em', margin: '0.5rem 0 1rem', color: 'var(--w-tusz)' }}>
              {p.h1}
            </h1>
            {p.ujawnienie && (
              <p style={{ margin: '0 0 0.75rem', fontSize: 'var(--t-tekst)', lineHeight: 1.5, color: 'var(--w-tusz-2)' }}>{p.ujawnienie}</p>
            )}
            <Byline sciezka={p.sciezka} data={data} takzeEn style={{ margin: '0 0 1.25rem' }} />
            <AnswerBox {...(en ? { etykieta: 'Short answer' } : {})}>
              <p className={styles.tresc} style={{ margin: 0 }} dangerouslySetInnerHTML={{ __html: p.answer }} />
            </AnswerBox>
            {p.zrodlaDanych && <p className="dane-nota">{p.zrodlaDanych}</p>}
          </div>
        )}

        {/* Poradniki o błędach (bez p.usluga) zostają przy wąskiej kolumnie; pasy dostają tylko strony usług. */}
        {!p.usluga ? (
          <div className="container" style={{ maxWidth: 'var(--w-kolumna)', margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '1.5rem' }}>
            {p.sections.map((s) => {
              // Runda 13: na stronach błędów kroki, kod i dwa sposoby naprawy mają własny układ (RpBledy.jsx).
              const wlasna = p.sciezka?.startsWith('/bledy-seo/') && sekcjaBledu(s, p, <Tabela tabela={s.tabela} porownanie={p} />);
              return wlasna
                ? <Fragment key={s.id}>{wlasna}</Fragment>
                : <Sekcja key={s.id} sekcja={s} porownanie={p} locale={locale} />;
            })}
          </div>
        ) : (
        <div className="st-sekcje">
          {p.sections.map((s) => {
            const u = UKLAD[s.id] ?? (s.seria ? { ton: 'noc' } : {});
            const os = /<ol[\s>]/.test(s.html ?? '');
            const kolumny = [s.tabela, ...(s.h3 ?? []).map((h) => h.tabela)].map((t) => (t === 'glowna' ? p.columns : t?.columns)?.length ?? 0);
            const szeroka = Boolean(s.seria || s.obraz || Math.max(0, ...kolumny) > 3);
            return (
              <div key={s.id} className={['st-pas', `st-pas--${u.ton ?? 'bialy'}`, u.ton === 'noc' && 'w-ciemne', os && 'st-pas--os', szeroka && 'st-pas--szeroka', u.figura && 'st-pas--figura', u.klasa].filter(Boolean).join(' ')}>
                <div className="container">
                  {u.figura && <div className="st-figura"><Figura nazwa={u.figura} motyw={u.ton} /></div>}
                  {TABELE[u.klasa] && s.tabela?.rows
                    ? <SekcjaZTabela sekcja={s} Tabela={TABELE[u.klasa]} />
                    : <Sekcja sekcja={s} porownanie={p} locale={locale} />}
                </div>
              </div>
            );
          })}
        </div>
        )}
      </article>

      <AppleFaq waska={!p.usluga} faqData={p.faq} title={p.faqTytul} sectionId={en ? 'faq' : 'pytania'} />

      <div className="container" style={{ maxWidth: 'var(--w-kolumna)', margin: '0 auto' }}>
        <Zrodla zrodla={p.sources} en={en} />
      </div>

      <BlokCta cta={p.cta} dataCta={`${p.dataCta}_cta`} locale={locale} />
      <Contact isMainContent />
      <Footer />
    </main>
  );
}
