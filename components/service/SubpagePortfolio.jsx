'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import './Scenariusze.css';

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
const MOTYWY = ['brzoskwinia', 'noc', 'pomarancz'];
const czyDekoracyjny = (c, lang) => ALT_DEKORACYJNE && Boolean(c.decorative) && lang === 'pl';

// 30.12.2026 (runda 9): lista scenariuszy zamiast karuzeli czarnych kart z abstrakcyjnym tłem. Tytuły widać wszystkie
// naraz, a wybrany wiersz rozwija opis, obie miary i kadr (nagranie 32, „progressive disclosure”). Pierwszy jest otwarty.
export default function SubpagePortfolio({ title = "Scenariusze modelu", subtitle = "Ilustracja metody, nie wyniki konkretnych klientów", cases = [] }) {
  const [otwarty, setOtwarty] = useState(0);
  const lang = useLocale();
  const pl = lang === 'pl';
  if (!cases || cases.length === 0) return null;
  const w = (c, pole) => (pl ? c[pole] : (c[`${pole}En`] || c[pole]));

  return (
    <section className="scen">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{pl ? 'Scenariusze modelu' : 'Model scenarios'}</div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <div className="scen-lista">
          {cases.map((c, i) => {
            const jest = otwarty === i;
            return (
              <article key={c.title} className="scen-wiersz" data-otwarty={jest ? '' : undefined}>
                <h3 className="scen-glowa">
                  <button type="button" className="scen-przycisk" aria-expanded={jest} aria-controls={`scen-${i}`} onClick={() => setOtwarty(jest ? -1 : i)}>
                    <span className="scen-tytul">{w(c, 'title')}</span>
                    <span className="scen-znak" aria-hidden="true" />
                  </button>
                </h3>
                <p className="scen-tag">{w(c, 'tag')}</p>
                <div className="scen-zwin" id={`scen-${i}`}>
                  <div className="scen-srodek" inert={!jest}>
                    <div className="scen-siatka">
                      <div className="scen-opis">
                        <p dangerouslySetInnerHTML={{ __html: w(c, 'description') }} />
                        <dl className="scen-miary">
                          <div><dt>{w(c, 'metricLabel')}</dt><dd>{w(c, 'metric')}</dd></div>
                          {c.metric2 && <div><dt>{w(c, 'metric2Label')}</dt><dd>{w(c, 'metric2')}</dd></div>}
                        </dl>
                      </div>
                      <div className={`scen-kadr scen-kadr--${MOTYWY[i % 3]}`}>
                        {/* Rysunek z components/Figura.jsx zapisany do pliku (scripts/figury-svg.mjs), żeby alt został jak dotąd. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`/images/figury/${c.figura}-${MOTYWY[i % 3]}.svg`}
                          alt={czyDekoracyjny(c, lang) ? '' : (pl ? (c.imgAlt || c.title) : (c.imgAltEn || c.titleEn || c.imgAlt || c.title))}
                          title={czyDekoracyjny(c, lang) ? undefined : (pl ? (c.imgTitle || c.title) : (c.imgTitleEn || c.titleEn || c.imgTitle || c.title))}
                          width="320"
                          height="240"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {/* 5.11.2026 (BL6; BL-06): na /en przycisk prowadzi do angielskiego portfolio. */}
        <a href={pl ? '/#portfolio' : '/en#portfolio'} className="btn btn-secondary scen-wiecej">
          {pl ? 'Zobacz pełne portfolio wyników' : 'View full portfolio of results'}{' '}<span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
