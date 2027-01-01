// Treść spoke'a huba GEO z danych lib/pytaniaAi.js (5.11.2026, PLAN-v2 6.5 A2, 6.7 A5).
// Bez hooków i bez 'use client': renderuje się na serwerze (cała treść w HTML dla botów AI,
// krok 4 z A2), a do przeglądarki trafiają tylko komponenty klienckie z SpokeAiLayout.
//
// Hierarchia nagłówków: H2 sekcji -> H3 podsekcji, bez przeskoków. Tabele przez wspólny
// CompareTable (przewija się tylko kontener na 390 px), obraz przez next/image z podpisem.
// Linki wewnętrzne przez Link z @/i18n/routing; cel nieopublikowany = zwykły tekst (reguła 6.0).
// 9.11.2026: prop locale ('pl' | 'en', domyślnie 'pl'); PL bez zmian, EN = angielskie etykiety i kotwice.

import Image from 'next/image';
import { klasaH2 } from '@/lib/klasaH1';
import { Link } from '@/i18n/routing';
import { hrefDlaLink } from '@/lib/linkiEn';
import CompareTable from '@/components/CompareTable';
import { sectionId, hash } from '@/lib/anchors';
import { celLinku, spelniony } from './segmenty';

const S = {
  h2: { fontSize: 'var(--w-h2-tekst)', lineHeight: 1.12, fontWeight: 500, letterSpacing: '-0.04em', color: 'var(--w-tusz)', margin: '0.5rem 0 1.15rem', scrollMarginTop: '6.875rem' },
  h3: { fontSize: 'var(--t-h4)', lineHeight: 1.25, fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--w-tusz)', margin: '2.25rem 0 0.75rem', scrollMarginTop: '6.875rem' },
  p: { fontSize: 'var(--t-tekst)', lineHeight: 1.7, color: 'var(--w-tusz-2)', margin: '0 0 1.1rem' },
  lista: { margin: '0 0 1.25rem', paddingLeft: '1.4rem', display: 'grid', gap: '0.5rem', fontSize: 'var(--t-tekst)', lineHeight: 1.65, color: 'var(--w-tusz-2)' },
  link: { color: 'var(--w-pomarancz-tekst)', textDecoration: 'underline', textUnderlineOffset: '3px' },
  podpis: { margin: '0.75rem 0 0', fontSize: '0.875rem', lineHeight: 1.5, color: 'var(--w-tusz-2)' },
};

// Krótkie etykiety nad H2 (jak na stronie głównej), klucz = kotwica albo id sekcji z lib/pytaniaAi(.en).js.
const ETYKIETY = {
  zrodla: ['Źródła', 'Sources'],
  'mapy-katalogi-bing': ['Poza Twoją stroną'], 'maps-directories-bing': [null, 'Beyond your website'],
  kroki: ['Krok po kroku'], steps: [null, 'Step by step'],
  'czy-warto-placic': ['Opłacalność'], 'worth-paying': [null, 'Value'],
  'jak-mierzyc': ['Pomiar'], 'how-to-measure': [null, 'Tracking'],
  'czego-nie-obiecujemy': ['Granice'], 'what-you-cant-buy': [null, 'Limits'],
  'co-sprawdzamy': ['Zakres'], 'what-we-check': [null, 'Scope'],
  przyklad: ['Tak to wygląda'], example: [null, 'Example'],
  monitoring: ['Co dalej', 'Next step'],
  'audyt-a-sprawdzarka': ['Porównanie'], 'audit-vs-checker': [null, 'Comparison'],
};

/** id sekcji H2: kotwica z lib/anchors.js (np. 'zrodla') albo pole id wpisu. */
export function idSekcji(s, locale = 'pl') {
  return s.kotwica ? sectionId(s.kotwica, locale === 'en' ? 'en' : 'pl') : s.id;
}

/** Segmenty tekstu (string | link warunkowy | fragment z warunkiem) jako węzły React. */
export function Segmenty({ segs = [], locale = 'pl' }) {
  return (
    <>
      {segs.map((s, i) => {
        if (typeof s === 'string') return s;
        if (s && s.tresc) return spelniony(s.warunek, locale) ? <Segmenty key={i} segs={s.tresc} locale={locale} /> : null;
        if (s && s.a) {
          const cel = celLinku(s, locale);
          if (!cel) return s.a;
          return cel.startsWith('/')
            ? <Link key={i} href={hrefDlaLink(cel, locale)} style={S.link}>{s.a}</Link>
            : <a key={i} href={cel} style={S.link}>{s.a}</a>;
        }
        return null;
      })}
    </>
  );
}

/**
 * Przyciski CTA. kontakt: true -> kotwica #kontakt z data-plan (AnalyticsEvents.jsx wysyła
 * pricing_plan_click i ustawia pakiet w formularzu Contact). Przycisk z celem przed publikacją
 * nie renderuje się wcale.
 */
export function Przyciski({ przyciski = [], style, locale = 'pl', hero = false }) {
  return (
    <div className={hero ? 'hero-cta-row' : undefined} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center', ...style }}>
      {przyciski.map((b) => {
        const klasa = hero
          ? (b.glowny ? 'hero-btn-primary' : 'hero-btn-secondary')
          : (b.glowny ? 'btn btn-primary' : 'btn btn-secondary');
        const tresc = hero && b.glowny ? <>{b.tekst}{' '}<span aria-hidden="true">→</span></> : b.tekst;
        if (b.kontakt) {
          return <a key={b.tekst} href={hash('kontakt', locale === 'en' ? 'en' : 'pl')} className={klasa} data-plan={b.plan} data-cta={b.cta}>{tresc}</a>;
        }
        const cel = celLinku(b, locale);
        if (!cel) return null;
        return cel.startsWith('/')
          ? <Link key={b.tekst} href={hrefDlaLink(cel, locale)} className={klasa} data-cta={b.cta}>{tresc}</Link>
          : <a key={b.tekst} href={cel} className={klasa} data-cta={b.cta}>{tresc}</a>;
      })}
    </div>
  );
}

// Wykres słupkowy z liczbami w tekście (dostępny bez obrazu i bez alt): etykieta, „59 z 62”,
// pasek proporcji ukryty dla czytników. Liczby wyłącznie z danych wpisu.
function Wykres({ tytul, slupki = [], podpis, locale = 'pl' }) {
  return (
    <figure className="spoke-wykres w-ciemne" data-w-oknie="">
      <figcaption>{tytul}</figcaption>
      {slupki.map((s) => {
        const proc = s.z ? Math.round((s.wartosc / s.z) * 100) : 0;
        return (
          <div key={s.etykieta} className="spoke-slupek">
            <div className="spoke-slupek-opis">
              <span>{s.etykieta}</span>
              <span className="spoke-slupek-liczba">{locale === 'en' ? <>{s.wartosc} of {s.z} links</> : <>{s.wartosc} z {s.z} linków</>}</span>
            </div>
            <div aria-hidden="true" className="spoke-slupek-tor"><div style={{ width: `${proc}%` }} /></div>
          </div>
        );
      })}
      {podpis && <p>{podpis}</p>}
    </figure>
  );
}

// Runda 12: hasło sekcji pod nagłówkiem (powtórzenie z tytułu i treści, ozdoba).
const HASLA = {
  'co-sprawdzamy': '30', 'what-we-check': '30',
  monitoring: ['+490 zł', '+€115'],
};

function Obraz({ src, alt, width, height, podpis }) {
  return (
    <figure className="spoke-obraz">
      <div className="spoke-kadr"><Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1921px) 1950px, (max-width: 700px) 1100px, 1300px" /></div>
      {podpis && <figcaption style={S.podpis}>{podpis}</figcaption>}
    </figure>
  );
}

function Blok({ blok, locale }) {
  if (!spelniony(blok.warunek, locale)) return null;
  if (blok.p) return <p style={S.p}><Segmenty segs={blok.p} locale={locale} /></p>;
  if (blok.lista) {
    const Lista = blok.numerowana ? 'ol' : 'ul';
    return (
      <Lista style={S.lista}>
        {blok.lista.map((li, i) => <li key={i}><Segmenty segs={li} locale={locale} /></li>)}
      </Lista>
    );
  }
  if (blok.tabela) return <CompareTable {...blok.tabela} />;
  if (blok.obraz) return <Obraz {...blok.obraz} />;
  if (blok.wykres) return <Wykres {...blok.wykres} locale={locale} />;
  return null;
}

// Data odczytu jak w components/Zrodla.jsx: '2026-11-05' -> '5.11.2026'.
const MIESIACE_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function dataOdczytu(data, en) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(data || '');
  if (!m) return data;
  return en ? `${MIESIACE_EN[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}` : `${Number(m[3])}.${m[2]}.${m[1]}`;
}

function ZrodloPodsekcji({ zrodlo, locale }) {
  if (!zrodlo) return null;
  const en = locale === 'en';
  return (
    <p style={S.podpis}>
      {en ? 'Source: ' : 'Źródło: '}<a href={zrodlo.url} rel="noopener" style={S.link}>{zrodlo.nazwa}</a>{zrodlo.data ? (en ? ` (accessed ${dataOdczytu(zrodlo.data, true)})` : ` (odczyt: ${dataOdczytu(zrodlo.data)})`) : ''}
    </p>
  );
}

/** Sekcje H2 wpisu (z podsekcjami H3) w kolejności z lib/pytaniaAi.js. */
export default function SpokeAiTresc({ sections = [], locale = 'pl' }) {
  return (
    <>
      {sections.map((s) => {
        const id = idSekcji(s, locale);
        const etykieta = ETYKIETY[s.kotwica || s.id]?.[locale === 'en' ? 1 : 0];
        return (
          <section key={id} className="spoke-sekcja" data-sekcja={s.kotwica || s.id} aria-labelledby={id}>
            <div className="kolumna-tytul">
              {etykieta && <div className="section-tag">{etykieta}</div>}
              <h2 id={id} className={[/[?!.]$/.test(s.h2) ? undefined : 'w-kropka', klasaH2(s.h2)].filter(Boolean).join(' ')} style={S.h2}>{s.h2}</h2>
              {HASLA[s.kotwica || s.id] && (
                <p className="r12-haslo" aria-hidden="true" data-w-oknie=""><span>{[].concat(HASLA[s.kotwica || s.id])[locale === 'en' && Array.isArray(HASLA[s.kotwica || s.id]) ? 1 : 0]}</span></p>
              )}
            </div>
            {(s.bloki || []).map((b, i) => <Blok key={i} blok={b} locale={locale} />)}
            {(s.podsekcje || []).map((ps, i) => (
              <div key={ps.id ?? i} className="spoke-pod" data-w-oknie="">
                <h3 id={ps.id} style={S.h3}>{ps.h3}</h3>
                {(ps.bloki || []).map((b, j) => <Blok key={j} blok={b} locale={locale} />)}
                <ZrodloPodsekcji zrodlo={ps.zrodlo} locale={locale} />
              </div>
            ))}
          </section>
        );
      })}
    </>
  );
}
