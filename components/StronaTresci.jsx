// Wspólny układ stron treściowych poza /porownania (24.12.2026, rozszerzenia airSlate): strony usług
// tylko EN, /pozycjonowanie-stron-w-niemczech i /bledy-seo/[slug]. Ten sam wygląd i te same bloki co
// PorownanieLayout (Sekcja, tabele, FAQ, źródła, CTA, formularz), inne okruszki i schema.
// Komponent serwerowy: cała treść jest w HTML z serwera.
//
// Dane (strona): sciezka (klucz routingu), okruszek, rodzic? { href, pl, en }, tag, h1, ujawnienie?,
// zrodlaDanych?, answer (HTML), opis (schema), published, updated?, sections (jak w lib/porownania.js,
// plus obraz { src, w, h, alt, podpis } i seria { klucz, nazwa }), faqTytul, faq, sources, cta,
// usluga? { nazwa, typ, opis, obszar?, cenaOd? } -> JSON-LD Service zamiast Article.

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import Breadcrumbs from '@/components/Breadcrumbs';
import Byline from '@/components/Byline';
import AnswerBox from '@/components/AnswerBox';
import ArticleSchema from '@/components/ArticleSchema';
import Zrodla from '@/components/Zrodla';
import AppleFaq from '@/components/service/AppleFaq';
import { BlokCta, Sekcja } from '@/components/porownania/PorownanieLayout';
import { hash } from '@/lib/anchors';
import { LASTMOD, pierwszaPublikacja } from '@/lib/lastmod';
import styles from '@/components/porownania/porownania.module.css';

const BASE = 'https://www.ai-seo-company.pl';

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
    <main style={{ backgroundColor: 'var(--w-papier)', color: 'var(--w-tusz)', minHeight: '100vh', overflowX: 'hidden' }}>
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
        <div className="container" style={{ maxWidth: '860px', margin: '0 auto', paddingTop: 'clamp(0.75rem, 2.5vw, 1.75rem)', paddingBottom: '1.5rem' }}>
          <div className="section-tag" style={{ color: 'var(--w-pomarancz-tekst)', fontFamily: 'var(--w-mono)', fontWeight: 500, fontSize: '0.82rem', letterSpacing: '0.14em' }}>
            <span className="asterisk" style={{ color: 'var(--w-pomarancz)' }}>✳</span> {p.tag}
          </div>
          <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3.25rem)', lineHeight: 1.08, fontWeight: 500, letterSpacing: '-0.04em', margin: '0.5rem 0 1rem', color: 'var(--w-tusz)' }}>
            {p.h1}
          </h1>
          {p.ujawnienie && (
            <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.5, color: 'var(--w-tusz-2)' }}>{p.ujawnienie}</p>
          )}
          <Byline sciezka={p.sciezka} data={data} takzeEn style={{ margin: '0 0 0.25rem' }} />
          {p.zrodlaDanych && <p style={{ margin: '0 0 1.5rem', fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--w-tusz-2)' }}>{p.zrodlaDanych}</p>}
          <AnswerBox {...(en ? { etykieta: 'Short answer' } : {})}>
            <p className={styles.tresc} style={{ margin: 0 }} dangerouslySetInnerHTML={{ __html: p.answer }} />
          </AnswerBox>
          {p.usluga && (
            <p style={{ margin: '1.5rem 0 0' }}>
              <a href={hash('kontakt', locale)} className="btn btn-primary" data-cta={`${p.dataCta}_hero`} {...(p.cta.plan ? { 'data-plan': p.cta.plan } : {})}>
                {p.ctaHero ?? p.cta.tekst}
              </a>
            </p>
          )}
        </div>

        <div className="container" style={{ maxWidth: '860px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '1.5rem' }}>
          {p.sections.map((s) => (
            <Sekcja key={s.id} sekcja={s} porownanie={p} locale={locale} />
          ))}
        </div>
      </article>

      <AppleFaq faqData={p.faq} title={p.faqTytul} sectionId={en ? 'faq' : 'pytania'} />

      <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
        <Zrodla zrodla={p.sources} en={en} />
      </div>

      <BlokCta cta={p.cta} dataCta={`${p.dataCta}_cta`} locale={locale} />
      <Contact isMainContent />
      <Footer />
    </main>
  );
}
