import Image from 'next/image';
import { klasaH1 } from '@/lib/klasaH1';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import Breadcrumbs from '@/components/Breadcrumbs';
import Byline from '@/components/Byline';
import AnswerBox from '@/components/AnswerBox';
import CompareTable from '@/components/CompareTable';
import ChecklistForm from '@/components/ChecklistForm';
import Zrodla from '@/components/Zrodla';
import AppleFaq from '@/components/service/AppleFaq';
import SeriaTygodniowaGsc from '@/components/SeriaTygodniowaGsc';
import ComparisonSchema from '@/components/porownania/ComparisonSchema';
import { Link } from '@/i18n/routing';
import { hash } from '@/lib/anchors';
import Naprzeciw from './Naprzeciw';
import { maKwoty, rozbierzListe, RpKoszt, RpRaporty, RpSprawdz, RpUmowa } from './RpSekcje';
import styles from './porownania.module.css';

// 9.11.2026: prop locale ('pl' | 'en'): dane EN z lib/porownania.en.js, ten sam układ.
// Wspólny układ stron /porownania/[slug] (5.11.2026; PLAN-v2 7 SIL, 6.0, CB-08, CB-15).
// Komponent serwerowy: treść (HTML z lib/porownania.js) jest w HTML z serwera, bez animacji
// wejścia (bez Reveal), więc boty i czytniki widzą ją od razu, a LCP nie czeka na JS.
// Kolejność: Header › okruszki (3 poziomy) › H1 › Byline › Krótka odpowiedź › sekcje H2/H3
// z tabelami (<caption>) › FAQ (FAQPage) › Źródła › CTA do #kontakt (data-plan) › formularz
// <Contact isMainContent /> › Footer. Bez formularza generate_lead z page_type=porownanie nie
// wystąpi (CB-15). Sekcje to <div>, nie <section>: globals.css daje każdemu <section> 5,5 rem
// odstępu z !important.


function Html({ html, className = styles.tresc }) {
  if (!html) return null;
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

function Tabela({ tabela, porownanie: p }) {
  if (!tabela) return null;
  if (tabela === 'glowna') {
    return <CompareTable id={p.tableId} caption={p.tableCaption} columns={p.columns} rows={p.rows} przypis={p.tablePrzypis} />;
  }
  return <CompareTable id={tabela.id} caption={tabela.caption} columns={tabela.columns} rows={tabela.rows} przypis={tabela.przypis} minWidth={tabela.minWidth} />;
}

// obraz { src, w, h, alt, podpis } i seria { klucz, nazwa } (24.12.2026): zrzut ekranu i wykres tygodni z GSC.
function Obraz({ obraz: o }) {
  if (!o) return null;
  return (
    <figure style={{ margin: '1.25rem 0 0' }}>
      <Image src={o.src} alt={o.alt} width={o.w} height={o.h} sizes="(min-width: 1921px) 1944px, (max-width: 1340px) 92vw, 1296px" style={{ width: '100%', height: 'auto', borderRadius: '0.75rem', }} />
      {o.podpis && <figcaption className={styles.uwaga}>{o.podpis}</figcaption>}
    </figure>
  );
}

export { Tabela };

// Runda 13: sekcje z własnym przedmiotem (RpSekcje.jsx). Reszta idzie przez zwykłą <Sekcja>.
function sekcjaPorownania(s, p, locale) {
  const czesci = rozbierzListe(s.html);
  if (/^umowa(-i-dostep)?$/.test(s.id) && czesci) {
    return (
      <RpUmowa key={s.id} sekcja={s} czesci={czesci} locale={locale} dodatki={(
        <>
          {s.uwaga && <p className={styles.uwaga}>{s.uwaga}</p>}
          {s.checklista && (
            <div className="porown-checklista">
              <p className="porown-checklista-tytul">{s.checklista.naglowek}</p>
              <ChecklistForm plan={s.checklista.plan} idPrefiks={s.checklista.idPrefiks} />
            </div>
          )}
        </>
      )} />
    );
  }
  if (s.id === 'raporty-i-konta') return <RpRaporty key={s.id} sekcja={s} locale={locale} />;
  if (maKwoty(s.id)) return <RpKoszt key={s.id} sekcja={s} locale={locale} />;
  if (s.id === 'jak-sprawdzic-agencje' && czesci) return <RpSprawdz key={s.id} sekcja={s} czesci={czesci} locale={locale} />;
  return null;
}

export function Sekcja({ sekcja: s, porownanie: p, locale = 'pl', klasa = '' }) {
  const naglowekId = `${s.id}-naglowek`;
  // Strony o błędach (/bledy-seo): odsetek z treści rozdziału „Jak często to widzimy” powtórzony dużą liczbą
  // z paskiem. Ozdoba (aria-hidden), liczba pochodzi z tego samego akapitu.
  const odsetek = s.id === 'jak-czesto' ? /(\d{1,3}(?:[.,]\d+)?)\s?%/.exec(s.html || '')?.[1] : null;
  return (
    <div id={s.id} className={`${styles.karta} karta-tresci${klasa}`} role="region" aria-labelledby={naglowekId}>
      {/* etykieta: tylko strony usług z StronaTresci (pole w danych sekcji); porównania i artykuły mają sam H2. */}
      {s.etykieta ? (
        <div className="kolumna-tytul">
          <div className="section-tag"><span className="asterisk" aria-hidden="true">✳</span> {s.etykieta}</div>
          <h2 id={naglowekId} className={styles.h2}>{s.h2}</h2>
        </div>
      ) : <h2 id={naglowekId} className={styles.h2}>{s.h2}</h2>}
      {odsetek && (
        <div className="wielki-odsetek" aria-hidden="true" data-w-oknie="">
          <span className="wielki-odsetek-liczba">{odsetek}%</span>
          <span className="wielki-odsetek-tor"><span style={{ '--v': Number(odsetek.replace(',', '.')) / 100 }} /></span>
        </div>
      )}
      <Html html={s.html} />
      {s.seria && <div style={{ marginTop: '1.25rem' }}><SeriaTygodniowaGsc seria={s.seria.dane} en={locale === 'en'} klientNazwa={s.seria.nazwa} /></div>}
      <Tabela tabela={s.tabela} porownanie={p} />
      <Html html={s.htmlPo} />
      <Obraz obraz={s.obraz} />
      {s.uwaga && <p className={styles.uwaga}>{s.uwaga}</p>}
      {s.checklista && (
        <div className="porown-checklista">
          <p className="porown-checklista-tytul">{s.checklista.naglowek}</p>
          <ChecklistForm plan={s.checklista.plan} idPrefiks={s.checklista.idPrefiks} />
        </div>
      )}
      {(s.h3 || []).map((h) => (
        <div key={h.id}>
          <h3 id={h.id} className={styles.h3}>{h.h3}</h3>
          <Html html={h.html} />
          <Tabela tabela={h.tabela} porownanie={p} />
          <Html html={h.htmlPo} />
        </div>
      ))}
    </div>
  );
}

// Karta zamykająca (runda 7, 25.12.2026). Etykietą linku jest całe zdanie z danych (cta.tekst), więc zamiast
// pigułki z trzema wierszami tekstu jest wiersz: zdanie po lewej, pomarańczowa strzałka po prawej. Cały wiersz
// to jeden link (tekst kotwicy bez zmian), dodatkowe linki stoją pod kreską. Wygląd: .cta-karta w app/r7-tresc.css.
export function BlokCta({ cta, dataCta, locale = 'pl' }) {
  // cta.href: link główny prowadzi do narzędzia (np. darmowy audyt), bez niego do formularza.
  const cel = cta.href ?? hash('kontakt', locale);
  const wiersz = {
    className: 'cta-wiersz',
    'data-cta': dataCta,
    ...(cta.plan && !cta.href ? { 'data-plan': cta.plan } : {}),
  };
  // Runda 12: na porównaniach karta ma przedmiot z treści (dwie oferty obok siebie) i cała jest polem dotyku.
  const porownania = String(dataCta).startsWith('porownan');
  const srodek = (
    <>
      <span className="cta-wiersz-tekst">{cta.tekst}</span>
      {porownania && (
        <svg className="r12-oferty" viewBox="0 0 200 140" width="200" height="140" aria-hidden="true" focusable="false">
          <g className="r12-oferta r12-oferta--1">
            <rect x="22" y="14" width="76" height="108" rx="14" fill="#FBE6DD" />
            <path d="M38 40h44M38 58h44M38 76h28" stroke="#111111" strokeWidth="7" strokeLinecap="round" />
          </g>
          <g className="r12-oferta r12-oferta--2">
            <rect x="102" y="14" width="76" height="108" rx="14" fill="#E1532C" />
            <path d="M118 40h44M118 58h44M118 76h44M118 100l8 8 16-18" stroke="#111111" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        </svg>
      )}
      <span className="cta-wiersz-strzalka" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="13 6 19 12 13 18"></polyline>
        </svg>
      </span>
    </>
  );
  return (
    <div className="container cta-kontener" style={{ maxWidth: 'var(--w-kolumna)', margin: '0 auto' }}>
      <div className={porownania ? 'cta-karta r12-karta' : 'cta-karta'}>
        {cta.href ? <Link href={cel} {...wiersz}>{srodek}</Link> : <a href={cel} {...wiersz}>{srodek}</a>}
        {cta.linki && cta.linki.length > 0 && (
          <div className="cta-linki">
            {cta.linki.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.tekst}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PorownanieLayout({ porownanie: p, locale = 'pl' }) {
  const en = locale === 'en';
  // Dwie sąsiednie sekcje „Kiedy wybrać …” stoją obok siebie jako dwa pola (runda 12).
  const kiedy = p.sections.map((s) => /^(kiedy|when)-/.test(s.id));
  const wybor = (i) => {
    if (kiedy[i] && kiedy[i + 1] && !kiedy[i - 1] && !kiedy[i + 2]) return ' r12-wybor r12-wybor--1';
    if (kiedy[i] && kiedy[i - 1] && !kiedy[i - 2] && !kiedy[i + 1]) return ' r12-wybor r12-wybor--2';
    return '';
  };
  return (
    <main className="porown-strona" style={{ backgroundColor: 'var(--w-papier)', color: 'var(--w-tusz)', minHeight: '100vh' }}>
      <Header />
      <Breadcrumbs pl={p.okruszek} en={p.okruszek} parent={{ href: '/porownania', pl: 'Porównania', en: 'Comparisons' }} />
      <ComparisonSchema porownanie={p} locale={locale} />

      <article>
        <div className="container" style={{ maxWidth: 'var(--w-kolumna)', margin: '0 auto', paddingTop: 'clamp(0.75rem, 2.5vw, 1.75rem)', paddingBottom: '1.5rem' }}>
          <div className="section-tag">{p.tag}</div>
          <h1 className={klasaH1(p.h1)} style={{ fontSize: 'var(--w-h1)', lineHeight: 1.08, fontWeight: 500, letterSpacing: '-0.04em', margin: '0.5rem 0 1rem', color: 'var(--w-tusz)' }}>
            {p.h1}
          </h1>
          {p.ujawnienie && (
            <p style={{ margin: '0 0 0.75rem', fontSize: 'var(--t-tekst)', lineHeight: 1.5, color: 'var(--w-tusz-2)' }}>{p.ujawnienie}</p>
          )}
          <Byline sciezka={`/porownania/${p.slug}`} data={p.updated} takzeEn style={{ margin: '0 0 1.25rem' }} />
          <AnswerBox {...(en ? { etykieta: 'Short answer' } : {})}>
            <p className={styles.tresc} style={{ margin: 0 }} dangerouslySetInnerHTML={{ __html: p.answer }} />
          </AnswerBox>
          {/* Skąd dane: pod odpowiedzią, żeby na telefonie odpowiedź była wyżej (.dane-nota w app/r7-tresc.css). */}
          {p.zrodlaDanych && <p className="dane-nota">{p.zrodlaDanych}</p>}
        </div>

        <Naprzeciw porownanie={p} />

        <div className="container porown-sekcje" style={{ maxWidth: 'var(--w-kolumna)', margin: '0 auto' }}>
          {p.sections.map((s, i) => sekcjaPorownania(s, p, locale)
            ?? <Sekcja key={s.id} sekcja={s} porownanie={p} klasa={wybor(i)} />)}
        </div>
      </article>

      <AppleFaq waska faqData={p.faq} title={p.faqTytul} sectionId="pytania" />

      <div className="container" style={{ maxWidth: 'var(--w-kolumna)', margin: '0 auto' }}>
        <Zrodla zrodla={p.sources} en={en} />
      </div>

      <BlokCta cta={p.cta} dataCta="porownanie_cta" locale={locale} />
      <Contact isMainContent />
      <Footer />
    </main>
  );
}
