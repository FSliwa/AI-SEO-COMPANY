import './cennik.css';
import { useTranslations } from 'next-intl';
import { hash, sectionId } from '@/lib/anchors';
import { Link } from './Lacze';
import { panelDemoUrl } from '@/lib/panel';
import { PAKIETY, SLOWNICZEK, W_CENIE, ZAKRES, TEKSTY_DE } from '@/lib/nowa/cennik';
import Tytul from './Tytul';
import Guzik from './Guzik';
import Zwin from './Zwin';
import Obietnica from './Obietnica';

// Cennik: trzy pola od krawędzi do krawędzi zamiast trzech kart. Premium wystaje w górę o pas z plakietką.
// naPodstronie: cennik powtórzony na stronie usługi stoi w <aside data-nosnippet> (jak dotąd), z linkami do pełnego cennika i panelu.
export default function Cennik({ lang, naPodstronie = false }) {
  // DE: teksty z danych, nie z messages; na podstronie zwykła sekcja #preise (jak dotąd, bez data-nosnippet i linków).
  const de = lang === 'de';
  const tlumacz = useTranslations('pricing');
  const t = de ? (klucz) => TEKSTY_DE[klucz] : tlumacz;
  const aside = naPodstronie && !de;
  const Tag = aside ? 'aside' : 'section';
  const dodatki = aside ? { 'data-nosnippet': 'true', 'aria-label': lang === 'pl' ? 'Cennik' : 'Pricing' } : {};
  return (
    <Tag className="nc pole-biale" id={de && naPodstronie ? 'preise' : sectionId('cennik', lang)} lang={de ? 'de' : undefined} {...dodatki}>
      <div className="szer nc-gora">
        <Tytul nad={t('tag')} wstep={t('subtitle')}>{t('title')}</Tytul>
      </div>
      <div className="nc-pola">
        {PAKIETY[lang].map((p) => {
          const nazwa = p.nazwa ?? t(`${p.id}Title`);
          return (
          <article key={p.id} className={`nc-pole pole-${p.pole} nc-pole--${p.id}`}>
            <p className="nc-plakietka">{p.plakietka ?? W_CENIE[lang]}</p>
            <h3>{nazwa}</h3>
            <p className="nc-rodzaj">{p.rodzaj}, {p.cel}</p>
            <p className="nc-kwota">
              <span className="nc-etykieta">{p.etykieta}</span>
              <span className="nc-cena">{p.od && <small>{p.od}</small>} {p.cena ?? t(`${p.id}Price`)}</span>{' '}
              <span className="nc-okres">{p.okres ?? t(`${p.id}Period`)}</span>
            </p>
            <p className="pasek nc-pasek">{p.pasek ?? t(p.paskiZ)}</p>
            <ul className="nc-skrot">
              {p.skrot.map((x) => <li key={x}>{x}</li>)}
              {p.id !== 'booster' && <li className="nc-slownik">{SLOWNICZEK[lang]}</li>}
            </ul>
            <Guzik href={hash('kontakt', lang)} jasny={p.pole === 'czarne'} data-cta={de ? 'de_pricing' : 'pricing'} data-plan={p.id}>
              {t('btnChoose')}<span className="ukryte"> {nazwa}</span>
            </Guzik>
            <p className="nc-opis">{p.opis ?? t(`${p.id}Desc`)}</p>
            <Zwin className="nc-zakres">
              <summary>{ZAKRES[lang]}</summary>
              <ul>{p.zakres.map((x) => <li key={x}>{x}</li>)}</ul>
            </Zwin>
            {p.dol.length > 0 && <p className="przypis nc-dol">{p.dol.join(' · ')}</p>}
          </article>
          );
        })}
      </div>
      <div className="szer nc-dolem">
        {!naPodstronie && <Obietnica lang={lang} />}
        <p className="przypis nc-nota">{t('note')}</p>
        {aside && (
          <p className="nc-linki">
            <Link href="/cennik-pozycjonowania" className="odnosnik" data-cta="pricing_full_page">
              {lang === 'pl' ? 'Pełny cennik pozycjonowania stron i porównanie pakietów' : 'Full SEO pricing and package comparison'}
            </Link>
            <Link href="/panel-klienta" className="odnosnik" data-cta="pricing_panel_page">{lang === 'pl' ? 'Co widzisz w panelu klienta' : 'What you see in the client portal'}</Link>
            <a href={panelDemoUrl(lang)} className="odnosnik" data-cta="pricing_panel_demo">{lang === 'pl' ? 'Otwórz demo bez logowania' : 'Open the demo, no login'}</a>
          </p>
        )}
      </div>
    </Tag>
  );
}
