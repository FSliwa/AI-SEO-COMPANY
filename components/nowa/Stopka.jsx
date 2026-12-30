'use client';

// Stopka nowej strony. Linki, teksty, warunki języków i publikacji jak w components/Footer.jsx (stary komponent
// zostaje bez zmian). Na telefonie grupy linków w <details>; dane firmy, telefon i e-mail zawsze widoczne.
import { useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import NextLink from 'next/link';
import { usePathname, getPathname } from '@/i18n/routing';
import { Link } from './Lacze';
import { tr } from '@/lib/shellDe';
import { maWersjeDe, STRONY_DE } from '@/lib/stronyDe';
import { homeHash } from '@/lib/anchors';
import { tylkoPl, celPrzelacznikaEn } from '@/lib/plOnly';
import { blogPosts, isPostAvailableIn } from '@/lib/blogPosts';
import { hrefJesliOpublikowana } from '@/lib/publikacja';
import { track } from '@/lib/track';
import { GODZINY_TEKST } from '@/lib/godziny';
import { BIURO, SIEDZIBA, ETYKIETY, REJESTR, adresLinia } from '@/lib/firma';
import { TELEFON, MAIL } from './useMenu';
import './stopka.css';

// Kod pocztowy, numer lokalu i zakres godzin nie łamią się na łączniku.
const bezLamania = (tekst) => String(tekst).split(/(\S+-\S+)/).map((cz, i) => (i % 2 ? <span key={i} className="st-razem">{cz}</span> : cz));

function Grupa({ nazwa, children }) {
  return (
    <details className="st-grupa" open>
      <summary>{nazwa}</summary>
      <ul>{children}</ul>
    </details>
  );
}

export default function Stopka() {
  const lang = useLocale();
  const navT = useTranslations('nav');
  const t = useTranslations('footer');
  const pathname = usePathname();
  const params = useParams();
  const sciezka = pathname && pathname.includes('[')
    ? pathname.replace(/\[(?:\.\.\.)?([^\]]+)\]/g, (_, klucz) => {
      const v = params?.[klucz];
      return Array.isArray(v) ? v.join('/') : String(v ?? '');
    })
    : pathname;
  // Link tylko do strony, która istnieje w tym języku i jest opublikowana; inaczej brak pozycji.
  const deTylko = lang === 'de' && (STRONY_DE[sciezka]?.tylkoDe === true || !STRONY_DE[sciezka]);
  const naDe = (href) => lang !== 'de' || maWersjeDe(href);
  const hrefStopki = (href) => (lang === 'de' ? (maWersjeDe(href) ? href : null) : ((lang === 'pl' || !tylkoPl(href)) ? hrefJesliOpublikowana(href) : null));
  const hrefSprawdzarki = hrefStopki('/sprawdz-widocznosc-w-ai');
  const hrefZmianyAgencji = hrefStopki('/zmiana-agencji-seo');
  const hrefPorownan = hrefStopki('/porownania');
  const hrefNarzedzi = hrefStopki('/narzedzia');
  const hrefRaportow = hrefStopki('/raporty-ai');
  const hrefWizytowki = hrefStopki('/pozycjonowanie-wizytowki-google');
  const hrefCopywritingu = hrefStopki('/copywriting-seo');
  const hrefLinkBuildingu = hrefStopki('/link-building');
  const hrefWordpress = hrefStopki('/pozycjonowanie-wordpress');
  const hrefWebflow = hrefStopki('/pozycjonowanie-webflow');
  const hrefMazowsze = hrefStopki('/pozycjonowanie-stron-mazowsze');
  const drugiJezyk = lang === 'pl' ? 'en' : 'pl';
  const zmianaJezyka = (to) => () => track('language_switch', { from: lang, to, page_path: pathname });
  const numer = lang === 'pl' ? '518 815 055' : '+48 518 815 055';

  // Telefon: grupy zwinięte. Komputer: zawsze otwarte, a nagłówek grupy nie jest przystankiem Tab.
  const ref = useRef(null);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767.98px)');
    const ustaw = () => ref.current?.querySelectorAll('.st-grupa').forEach((d) => {
      d.open = !mq.matches;
      d.firstElementChild.tabIndex = mq.matches ? 0 : -1;
    });
    ustaw();
    mq.addEventListener('change', ustaw);
    return () => mq.removeEventListener('change', ustaw);
  }, [sciezka]);

  // Gdy stopka jest na ekranie, pływający przycisk zgody się chowa (ustawienia są w stopce).
  useEffect(() => {
    const o = new IntersectionObserver(([w]) => document.body.classList.toggle('stopka-w-oknie', w.isIntersecting));
    o.observe(ref.current);
    return () => { o.disconnect(); document.body.classList.remove('stopka-w-oknie'); };
  }, []);

  return (
    <footer className="st pole-czarne" ref={ref}>
      <div className="st-gora szer">
        <a href={`tel:${TELEFON}`} className="pasek st-tel" data-cta="footer">{numer}</a>
        <a href={`mailto:${MAIL}`} className="st-mail" data-cta="footer">{MAIL}</a>
      </div>

      <div className="st-kolumny szer">
        <Grupa nazwa={tr(lang, 'Nawigacja', 'Navigation')}>
          <li><Link href="/o-nas" prefetch={false}>{tr(lang, 'O nas (E-E-A-T)', 'About Us')}</Link></li>
          <li><Link href="/pozycjonowanie-stron-internetowych" prefetch={false}>{tr(lang, 'Pozycjonowanie stron', 'SEO Services')}</Link></li>
          <li><Link href="/audyt-seo" prefetch={false}>{tr(lang, 'Audyt SEO', 'SEO Audit')}</Link></li>
          <li><Link href="/cennik-pozycjonowania" prefetch={false}>{navT('pricing')}</Link></li>
          {naDe('/blog') && <li><Link href="/blog" prefetch={false}>{lang === 'pl' ? 'Blog SEO' : 'SEO Blog'}</Link></li>}
          {naDe('/panel-klienta') && <li><Link href="/panel-klienta" prefetch={false}>{tr(lang, 'Panel klienta', 'Client Portal')}</Link></li>}
          {hrefSprawdzarki && <li><Link href={hrefSprawdzarki} prefetch={false}>{tr(lang, 'Sprawdź widoczność w AI', 'AI visibility check')}</Link></li>}
          {hrefZmianyAgencji && <li><Link href={hrefZmianyAgencji} prefetch={false}>{tr(lang, 'Zmiana agencji SEO', 'Switching SEO agencies')}</Link></li>}
          {hrefPorownan && <li><Link href={hrefPorownan} prefetch={false}>{tr(lang, 'Porównania', 'Comparisons')}</Link></li>}
          {hrefNarzedzi && <li><Link href={hrefNarzedzi} prefetch={false}>{tr(lang, 'Narzędzia', 'Free tools')}</Link></li>}
          {hrefRaportow && <li><Link href={hrefRaportow} prefetch={false}>{tr(lang, 'Raporty i dane', 'Research & Data')}</Link></li>}
          {lang === 'de' ? (() => {
            const postDe = blogPosts.find((p) => p.slug === sciezka);
            const celPl = deTylko ? '/' : (postDe ? (isPostAvailableIn(postDe, 'pl') ? sciezka : '/blog') : sciezka);
            const celEn = deTylko ? '/' : (postDe ? (isPostAvailableIn(postDe, 'en') ? sciezka : '/blog') : (tylkoPl(sciezka) ? celPrzelacznikaEn(sciezka) : sciezka));
            return (
              <>
                <li><NextLink href={getPathname({ href: celPl, locale: 'pl' })} hrefLang="pl" lang="pl" prefetch={false} onClick={zmianaJezyka('pl')}>Wersja polska</NextLink></li>
                <li><NextLink href={getPathname({ href: celEn, locale: 'en' })} hrefLang="en" lang="en" prefetch={false} onClick={zmianaJezyka('en')}>English version</NextLink></li>
              </>
            );
          })() : (
            <li><NextLink href={getPathname({ href: '/', locale: drugiJezyk })} hrefLang={drugiJezyk} lang={drugiJezyk} prefetch={false} onClick={zmianaJezyka(drugiJezyk)}>{tr(lang, 'English version', 'Wersja polska')}</NextLink></li>
          )}
          {lang !== 'de' && maWersjeDe(sciezka) && (
            <li><NextLink href={getPathname({ href: sciezka, locale: 'de' })} hrefLang="de" lang="de" prefetch={false} onClick={zmianaJezyka('de')}>Deutsche Version</NextLink></li>
          )}
        </Grupa>

        <Grupa nazwa={lang === 'de' ? 'SEO Leistungen' : tr(lang, 'Usługi SEO', 'SEO Services')}>
          <li><Link href="/pozycjonowanie-stron-internetowych" prefetch={false}>{tr(lang, 'Pozycjonowanie stron WWW', 'Website SEO')}</Link></li>
          <li><Link href="/audyt-seo" prefetch={false}>{tr(lang, 'Audyt SEO i analiza', 'SEO Audit & Analysis')}</Link></li>
          {naDe('/projektowanie-stron-internetowych') && <li><Link href="/projektowanie-stron-internetowych" prefetch={false}>{tr(lang, 'Projektowanie stron WWW', 'Web Design')}</Link></li>}
          {naDe('/seo-lokalne-warszawa') && <li><Link href="/seo-lokalne-warszawa" prefetch={false}>{tr(lang, 'SEO Lokalne Warszawa', 'Local SEO Warsaw')}</Link></li>}
          {hrefWizytowki && <li><Link href={hrefWizytowki} prefetch={false}>{tr(lang, 'Pozycjonowanie wizytówki Google', 'Google Business Profile')}</Link></li>}
          {hrefCopywritingu && <li><Link href={hrefCopywritingu} prefetch={false}>{tr(lang, 'Copywriting SEO', 'SEO Copywriting')}</Link></li>}
          {hrefLinkBuildingu && <li><Link href={hrefLinkBuildingu} prefetch={false}>{tr(lang, 'Link building', 'Link Building')}</Link></li>}
          {hrefWordpress && <li><Link href={hrefWordpress} prefetch={false}>{tr(lang, 'Pozycjonowanie WordPress', 'WordPress SEO')}</Link></li>}
          {hrefWebflow && <li><Link href={hrefWebflow} prefetch={false}>{tr(lang, 'Pozycjonowanie Webflow', 'Webflow SEO')}</Link></li>}
          {hrefMazowsze && <li><Link href={hrefMazowsze} prefetch={false}>{tr(lang, 'Pozycjonowanie Mazowsze', 'Local SEO Mazovia')}</Link></li>}
          <li><Link href="/pozycjonowanie-w-ai" prefetch={false}>{tr(lang, 'Pozycjonowanie w AI', 'AI Search Optimization')}</Link></li>
          {lang === 'pl' && <li><Link href="/pozycjonowanie-stron-w-niemczech" prefetch={false}>Pozycjonowanie w Niemczech</Link></li>}
          {lang === 'en' && <li><NextLink href="/en/ai-visibility-tracking" prefetch={false}>AI Visibility Tracking</NextLink></li>}
          {lang === 'en' && <li><NextLink href="/en/b2b-seo-agency" prefetch={false}>B2B SEO Agency</NextLink></li>}
          {lang === 'en' && <li><NextLink href="/en/seo-agency-poland" prefetch={false}>SEO Agency in Poland</NextLink></li>}
        </Grupa>

        {/* Telefon i e-mail z tej grupy stoją na górze stopki (biały pasek). */}
        <Grupa nazwa={tr(lang, 'Kontakt', 'Contact')}>
          <li><address>{ETYKIETY.biuro[lang]}: {bezLamania(adresLinia(BIURO, lang))}</address></li>
          <li><Link href={homeHash('kontakt', lang)} data-cta="footer">{tr(lang, 'Formularz Wyceny', 'Get Proposal Form')}</Link></li>
          <li><Link href="/cookies" prefetch={false}>{tr(lang, 'Polityka Prywatności', 'Privacy Policy')}</Link></li>
          <li><Link href="/regulamin" prefetch={false}>{tr(lang, 'Regulamin', 'Terms of Service')}</Link></li>
          {lang === 'de' && <li><Link href="/impressum" prefetch={false}>Impressum</Link></li>}
          {/* Stałe wejście do ustawień zgody (na telefonie pływający przycisk jest ukryty). */}
          <li><button type="button" onClick={() => window.dispatchEvent(new CustomEvent('aiseo:ustawienia-zgody'))}>{tr(lang, 'Ustawienia cookies', 'Cookie settings')}</button></li>
        </Grupa>

        <div className="st-firma">
          <Link href="/" className="st-marka">AI SEO COMPANY</Link>
          <p>{t('desc')}</p>
          {/* Art. 300(5) KSH: firma, siedziba i adres, sąd, KRS, NIP i kapitał akcyjny P.S.A. */}
          <address>
            <p><strong>AI SEO COMPANY</strong> {tr(lang, 'to marka należąca do:', 'is a brand of:')}</p>
            <p>AI SIGNALS COMPANY Prosta Spółka Akcyjna</p>
            <p>{ETYKIETY.siedziba[lang]}: {bezLamania(adresLinia(SIEDZIBA, lang))}</p>
            <p>{lang === 'de' ? 'Amtsgericht für die Hauptstadt Warschau, XII. Wirtschaftsabteilung des KRS' : (REJESTR.sad[lang] || REJESTR.sad.en)}</p>
            <p>KRS: {REJESTR.krs} · NIP: {REJESTR.nip} · REGON: {REJESTR.regon}</p>
            <p>{lang === 'de' ? 'Aktienkapital:' : tr(lang, 'Kapitał akcyjny:', 'Share capital:')}{' '}{REJESTR.kapital[lang] || REJESTR.kapital.en}</p>
          </address>
          <p>{tr(lang, 'Godziny otwarcia:', 'Opening hours:')} {bezLamania(GODZINY_TEKST[lang])}</p>
        </div>
      </div>

      <p className="st-prawa szer">{t('rights')}</p>

      {/* Wielkie logo ucięte dolną krawędzią. Ozdoba: nazwę niosą link i dane wyżej. */}
      <div className="st-logo szer" aria-hidden="true">
        <div className="st-logo-rzad">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/nowa/znak-bez-tla-kolor-na-ciemne.svg" alt="" width={968} height={935} />
          <span>AI SEO COMPANY</span>
        </div>
      </div>
    </footer>
  );
}
