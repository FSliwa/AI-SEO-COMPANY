// Hero strony usługi: pomarańczowe pole z gigantycznym paskiem wyszukiwarki, w którym H1 jest wpisanym zapytaniem,
// pod nim czarne pole z obietnicą i akcją. Teksty: lib/nowa/uslugaPozycjonowanie.js.
import './usluga-hero.css';
import Breadcrumbs from '@/components/Breadcrumbs';
import Byline from '@/components/Byline';
import { hash } from '@/lib/anchors';
import { HERO_USLUGI } from '@/lib/nowa/uslugaPozycjonowanie';
import Guzik from './Guzik';
import Ikona from './Ikony';

const skladaj = (kawalki) => kawalki.map((k, i) => {
  if (typeof k === 'string') return k;
  if (k[0] === 'akcent') return <b key={i} className="uh-akcent">{k[1]}</b>;
  return <b key={i}>{k[1]}</b>;
});

export default function UslugaHero({ lang }) {
  const t = HERO_USLUGI[lang] ?? HERO_USLUGI.en;
  // Ostatnie słowo trzyma się kursora, żeby kursor nie spadł sam do nowego wiersza.
  const spacja = t.h1.lastIndexOf(' ');
  return (
    <section className="uh">
      <div className="uh-gora pole-pomarancz">
        <div className="szer uh-okruszki">
          <Breadcrumbs pl={HERO_USLUGI.pl.okruszek} en={HERO_USLUGI.en.okruszek} />
        </div>
        <div className="uh-zapytanie">
          <p className="szer uh-nad">{t.nad}</p>
          <div className="uh-pole">
            <Ikona nazwa="lupa" className="uh-lupa" />
            <h1 className={t.h1.length > 55 ? 'uh-dlugi' : undefined}>
              {t.h1.slice(0, spacja + 1)}<span className="uh-ogon">{t.h1.slice(spacja + 1)}<span className="uh-kursor" aria-hidden="true" /></span>
            </h1>
            <a href={hash('kontakt', lang)} className="uh-dzwon" aria-label={t.wycena} data-cta="service_hero_seo">
              {/* Na telefonie słuchawka ma nazwę i jest jedynym głównym przyciskiem na pierwszym ekranie. */}
              <span className="uh-dzwon-nazwa" aria-hidden="true">{t.wycena}</span>
              <span className="kolo"><Ikona nazwa="sluchawka" /></span>
            </a>
          </div>
          <p className="szer uh-podpis uh-podpis--tel" aria-hidden="true">{t.wycenaPodpis}</p>
        </div>
      </div>

      <div className="uh-dol pole-czarne">
        <div className="szer uh-siatka">
          <h2>{t.h2}</h2>
          <div className="uh-prawo">
            <p className={lang === 'pl' ? 'uh-lead' : 'uh-lead uh-lead--dlugi'}>{skladaj(t.lead)}</p>
            <div className="uh-akcje">
              <Guzik href={hash('kontakt', lang)} jasny data-cta="service_hero_seo">{t.wycena}</Guzik>
              <a href="tel:+48518815055" className="odnosnik" data-cta="service_hero_seo_tel">{t.telefon}</a>
            </div>
            <p className="uh-podpis uh-podpis--szeroki">{t.wycenaPodpis}</p>
            <ul className="uh-korzysci">
              {t.korzysci.map((k) => <li key={k}><Ikona nazwa="ptaszek" /><span>{k}</span></li>)}
            </ul>
            {/* Jak dotąd: podpis tylko po polsku (Byline sam znika na /en). */}
            <Byline sciezka="/pozycjonowanie-stron-internetowych" />
          </div>
        </div>
      </div>
    </section>
  );
}
