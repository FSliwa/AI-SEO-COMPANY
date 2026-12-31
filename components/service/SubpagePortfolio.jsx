'use client';

import { useLocale } from 'next-intl';
import { klasaH2 } from '@/lib/klasaH1';
import R12Scenariusze from './R12Scenariusze';

// 5.11.2026 (ALT; OP-16, PLAN-v2 7): flaga decorative w danych karty = obraz dekoracyjny (abstrakcyjne
// tło albo zdjęcie stockowe bez związku z treścią). Wtedy w wersji PL alt="" i bez atrybutu title,
// zamiast kopii H3 karty (c.imgAlt || c.title). Dotyczy 13 obrazów na /audyt-seo, /pozycjonowanie-
// stron-internetowych i /seo-lokalne-warszawa. Wersja EN bez zmian: jej alty (imgAltEn) niosą frazy
// strażnika /en/* i czekają na tę samą decyzję co 3 alty PL z frazami chronionymi (D18).
// Kalendarz planu: ALT = W7, a ten plik zmienia też BL6 (W1). false = wydanie bez zmiany altów
// (flagi decorative w danych stron zostają i nic nie robią).
// Recenzja 6.11.2026: ALT należy do wydania W7 (pomiar Keyword Checkera przed i po, PLAN-v2 7);
// w wydaniu z BL6 (W1) musi być false. Przełączyć na true dopiero w wydaniu ALT.
const ALT_DEKORACYJNE = false;
const czyDekoracyjny = (c, lang) => ALT_DEKORACYJNE && Boolean(c.decorative) && lang === 'pl';

// Runda 12 (30.12.2026): lista po lewej, panel „przed i po” po prawej (R12Scenariusze). Rysunek z components/Figura.jsx
// (scripts/figury-svg.mjs) zostaje jako mały znak pod miarami, żeby alt został jak dotąd.
export default function SubpagePortfolio({ title = "Scenariusze modelu", subtitle = "Ilustracja metody, nie wyniki konkretnych klientów", cases = [] }) {
  const lang = useLocale();
  const pl = lang === 'pl';
  if (!cases || cases.length === 0) return null;
  const w = (c, pole) => (pl ? c[pole] : (c[`${pole}En`] || c[pole]));

  return (
    <section className="scen">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{pl ? 'Scenariusze modelu' : 'Model scenarios'}</div>
          <h2 className={klasaH2(title)}>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <R12Scenariusze pozycje={cases.map((c) => ({
          klucz: c.title,
          tytul: w(c, 'title'),
          szukaj: w(c, 'title'),
          tag: w(c, 'tag'),
          tresc: (
            <>
              <p dangerouslySetInnerHTML={{ __html: w(c, 'description') }} />
              <dl className="sc-miary">
                <div><dt>{w(c, 'metricLabel')}</dt><dd>{w(c, 'metric')}</dd></div>
                {c.metric2 && <div><dt>{w(c, 'metric2Label')}</dt><dd>{w(c, 'metric2')}</dd></div>}
              </dl>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="sc-figurka"
                src={`/images/figury/${c.figura}-brzoskwinia.svg`}
                alt={czyDekoracyjny(c, lang) ? '' : (pl ? (c.imgAlt || c.title) : (c.imgAltEn || c.titleEn || c.imgAlt || c.title))}
                title={czyDekoracyjny(c, lang) ? undefined : (pl ? (c.imgTitle || c.title) : (c.imgTitleEn || c.titleEn || c.imgTitle || c.title))}
                width="96"
                height="72"
                loading="lazy"
                decoding="async"
              />
            </>
          ),
        }))} />
        {/* 5.11.2026 (BL6; BL-06): na /en przycisk prowadzi do angielskiego portfolio. */}
        <a href={pl ? '/#portfolio' : '/en#portfolio'} className="btn btn-secondary sc-wiecej">
          {pl ? 'Zobacz pełne portfolio wyników' : 'View full portfolio of results'}{' '}<span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
