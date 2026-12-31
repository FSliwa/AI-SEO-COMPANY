import './blog.css';
import { getTranslations } from 'next-intl/server';
import { Link } from './Lacze';
import { postsForLocale } from '@/lib/blogPosts';
import { rozbijDate, wszystkieWpisy } from '@/lib/nowa/blog';
import Tytul from './Tytul';
import Ikona from './Ikony';
import Figura from '@/components/Figura';
import { figuraWpisu } from '@/lib/figuraWpisu';

const TEMATY = [
  { href: '/blog/technical-seo-audit-checklist', pl: 'Techniczne SEO', en: 'Technical SEO' },
  { href: '/pozycjonowanie-w-ai', pl: 'Widoczność w AI', en: 'AI Visibility' },
  { href: '/blog/ile-kosztuje-seo-w-polsce-cennik-i-pakiety-2026', pl: 'Cenniki i ROI', en: 'Pricing & ROI' },
];

// Blog na stronie głównej: najnowszy wpis jako duże pole z rysunkiem tematu, dwa kolejne obok, mniejsze.
export default async function BlogGlowna({ lang = 'pl' }) {
  if (lang === 'de') return null; // wersja niemiecka nie ma tej sekcji
  const t = await getTranslations({ locale: lang, namespace: 'blog' });
  const pl = lang === 'pl';
  const wszystkie = postsForLocale(lang);
  // bezGlownej (lib/blogPosts.js): wpis ukryty na liście strony głównej decyzją właściciela z 18.11.2026.
  const wpisy = wszystkie.filter((p) => !p.bezGlownej).sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);

  return (
    <section className="nb pole-biale" id="blog">
      <div className="szer nb-gora">
        <Tytul
          nad={t('tag')}
          wstep={(
            <>
              <p>{t('subtitle')}</p>
              <nav className="nb-tematy" aria-label={pl ? 'Główne kategorie bazy wiedzy' : 'Main knowledge hub categories'}>
                {TEMATY.map((x) => <Link href={x.href} className="odnosnik" key={x.href}>{x[lang]}</Link>)}
              </nav>
            </>
          )}
        >
          {/* Łącznik w tytule nie zaczyna wiersza. */}
          {t('title').replace(' - ', '\u00A0- ')}
        </Tytul>
      </div>

      <ul className="nb-lista szer">
        {wpisy.map((p, i) => {
          const { dzien, reszta } = rozbijDate(pl ? p.displayDatePl : p.displayDateEn);
          const czas = pl ? p.readMinPl : p.readMinEn;
          return (
            <li className={i ? 'nb-wpis' : 'nb-wpis nb-wpis--duzy'} key={p.slug}>
                <span className="nb-obraz" data-motyw={i ? 'brzoskwinia' : 'pomarancz'}><Figura nazwa={figuraWpisu(p.slug)} /></span>
                <time className="nb-data" dateTime={p.date}>
                  <span className="nb-dzien">{dzien}</span>{' '}
                  <span className="nb-miesiac">{reszta}</span>
                </time>
                <div className="nb-tresc">
                  <h3><Link href={p.slug} className="nb-link">{pl ? p.titlePl : p.titleEn}</Link></h3>
                  <p>{pl ? p.descPl : p.descEn}</p>
                </div>
                <p className="nb-czas">
                  <span>{pl ? 'Poradnik' : 'Guide'}</span>
                  {czas ? <span>{pl ? `Czas czytania: ${czas} min` : `Read time: ${czas} min`}</span> : null}
                </p>
                <span className="nb-strzalka"><Ikona nazwa="strzalka" /></span>
            </li>
          );
        })}
      </ul>

      <div className="szer nb-dol">
        <Link href="/blog" className="odnosnik nb-wszystkie">{wszystkieWpisy(lang, wszystkie.length)}</Link>
      </div>
    </section>
  );
}
