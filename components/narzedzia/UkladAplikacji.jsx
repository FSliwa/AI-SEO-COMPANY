// Wspólny układ stron darmowych aplikacji (wydzielony ze StronyAplikacji.jsx 11.11.2026, żeby każda
// aplikacja miała własny plik strony). Komponenty serwerowe. API dla stron: RAPORT agenta wspolne
// (prace-2026-11-11/lepsi/wspolne/RAPORT.md).
//
// 12.11.2026 (S1-poprawki Z-01, Z-01b, Z-05, agent wspolne): pierwszy ekran lead -> narzędzie -> „Krótka
// odpowiedź”. Nowe propsy (wszystkie opcjonalne, stare wywołania renderują się jak wcześniej):
// - lead: 1-2 zdania obietnicy pod H1 (tekst albo elementy inline, bez bloków),
// - narzedzie: komponent kliencki narzędzia (<AudytSeoClient />) zaraz pod leadem; wtedy „Krótka odpowiedź”
//   idzie POD narzędzie. Bez tego propa kolejność stara: odpowiedź nad children,
// - schema.featureList (tablica tekstów) i schema.screenshot ({ url, width, height }) do WebApplication.
// <main> dostaje klasę modułu narzedzia.module.css (.strona): na telefonie (≤ 600 px) chowa znacznik
// „✳ Darmowe narzędzie” nad H1. Okruszki zawsze przez hub (RODZIC_OKRUSZKOW, 3 poziomy).
//
// 25.12.2026 (runda 7): bez ozdoby obok H1 (karta z samych kresek wyglądała jak niezaładowany szkielet). Od 1340 px
// H1 z wprowadzeniem stoją po lewej, a narzędzie i „Krótka odpowiedź” w prawej kolumnie 800 px, tej samej co rozdziały
// niżej. Układ robi CSS z app/r7-narzedzia.css po kolejności dzieci kontenera (section-header, lead, .narz-app, #nw-tresc),
// więc działa też na stronach narzędzi, które nie używają tego komponentu (PL, EN i DE). Nie wstawiać nic między lead a narzędzie.

import '@/app/ruch.css'; // tokeny i utility ruchu: tylko trasy narzędzi i szablonów (nie CSS strony głównej)
import Header from '@/components/Header';
import { klasaH1 } from '@/lib/klasaH1';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import Breadcrumbs from '@/components/Breadcrumbs';
import AnswerBox from '@/components/AnswerBox';
import Zrodla from '@/components/Zrodla';
import WebAppSchema from '@/components/WebAppSchema';
import AppleFaq from '@/components/service/AppleFaq';
import NawBok from './NawBok';
import { BASE, RODZIC_OKRUSZKOW, stronaNarzedzia } from '@/lib/narzedzia';
import { stronaNarzedziaL } from '@/lib/narzedzia.en';
import { hrefWJezyku } from '@/lib/linkiEn';
import st from './narzedzia.module.css';
import * as s from './styl';

export { Sekcja } from './Sekcja';
export { default as PozostaleNarzedzia } from './PozostaleNarzedzia';
export { default as Poradniki } from './Poradniki';
export { default as CoDostajesz } from './CoDostajesz';
export { default as ZrzutWyniku } from './ZrzutWyniku';

// Zakres liczb w H1 („1-100”) nie łamie się po łączniku na „1-” i „100” (25.12.2026). Słowa i znaki H1 zostają bez zmian.
function bezLamaniaZakresow(tekst) {
  if (typeof tekst !== 'string') return tekst;
  const czesci = tekst.split(/(\d+-\d+)/);
  if (czesci.length === 1) return tekst;
  return czesci.map((cz, i) => (i % 2 ? <span key={i} style={{ whiteSpace: 'nowrap' }}>{cz}</span> : cz));
}

export function Uklad({ slug, tag, schema, lead, narzedzie, odpowiedz, children, faq, tytulFaq, locale = 'pl' }) {
  const en = locale === 'en';
  const strona = en ? stronaNarzedziaL(slug, 'en') : stronaNarzedzia(slug);
  const krotka = odpowiedz ? <AnswerBox {...(en ? { etykieta: 'Short answer' } : {})}>{odpowiedz}</AnswerBox> : null;
  return (
    <main className={st.strona} style={s.main}>
      <Header />
      <Breadcrumbs pl={strona.okruszek} en={strona.okruszek} parent={RODZIC_OKRUSZKOW} />
      <WebAppSchema
        name={schema.name}
        description={schema.description}
        url={en ? `${BASE}${hrefWJezyku(`/narzedzia/${slug}`, 'en')}` : `${BASE}/narzedzia/${slug}`}
        category={schema.category}
        featureList={schema.featureList}
        screenshot={schema.screenshot}
        {...(en ? { language: 'en' } : {})}
      />
      <section className={st.hero} style={s.hero}>
        <div className="container" style={s.kontener}>
          {/* 18.11.2026 (anim-system): bez Reveal (framer, opacity 0 -> 1): H1 jest LCP, a wchodzi własnym translate z CSS (nw-wznies). */}
          <div className="section-header" style={{ margin: '0 0 1rem' }}>
            <div className="section-tag" style={s.tag}>
              <span className="asterisk" style={{ color: 'var(--color-primary)' }}>✳</span> {tag}
            </div>
            <h1 className={klasaH1(strona.h1)} style={s.h1}>{bezLamaniaZakresow(strona.h1)}</h1>
          </div>
          {lead ? <p className={st.lead} style={s.lead}>{lead}</p> : null}
          {narzedzie ? (
            <>
              {narzedzie}
              {krotka ? <div style={s.poNarzedziu}>{krotka}</div> : null}
            </>
          ) : krotka}
          <div className={st.tresc} id="nw-tresc">
            <div className={st.trescGlowna}>{children}</div>
            <NawBok rootId="nw-tresc" />
          </div>
        </div>
      </section>
      <AppleFaq faqData={faq} title={tytulFaq} sectionId="pytania" />
      {strona.sources.length > 0 && (
        <section style={{ paddingBottom: '4rem' }}>
          <div className="container" style={s.kontener}>
            <Zrodla zrodla={strona.sources} {...(en ? { en: true } : {})} />
          </div>
        </section>
      )}
      <Contact isMainContent />
      <Footer />
    </main>
  );
}
