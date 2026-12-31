'use client';

// /copywriting-seo (PL) i /en/seo-copywriting (EN): usługa "copywriting SEO" w pakietach pozycjonowania.
// 18.11.2026, zadanie airSlate "nowa-copywriting". Układ (runda 9) w uslugi-male/; komponenty jak WizytowkaClient.jsx
// (najnowszy wzorzec strony usługi): AnswerBox, Byline, CompareTable, Zrodla, AppleFaq, Contact.
// Treść z lib/copywritingSeo.js (PL) i lib/copywritingSeo.en.js (EN), render wspólny.
// Znacznik [[/sciezka|tekst]] w danych = link wewnętrzny (Link z i18n/routing tłumaczy adres na EN).

import { Fragment } from 'react';
import { zPodpisem } from '@/lib/nowa/uslugaPozycjonowanie';
import { useLocale } from 'next-intl';
import Contact from '@/components/Contact';
import AppleFaq from '@/components/service/AppleFaq';
import AnswerBox from '@/components/AnswerBox';
import Byline from '@/components/Byline';
import CompareTable from '@/components/CompareTable';
import Zrodla from '@/components/Zrodla';
import { Link } from '@/i18n/routing';
import { hash } from '@/lib/anchors';
import { hrefWJezyku } from '@/lib/linkiEn';
import { UmHero, UmGlowa, UmKroki } from './uslugi-male/Klocki';
import { ScenaTekst, Kartka } from './uslugi-male/Sceny';
import R12Koniec from './uslugi-male/R12Koniec';
import R12Szablony from './uslugi-male/R12Szablony';
import { PL, SCIEZKA, DATA_AKTUALIZACJI } from '@/lib/copywritingSeo';
import { EN } from '@/lib/copywritingSeo.en';


const ZNACZNIK_ZRODLO = '\\[\\[([^|\\]]+)\\|([^\\]]+)\\]\\]';

// Tekst ze znacznikami [[/sciezka|tekst]] -> tablica węzłów z <Link>.
function Tekst({ children }) {
  if (typeof children !== 'string') return children;
  const czesci = [];
  let ostatni = 0;
  for (const m of children.matchAll(new RegExp(ZNACZNIK_ZRODLO, 'g'))) {
    if (m.index > ostatni) czesci.push(children.slice(ostatni, m.index));
    czesci.push(<Link key={m.index} href={m[1]}>{m[2]}</Link>);
    ostatni = m.index + m[0].length;
  }
  if (ostatni < children.length) czesci.push(children.slice(ostatni));
  return czesci.map((c, i) => <Fragment key={i}>{c}</Fragment>);
}

// Ten sam znacznik w odpowiedziach FAQ, które AppleFaq renderuje jako HTML (a wizytówkowy wzorzec
// ma w nich zwykłe <a>): adres w języku strony przez hrefWJezyku, bez adresu EN zostaje sam tekst.
function faqHtml(tekst, locale) {
  return tekst.replace(new RegExp(ZNACZNIK_ZRODLO, 'g'), (_, sciezka, etykieta) => {
    const href = hrefWJezyku(sciezka, locale);
    return href ? `<a href="${href}" style="text-decoration:underline">${etykieta}</a>` : etykieta;
  });
}

function Tabela({ t, minWidth }) {
  return (
    <CompareTable
      id={t.id}
      caption={t.caption}
      columns={t.kolumny.map((label, i) => ({ key: `k${i}`, label }))}
      rows={t.wiersze.map((w) => Object.fromEntries(w.map((v, i) => [`k${i}`, v])))}
      przypis={<Tekst>{t.przypis}</Tekst>}
      minWidth={minWidth}
    />
  );
}

export default function CopywritingSeoClient() {
  const lang = useLocale();
  const en = lang === 'en';
  const D = en ? EN : PL;
  const wycena = en ? 'Get Proposal' : 'Wyceń projekt';
  const S = D.sekcje;
  const kontakt = hash('kontakt', lang);
  const faqData = D.faq.map((f) => ({ ...f, answer: faqHtml(f.answer, lang) }));

  return (
    <main className="subpage-main um um-copy" style={{ color: 'var(--w-tusz)', overflowX: 'clip' }}>
      <UmHero
        tlo="papier"
        scena={<ScenaTekst />}
        tag={<>{D.tag}</>}
        h1={<>{D.h1}</>}
        lead={<>{D.wstep}</>}
        przyciski={<>
              <a href={kontakt} className="hero-btn-primary" data-cta="service_hero_copywriting" data-plan="standard">{zPodpisem(wycena, D.ctaGlowny)}{' '}<span aria-hidden="true">→</span></a>
              <a href={`#${S.cena.id}`} className="hero-btn-secondary" data-cta="service_hero_copywriting_cena">{D.ctaDrugi}</a>
        </>}
        stopka={<Byline sciezka={SCIEZKA} data={DATA_AKTUALIZACJI} takzeEn />}
      />
      <div className="um-srodek um-odpowiedz">
        <AnswerBox etykieta={en ? 'Short answer' : undefined}>
                {/* Kolor i rozmiar inline: reguła .section-header p zmieniłaby wygląd odpowiedzi. */}
                <p style={{ margin: 0, color: 'var(--w-tusz)', fontSize: 'var(--t-tekst)', lineHeight: 1.65 }}>{D.odpowiedz}</p>
              </AnswerBox>
      </div>

<section className="um-sek um-sek--ciasno">
<div className="um-srodek">
<UmGlowa tag={en ? 'Definition' : 'Definicja'} id={S.czym.id} h2={S.czym.h2}>
{S.czym.akapity.map((a) => <p key={a}><Tekst>{a}</Tekst></p>)}
</UmGlowa>
<div className="um-tabela-mocna"><Tabela t={S.czym.tabela} minWidth={520} /></div>
</div>
</section>

<section className="um-sek um-sek--papier">
<div className="um-srodek">
<UmGlowa tag={en ? 'Pricing' : 'Cennik'} id={S.cena.id} h2={S.cena.h2}>
{S.cena.akapity.map((a) => <p key={a}><Tekst>{a}</Tekst></p>)}
</UmGlowa>
<Tabela t={S.cena.tabela} minWidth={640} />
<div className="um-kolumny">
  <div>{S.cena.akapityPo.map((a) => <p key={a}><Tekst>{a}</Tekst></p>)}</div>
  <div>
    <a href={kontakt} className="btn btn-primary" data-cta="service_cena_copywriting" data-plan="standard">
      {zPodpisem(wycena, <>{D.ctaGlowny}{' - '}{D.ctaOdpowiedz}</>)}
    </a>
  </div>
</div>
</div>
</section>

<section className="um-sek um-sek--noc um-sek--pisanie">
<div className="um-srodek">
<div className="um-pisanie">
<div className="um-pisanie-bok">
<UmGlowa tag={en ? 'Process' : 'Proces'} id={S.proces.id} h2={S.proces.h2}>
<p>{S.proces.wstep}</p>
</UmGlowa>
<Kartka ile={S.proces.kroki.length} />
</div>
<UmKroki className="um-pisanie-kroki" kroki={S.proces.kroki.map(([tytul, opis]) => [tytul, <Tekst key={tytul}>{opis}</Tekst>])} />
</div>
</div>
</section>

<section className="um-sek um-sek--brzoskwinia">
<div className="um-srodek">
<UmGlowa tag={en ? 'Resources' : 'Materiały'} id={S.szablony.id} h2={S.szablony.h2}>
<p>{S.szablony.wstep}</p>
</UmGlowa>
<R12Szablony pozycje={S.szablony.lista.map((p) => {
  // Dwukropek po nazwie zostaje dla czytników; na karcie nazwa stoi w osobnym wierszu.
  const [nazwa, reszta] = p.split(']]');
  return reszta?.startsWith(':')
    ? <Fragment key={p}><Tekst>{`${nazwa}]]`}</Tekst><span className="sr-only">:</span><Tekst>{reszta.slice(1)}</Tekst></Fragment>
    : <Tekst key={p}>{p}</Tekst>;
})} />
</div>
</section>

<section className="um-sek ">
<div className="um-srodek">
<div className="um-boki">
<UmGlowa tag={en ? 'Limits' : 'Granice'} id={S.nieWystarczy.id} h2={S.nieWystarczy.h2} />
<div className="um-tekst um-duzy">
{S.nieWystarczy.akapity.map((a) => <p key={a}><Tekst>{a}</Tekst></p>)}
</div>
</div>
</div>
</section>
      <div className="um-srodek um-zrodla"><Zrodla zrodla={D.zrodla} en={en} naglowek={D.zrodlaNaglowek} /></div>

      <AppleFaq faqData={faqData} title={D.faqTytul} sectionId={en ? 'faq' : 'pytania'} />

      <R12Koniec href={kontakt} cta="service_bottom_copywriting" przycisk={zPodpisem(wycena, D.ctaKoniecPrzycisk)}>{D.ctaKoniec}</R12Koniec>

      <Contact />
    </main>
  );
}
