'use client';

// Stopka: jedno menu z całą nawigacją serwisu (źródło: useMenu.js). Linki spoza menu nagłówka dochodzą do swoich grup, o ile ich
// tekst jeszcze w menu nie stoi. Kolejność: telefon i e-mail, pas z social mediami, menu, dane firmy. Na telefonie grupy w <details>.
import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import NextLink from 'next/link';
import { getPathname } from '@/i18n/routing';
import { Link } from './Lacze';
import { tr } from '@/lib/shellDe';
import { maWersjeDe, STRONY_DE } from '@/lib/stronyDe';
import { tylkoPl, celPrzelacznikaEn } from '@/lib/plOnly';
import { blogPosts, isPostAvailableIn } from '@/lib/blogPosts';
import { track } from '@/lib/track';
import { homeHash } from '@/lib/anchors';
import { GODZINY_TEKST } from '@/lib/godziny';
import { BIURO, SIEDZIBA, ETYKIETY, REJESTR, PROFILE_FIRMY, adresLinia } from '@/lib/firma';
import useMenu, { TELEFON, MAIL } from './useMenu';
import Ikona from './Ikony';
import './stopka.css';

// Kod pocztowy, numer lokalu i zakres godzin nie łamią się na łączniku.
const bezLamania = (tekst) => String(tekst).split(/(\S+-\S+)/).map((cz, i) => (i % 2 ? <span key={i} className="st-razem">{cz}</span> : cz));

// Tylko profile sprawdzone i wpisane do lib/firma.js.
const SPOLECZNOSCI = [
  { id: 'linkedin', nazwa: 'LinkedIn', href: PROFILE_FIRMY.linkedinFirma },
  { id: 'facebook', nazwa: 'Facebook', href: PROFILE_FIRMY.facebook },
].filter((s) => s.href);

function Grupa({ nazwa, id, children }) {
  return (
    <details className={`st-grupa st-grupa--${id}`} open>
      <summary>{nazwa}</summary>
      <ul>{children}</ul>
    </details>
  );
}

// Pozycja z useMenu: gotowy adres (kotwica, panel), adres DE albo klucz trasy.
function Cel({ l, className, children }) {
  const wspolne = { className, 'data-cta': l.cta };
  if (l.zewn) return <a href={l.zewn} {...wspolne}>{children}</a>;
  if (l.adres) return <NextLink href={l.adres} prefetch={false} {...wspolne}>{children}</NextLink>;
  return <Link href={l.hash ? { pathname: l.href, hash: l.hash } : l.href} prefetch={false} {...wspolne}>{children}</Link>;
}

export default function Stopka() {
  const t = useTranslations('footer');
  const navT = useTranslations('nav');
  const { lang, x, sciezka, naDe, hrefMenu, grupyMenu, kafle, jezyki, onLangClick, logowanie } = useMenu();
  const numer = lang === 'pl' ? '518 815 055' : '+48 518 815 055';
  const deTylko = lang === 'de' && (STRONY_DE[sciezka]?.tylkoDe === true || !STRONY_DE[sciezka]);
  const hrefSprawdzarki = hrefMenu('/sprawdz-widocznosc-w-ai');
  const hrefZmianyAgencji = hrefMenu('/zmiana-agencji-seo');
  const hrefPorownan = hrefMenu('/porownania');
  const hrefNarzedzi = hrefMenu('/narzedzia');
  const hrefRaportow = hrefMenu('/raporty-ai');
  const hrefWizytowki = hrefMenu('/pozycjonowanie-wizytowki-google');
  const hrefCopywritingu = hrefMenu('/copywriting-seo');
  const hrefLinkBuildingu = hrefMenu('/link-building');
  const hrefWordpress = hrefMenu('/pozycjonowanie-wordpress');
  const hrefWebflow = hrefMenu('/pozycjonowanie-webflow');
  const hrefMazowsze = hrefMenu('/pozycjonowanie-stron-mazowsze');
  const drugiJezyk = lang === 'pl' ? 'en' : 'pl';
  const zmianaJezyka = (to) => () => track('language_switch', { from: lang, to, page_path: sciezka });

  // Linki stopki, których nie ma w menu nagłówka. Zostają wszystkie różne teksty; powtórzone teksty wypadają.
  const wMenu = new Set(grupyMenu.flatMap((g) => g.linki.map((l) => l.tekst)));
  const tylkoNowe = (lista) => lista.filter((l) => l && !wMenu.has(l.tekst) && wMenu.add(l.tekst));
  const uslugiSeo = tylkoNowe([
    { id: 'st-0', href: '/pozycjonowanie-stron-internetowych', tekst: tr(lang, 'Pozycjonowanie stron WWW', 'Website SEO') },
    { id: 'st-1', href: '/audyt-seo', tekst: tr(lang, 'Audyt SEO i analiza', 'SEO Audit & Analysis') },
    naDe('/projektowanie-stron-internetowych') && { id: 'st-2', href: '/projektowanie-stron-internetowych', tekst: tr(lang, 'Projektowanie stron WWW', 'Web Design') },
    naDe('/seo-lokalne-warszawa') && { id: 'st-3', href: '/seo-lokalne-warszawa', tekst: tr(lang, 'SEO Lokalne Warszawa', 'Local SEO Warsaw') },
    hrefWizytowki && { id: 'st-4', href: hrefWizytowki, tekst: tr(lang, 'Pozycjonowanie wizytówki Google', 'Google Business Profile') },
    hrefCopywritingu && { id: 'st-5', href: hrefCopywritingu, tekst: tr(lang, 'Copywriting SEO', 'SEO Copywriting') },
    hrefLinkBuildingu && { id: 'st-6', href: hrefLinkBuildingu, tekst: tr(lang, 'Link building', 'Link Building') },
    hrefWordpress && { id: 'st-7', href: hrefWordpress, tekst: tr(lang, 'Pozycjonowanie WordPress', 'WordPress SEO') },
    hrefWebflow && { id: 'st-8', href: hrefWebflow, tekst: tr(lang, 'Pozycjonowanie Webflow', 'Webflow SEO') },
    hrefMazowsze && { id: 'st-9', href: hrefMazowsze, tekst: tr(lang, 'Pozycjonowanie Mazowsze', 'Local SEO Mazovia') },
    { id: 'st-10', href: '/pozycjonowanie-w-ai', tekst: tr(lang, 'Pozycjonowanie w AI', 'AI Search Optimization') },
    lang === 'pl' && { id: 'st-11', href: '/pozycjonowanie-stron-w-niemczech', tekst: 'Pozycjonowanie w Niemczech' },
    lang === 'en' && { id: 'st-12', adres: '/en/ai-visibility-tracking', tekst: 'AI Visibility Tracking' },
    lang === 'en' && { id: 'st-13', adres: '/en/b2b-seo-agency', tekst: 'B2B SEO Agency' },
    lang === 'en' && { id: 'st-14', adres: '/en/seo-agency-poland', tekst: 'SEO Agency in Poland' },
  ]);
  const nawigacja = tylkoNowe([
    { id: 'st-0', href: '/o-nas', tekst: tr(lang, 'O nas (E-E-A-T)', 'About Us') },
    { id: 'st-1', href: '/pozycjonowanie-stron-internetowych', tekst: tr(lang, 'Pozycjonowanie stron', 'SEO Services') },
    { id: 'st-2', href: '/audyt-seo', tekst: tr(lang, 'Audyt SEO', 'SEO Audit') },
    { id: 'st-3', href: '/cennik-pozycjonowania', tekst: navT('pricing') },
    naDe('/blog') && { id: 'st-4', href: '/blog', tekst: lang === 'pl' ? 'Blog SEO' : 'SEO Blog' },
    naDe('/panel-klienta') && { id: 'st-5', href: '/panel-klienta', tekst: tr(lang, 'Panel klienta', 'Client Portal') },
    hrefSprawdzarki && { id: 'st-6', href: hrefSprawdzarki, tekst: tr(lang, 'Sprawdź widoczność w AI', 'AI visibility check') },
    hrefZmianyAgencji && { id: 'st-7', href: hrefZmianyAgencji, tekst: tr(lang, 'Zmiana agencji SEO', 'Switching SEO agencies') },
    hrefPorownan && { id: 'st-8', href: hrefPorownan, tekst: tr(lang, 'Porównania', 'Comparisons') },
    hrefNarzedzi && { id: 'st-9', href: hrefNarzedzi, tekst: tr(lang, 'Narzędzia', 'Free tools') },
    hrefRaportow && { id: 'st-10', href: hrefRaportow, tekst: tr(lang, 'Raporty i dane', 'Research & Data') },
  ]);
  // Krótkie grupy razem w pierwszej kolumnie, żeby kolumny miały podobną wysokość.
  const KOLEJNOSC = ['start', 'ai', 'wiedza', 'uslugi', 'narzedzia', 'firma'];
  const grupy = [...grupyMenu].sort((a, b) => KOLEJNOSC.indexOf(a.id) - KOLEJNOSC.indexOf(b.id)).map((g) => ({ ...g, linki: [...g.linki, ...(g.id === 'uslugi' ? uslugiSeo : g.id === 'firma' ? nawigacja : [])].map((l) => ({ ...l, id: `${g.id}-${l.id}` })) }));

  // Telefon: otwarta tylko pierwsza grupa. Komputer: wszystkie, a nagłówek grupy nie jest przystankiem Tab.
  const ref = useRef(null);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 47.99875em)');
    const ustaw = () => ref.current?.querySelectorAll('.st-grupa').forEach((d, i) => {
      d.open = !mq.matches || i === 0;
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
    <footer data-lastmod="pomin" className="st pole-czarne" ref={ref}>
      <div className="st-gora szer">
        <a href={`tel:${TELEFON}`} className="pasek st-tel" data-cta="footer">{numer}</a>
        <a href={`mailto:${MAIL}`} className="st-mail" data-cta="footer">{MAIL}</a>
      </div>

      <div className="st-pas szer">
        <ul className="st-spolecznosci" aria-label={x('Media społecznościowe', 'Social media', 'Soziale Medien')}>
          {SPOLECZNOSCI.map((s) => (
            <li key={s.id}>
              <a href={s.href} target="_blank" rel="me noopener" data-cta={`footer_${s.id}`} aria-label={`${s.nazwa}, AI SEO COMPANY (${x('nowa karta', 'new tab', 'neuer Tab')})`}>
                <span className="st-znak"><Ikona nazwa={s.id} /></span>
                <span>{s.nazwa} <span className="st-konto">AI SEO COMPANY</span></span>
              </a>
            </li>
          ))}
        </ul>
        <div className="st-pas-prawo">
          <nav className="st-jezyki" aria-label={x('Język strony', 'Site language', 'Sprache')}>
            {jezyki.map((j) => (
              <NextLink key={j.kod} href={j.href} hrefLang={j.kod} lang={j.kod} prefetch={false} aria-current={j.aktywny ? 'true' : undefined} onClick={() => onLangClick(j.kod)}>{j.nazwa}</NextLink>
            ))}
          </nav>
          <a href={logowanie} className="st-login" aria-label={x('Zaloguj się do panelu klienta', 'Log in to the client portal', 'Login im Kundenportal')}>
            <Ikona nazwa="osoba" />{x('Zaloguj się', 'Log in', 'Login')}
          </a>
        </div>
      </div>

      <div className="st-kafle szer">
        {kafle.map((k) => (
          <Cel key={k.id} l={k} className={`st-kafel st-kafel--${k.id}`}>
            <span>{k.tekst}</span>
            <span className="st-kafel-kolo"><Ikona nazwa={k.ikona} /></span>
          </Cel>
        ))}
      </div>

      <nav className="st-menu szer" aria-label={x('Menu główne', 'Main menu', 'Hauptmenü')}>
        {grupy.map((g) => (
          <Grupa key={g.id} id={g.id} nazwa={g.id === 'uslugi' ? x('Usługi SEO', 'SEO Services', 'SEO Leistungen') : g.etykieta}>
            {g.linki.map((l) => <li key={l.id}><Cel l={l}>{l.tekst}</Cel></li>)}
          </Grupa>
        ))}
        <Grupa id="kontakt" nazwa={tr(lang, 'Kontakt', 'Contact')}>
          <li><address>{ETYKIETY.biuro[lang]}: {bezLamania(adresLinia(BIURO, lang))}</address></li>
          <li><Link href={homeHash('kontakt', lang)} data-cta="footer">{tr(lang, 'Formularz Wyceny', 'Get Proposal Form')}</Link></li>
          <li><Link href="/cookies" prefetch={false}>{tr(lang, 'Polityka Prywatności', 'Privacy Policy')}</Link></li>
          <li><Link href="/regulamin" prefetch={false}>{tr(lang, 'Regulamin', 'Terms of Service')}</Link></li>
          {lang === 'de' && <li><Link href="/impressum" prefetch={false}>Impressum</Link></li>}
          {/* Stałe wejście do ustawień zgody (na telefonie pływający przycisk jest ukryty). */}
          <li><button type="button" onClick={() => window.dispatchEvent(new CustomEvent('aiseo:ustawienia-zgody'))}>{tr(lang, 'Ustawienia cookies', 'Cookie settings')}</button></li>
          <li><p>{tr(lang, 'Godziny otwarcia:', 'Opening hours:')} {bezLamania(GODZINY_TEKST[lang])}</p></li>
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
      </nav>

      <div className="st-firma szer">
        <div>
          <Link href="/" className="st-marka">AI SEO COMPANY</Link>
          <p>{t('desc')}</p>
        </div>
        {/* Art. 300(5) KSH: firma, siedziba i adres, sąd, KRS, NIP i kapitał akcyjny P.S.A. */}
        <address>
          <p><strong>AI SEO COMPANY</strong> {tr(lang, 'to marka należąca do:', 'is a brand of:')}</p>
          <p>AI SIGNALS COMPANY Prosta Spółka Akcyjna</p>
          <p>{ETYKIETY.siedziba[lang]}: {bezLamania(adresLinia(SIEDZIBA, lang))}</p>
        </address>
        <address>
          <p>{lang === 'de' ? 'Amtsgericht für die Hauptstadt Warschau, XII. Wirtschaftsabteilung des KRS' : (REJESTR.sad[lang] || REJESTR.sad.en)}</p>
          <p>KRS: {REJESTR.krs} · NIP: {REJESTR.nip} · REGON: {REJESTR.regon}</p>
          <p>{lang === 'de' ? 'Aktienkapital:' : tr(lang, 'Kapitał akcyjny:', 'Share capital:')}{' '}{REJESTR.kapital[lang] || REJESTR.kapital.en}</p>
        </address>
      </div>

      <p className="st-prawa szer">{t('rights')}</p>

      {/* Logo główne na zakończenie strony. Ozdoba: nazwę niosą link i dane wyżej. */}
      <div className="st-logo szer" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/marka/logo-na-ciemne.svg" alt="" width={560} height={136} loading="lazy" />
      </div>
    </footer>
  );
}
