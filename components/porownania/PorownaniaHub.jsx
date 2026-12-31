import Header from '@/components/Header';
import { klasaH1 } from '@/lib/klasaH1';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import Breadcrumbs from '@/components/Breadcrumbs';
import Byline from '@/components/Byline';
import CompareTable from '@/components/CompareTable';
import { BlokCta } from '@/components/porownania/PorownanieLayout';
import { Link } from '@/i18n/routing';
import { slugiOpublikowane } from '@/lib/publikacja';
import { slugiTylkoEn } from '@/lib/stronyTylkoEn';
import { CHECKLIST_COUNT } from '@/lib/agencySwitch';
import { hrefWJezyku } from '@/lib/linkiEn';
import { hubDla, porownaniaDla, akapitMetodyHubaDla, dataEn } from '@/lib/porownania.en';
import kosm from '@/components/KosmetykaSekcji.module.css';
import Naprzeciw from './Naprzeciw';
import Rzedy, { stronyPorownania } from './Rzedy';
import styles from './porownania.module.css';

// Hub /porownania (5.11.2026; PLAN-v2 6.1, brief-hub-porownania.md, CB-09).
// Karty, tabela decyzji i ItemList powstają WYŁĄCZNIE z porównań, które przechodzą bramkę
// publikacji (slugiOpublikowane z lib/publikacja.js), w kolejności z lib/porownania.js.
// Publikacja P3 albo P6 dokłada kartę, wiersz tabeli i pozycję ItemList bez zmian w tym pliku.
// Karty pokazują teaser (inny niż Krótka odpowiedź strony), datę aktualizacji i liczbę kryteriów.
// 9.11.2026: prop locale ('pl' | 'en'): EN bierze dane z lib/porownania.en.js (HUB_EN, porownaniaEn), te same bramki publikacji.
// Okruszki 2-poziomowe (Breadcrumbs bez parent) = jedyny BreadcrumbList na stronie.

const BASE = 'https://www.ai-seo-company.pl';
const MIESIACE = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];

function dataSlownie(iso) {
  const [rok, mies, dzien] = iso.split('-').map(Number);
  return `${dzien} ${MIESIACE[mies - 1]} ${rok}`;
}

export function opublikowanePorownania(locale = 'pl') {
  // EN: także porównania bez wersji PL (lib/stronyTylkoEn.js).
  const slugi = new Set([...slugiOpublikowane('/porownania/'), ...(locale === 'en' ? slugiTylkoEn('/porownania/') : [])]);
  return porownaniaDla(locale).filter((p) => slugi.has(p.slug));
}

function SchemaHuba({ lista, HUB, locale }) {
  const en = locale === 'en';
  const adres = (sciezkaPl) => (en ? hrefWJezyku(sciezkaPl, 'en') : sciezkaPl);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${BASE}${adres(HUB.sciezka)}#webpage`,
    url: `${BASE}${adres(HUB.sciezka)}`,
    name: HUB.title,
    description: HUB.description,
    inLanguage: en ? 'en' : 'pl',
    isPartOf: { '@id': `${BASE}/#website` },
    publisher: { '@id': `${BASE}/#organization` },
    datePublished: HUB.published,
    dateModified: HUB.updated,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: lista.length,
      itemListElement: lista.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${BASE}${adres(`/porownania/${p.slug}`)}`,
        name: p.nazwaKarty,
      })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}

const T = {
  pl: {
    okruszek: 'Porównania',
    tag: 'Porównania',
    h2Lista: 'Porównania',
    aktualizacja: 'aktualizacja: ',
    h2Decyzja: 'Przed jaką decyzją stoisz?',
    caption: 'Które porównanie odpowiada na Twoje pytanie',
    kolumny: { pytanie: 'Twoje pytanie', porownanie: 'Porównanie', skrot: 'W skrócie' },
    h2Metoda: 'Jak przygotowujemy porównania',
    h2Zanim: 'Zanim wybierzesz agencję',
  },
  en: {
    okruszek: 'Comparisons',
    tag: 'Comparisons',
    h2Lista: 'Comparisons',
    aktualizacja: 'updated: ',
    h2Decyzja: 'What decision are you facing?',
    caption: 'Which comparison answers your question',
    kolumny: { pytanie: 'Your question', porownanie: 'Comparison', skrot: 'In short' },
    h2Metoda: 'How we prepare comparisons',
    h2Zanim: 'Before you choose an agency',
  },
};

const GRUPY_SKROTOW = [
  {
    klucz: 'wspolpraca',
    pl: 'Model współpracy',
    en: 'Pricing & agency',
    slugi: ['pozycjonowanie-za-efekt-czy-abonament', 'jak-wybrac-agencje-seo', 'agencja-seo-czy-freelancer', 'seo-w-firmie-czy-agencja-seo'],
  },
  {
    klucz: 'kanaly',
    pl: 'SEO, GEO i Ads',
    en: 'SEO, GEO & Ads',
    slugi: ['seo-vs-geo', 'seo-czy-google-ads', 'chatgpt-search-vs-perplexity-vs-ai-overviews'],
  },
  {
    klucz: 'cms',
    pl: 'CMS, e-commerce i kod',
    en: 'CMS, e-commerce & code',
    slugi: ['nextjs-vs-wordpress-seo', 'nextjs-vs-astro-vs-webflow-seo', 'webflow-vs-wordpress-seo', 'shopify-vs-woocommerce-seo', 'strona-kodowana-czy-kreator-seo'],
  },
  {
    klucz: 'metryki',
    pl: 'Narzędzia, metryki i pliki AI',
    en: 'Tools, metrics & AI files',
    slugi: ['ai-seo-tools', 'se-ranking-vs-semrush', 'screaming-frog-vs-sitebulb', 'surfer-seo-vs-neuronwriter', 'ahrefs-vs-semrush-narzedzia-seo', 'sistrix-vs-ahrefs-vs-seobility', 'senuto-vs-semstorm-vs-ahrefs', 'ahrefs-dr-vs-moz-da-vs-common-crawl', 'llms-txt-vs-robots-txt-vs-sitemap-xml'],
  },
];

export default function PorownaniaHub({ locale = 'pl' }) {
  const en = locale === 'en';
  const t = T[en ? 'en' : 'pl'];
  const HUB = hubDla(locale);
  const lista = opublikowanePorownania(locale);
  const dostepneSlugi = new Set(lista.map((p) => p.slug));
  const skrotyGrup = GRUPY_SKROTOW
    .map((g) => {
      const trafienia = g.slugi.filter((s) => dostepneSlugi.has(s));
      if (!trafienia.length) return null;
      return {
        klucz: g.klucz,
        href: `#porownanie-${trafienia[0]}`,
        etykieta: en ? g.en : g.pl,
        liczba: trafienia.length,
      };
    })
    .filter(Boolean);
  const pozycja = (p) => ({
    klucz: p.slug,
    id: `porownanie-${p.slug}`,
    tytul: <Link href={`/porownania/${p.slug}`}>{p.nazwaKarty}</Link>,
    opis: p.teaser,
    znak: p.kryteria,
    strony: p.columns?.length > 2 ? stronyPorownania(p.columns) : undefined,
    // „N kryteriów” widać obok pigułek (znak); w tej linii zostaje w HTML dla czytników.
    meta: <><span className="r12-ukryte">{p.kryteria} · </span><span className={styles.bezLamania}>{t.aktualizacja}<time data-lastmod="pomin" dateTime={p.updated}>{en ? dataEn(p.updated) : dataSlownie(p.updated)}</time></span></>,
  });
  // Pierwsze porównanie stoi duże, z rozwiązaniami naprzeciw siebie; reszta w grupach tych samych co skróty wyżej.
  const [pierwsze, ...dalsze] = lista;
  const grupy = GRUPY_SKROTOW
    .map((g) => ({ klucz: g.klucz, etykieta: en ? g.en : g.pl, lista: dalsze.filter((p) => g.slugi.includes(p.slug)) }))
    .filter((g) => g.lista.length);
  const wGrupach = new Set(grupy.flatMap((g) => g.lista.map((p) => p.slug)));
  const reszta = dalsze.filter((p) => !wGrupach.has(p.slug));
  if (reszta.length) grupy.push({ klucz: 'pozostale', etykieta: null, lista: reszta });
  // Tabela decyzji w tych samych grupach co lista (pierwsze porównanie wraca do swojej grupy).
  const grupyDecyzji = GRUPY_SKROTOW
    .map((g) => ({ etykieta: en ? g.en : g.pl, lista: lista.filter((p) => g.slugi.includes(p.slug)) }))
    .filter((g) => g.lista.length);
  const pozaGrupami = lista.filter((p) => !grupyDecyzji.some((g) => g.lista.includes(p)));
  if (pozaGrupami.length) grupyDecyzji.push({ etykieta: null, lista: pozaGrupami });
  return (
    <main className="porown-strona hub-strona" style={{ backgroundColor: 'var(--w-papier)', color: 'var(--w-tusz)', minHeight: '100vh' }}>
      <Header />
      <Breadcrumbs pl="Porównania" en="Comparisons" />
      <SchemaHuba lista={lista} HUB={HUB} locale={locale} />

      <div className="container hub-glowa hub-hero">
        <div>
          <div className="section-tag">{t.tag}</div>
          <h1 className={klasaH1(HUB.h1)}>
          {HUB.h1}
          </h1>
        </div>
        <div className="hub-hero-bok">
          <Byline sciezka={HUB.sciezka} data={HUB.updated} takzeEn style={{ margin: '0 0 1rem' }} />
          <p className="hub-lead">{HUB.lead}</p>
        </div>
        <nav className={`${kosm.pasekSkrotow} hub-skroty`} aria-label={en ? 'Jump to comparison group or section' : 'Przejdź do grupy porównań lub sekcji'}>
          {skrotyGrup.map((g) => (
            <a key={g.klucz} href={g.href} className={kosm.pigulkaSkrotu}>
              <span>{g.etykieta}</span>
              <span className={kosm.pigulkaKod} aria-hidden="true">{g.liczba}</span>
            </a>
          ))}
          <a href="#przed-jaka-decyzja" className={kosm.pigulkaSkrotu}>
            <span>{en ? 'Decision matrix' : 'Tabela decyzji'}</span>
            <span className={kosm.pigulkaKod} aria-hidden="true">↓</span>
          </a>
          <a href="#zanim-wybierzesz" className={kosm.pigulkaSkrotu}>
            <span>{en ? 'Before switching' : 'Przed zmianą'}</span>
            <span className={kosm.pigulkaKod} aria-hidden="true">↓</span>
          </a>
        </nav>
      </div>

      <div id="lista-porownan" className="container hub-porownan" role="region" aria-labelledby="lista-porownan-naglowek">
        <h2 id="lista-porownan-naglowek" className="hub-h2">{t.h2Lista}</h2>
        {pierwsze && (
          <div id={`porownanie-${pierwsze.slug}`} className="hub-pierwsze">
            <Naprzeciw porownanie={pierwsze} bezWiersza />
            <Rzedy pozycje={[{ ...pozycja(pierwsze), id: undefined }]} />
          </div>
        )}
        {grupy.map((g) => (
          <div key={g.klucz} className="hub-grupa">
            {g.etykieta && <p className="hub-grupa-nazwa">{g.etykieta}</p>}
            <Rzedy pozycje={g.lista.map(pozycja)} />
          </div>
        ))}
      </div>

      <div id="przed-jaka-decyzja" className="hub-pas" role="region" aria-labelledby="przed-jaka-decyzja-naglowek">
        <div className="container">
          <h2 id="przed-jaka-decyzja-naglowek" className="hub-h2">{t.h2Decyzja}</h2>
          <CompareTable
            id="tabela-decyzji"
            caption={t.caption}
            columns={[
              { key: 'pytanie', label: t.kolumny.pytanie },
              { key: 'porownanie', label: t.kolumny.porownanie },
              { key: 'skrot', label: t.kolumny.skrot },
            ]}
            rows={grupyDecyzji.flatMap((g) => g.lista.map((p) => ({
              id: p.slug,
              grupa: g.etykieta ?? undefined,
              pytanie: p.decyzja.pytanie,
              porownanie: <Link href={`/porownania/${p.slug}`} style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>{p.nazwaKarty}</Link>,
              skrot: p.decyzja.skrot,
            })))}
          />
        </div>
      </div>

      <div className="container hub-dol kolumny-tekstu">
        <div id="metoda" role="region" aria-labelledby="metoda-naglowek">
          <h2 id="metoda-naglowek" className="hub-h2">{t.h2Metoda}</h2>
          <p className={styles.tresc} style={{ margin: 0 }}>{akapitMetodyHubaDla(locale)}</p>
        </div>

        <div id="zanim-wybierzesz" role="region" aria-labelledby="zanim-wybierzesz-naglowek">
          <h2 id="zanim-wybierzesz-naglowek" className="hub-h2">{t.h2Zanim}</h2>
          {en ? (
            <ul className={styles.tresc} style={{ margin: 0, paddingLeft: '1.25rem', display: 'grid', gap: '0.75rem' }}>
              <li>
                <Link href="/zmiana-agencji-seo">Switching SEO agency without penalties</Link>: a {CHECKLIST_COUNT}-point checklist of what to take from your current agency before you terminate the contract.
              </li>
              <li>
                <Link href="/panel-klienta">Client portal</Link>: what you will see after you sign with us, from keyword positions to the work log.
              </li>
              <li>
                <Link href={{ pathname: '/cennik-pozycjonowania', hash: 'uczciwa-umowa' }}>A fair contract: six rules</Link> on the notice period, fees and ownership of accounts, content and links.
              </li>
            </ul>
          ) : (
          <ul className={styles.tresc} style={{ margin: 0, paddingLeft: '1.25rem', display: 'grid', gap: '0.75rem' }}>
            <li>
              <Link href="/zmiana-agencji-seo">Zmiana agencji SEO bez kar</Link>: checklista {CHECKLIST_COUNT} punktów, czyli co zabrać od obecnej agencji przed wypowiedzeniem umowy.
            </li>
            <li>
              <Link href="/panel-klienta">Panel klienta</Link>: co zobaczysz po podpisaniu umowy z nami, od pozycji fraz po dziennik prac.
            </li>
            <li>
              <Link href="/cennik-pozycjonowania#uczciwa-umowa">Uczciwa umowa: sześć zasad</Link> dotyczących okresu wypowiedzenia, opłat i własności kont, treści oraz linków.
            </li>
          </ul>
          )}
        </div>
      </div>

      <BlokCta cta={HUB.cta} dataCta="porownania_hub_cta" locale={locale} />
      <Contact isMainContent />
      <Footer />
    </main>
  );
}
