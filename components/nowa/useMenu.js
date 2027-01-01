'use client';

// Logika nawigacji: wersje językowe, logowanie i linki. Korzystają z niej nagłówek (Naglowek.jsx: pozycjeNaw,
// grupyTelefonu, kontakt, goToContact, jestAktualna, grupaAktualna, tekstCta, demo) i stopka (Stopka.jsx: grupyMenu, kafle).
import { useParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { tr } from '@/lib/shellDe';
import { maWersjeDe, hrefDe, STRONY_DE } from '@/lib/stronyDe';
import { usePathname, useRouter, getPathname } from '@/i18n/routing';
import { track } from '@/lib/track';
import { blogPosts, isPostAvailableIn } from '@/lib/blogPosts';
import { hash, homeHash, przewinDoSekcji, przejdzDoSekcji, bezFormularza } from '@/lib/anchors';
import { tylkoPl, celPrzelacznikaEn } from '@/lib/plOnly';
import { tylkoEn, zamiennikPl } from '@/lib/stronyTylkoEn';
import { hrefJesliOpublikowana, wpisPublikacji } from '@/lib/publikacja';
import { panelDemoUrl, panelLoginUrl } from '@/lib/panel';

export const TELEFON = '+48518815055';
export const MAIL = 'kontakt@ai-seo-company.pl';

export default function useMenu() {
  const lang = useLocale();
  const t = useTranslations('nav');
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams();
  // usePathname z next-intl zwraca na trasach dynamicznych SZABLON klucza ('/porownania/[slug]');
  // sciezka = szablon z wstawionymi parametrami (bez tego Link rzuca błąd, a EN_ZAMIENNIK nie trafia).
  const sciezka = pathname && pathname.includes('[')
    ? pathname.replace(/\[(?:\.\.\.)?([^\]]+)\]/g, (_, klucz) => {
      const v = params?.[klucz];
      return Array.isArray(v) ? v.join('/') : String(v ?? '');
    })
    : pathname;

  // Przełącznik języka to link <a> (crawler widzi z każdej strony PL jej wersję EN). Cel nigdy nie kończy się 404:
  // artykuł bez tłumaczenia -> blog, strona tylko-PL -> odpowiednik EN, strona tylko-DE -> strona główna.
  const celPrzelacznika = (loc) => {
    if (loc === lang) return sciezka;
    if (lang === 'de' && (STRONY_DE[sciezka]?.tylkoDe || sciezka === '/de-platzhalter' || sciezka === '/de-404')) return '/';
    const post = blogPosts.find((p) => p.slug === sciezka);
    if (post) return isPostAvailableIn(post, loc) ? sciezka : '/blog';
    if (loc === 'pl' && tylkoEn(sciezka)) return zamiennikPl(sciezka);
    if (loc === 'en') {
      if (tylkoPl(sciezka)) return celPrzelacznikaEn(sciezka);
      if (sciezka.startsWith('/blog/') && wpisPublikacji(sciezka)) return '/blog';
    }
    return sciezka;
  };
  // Gotowy adres przez getPathname i zwykły next/link: Link next-intl z propem locale dokleja '/pl' (308).
  const hrefJezyka = (loc) => getPathname({ href: celPrzelacznika(loc), locale: loc });
  const onLangClick = (nowy) => {
    if (lang === nowy) return;
    // Sesja z USA przełączająca /en na polski to sygnał złego targetowania reklam.
    track('language_switch', { from: lang, to: nowy, page_path: sciezka });
  };
  const jezyki = [['pl', 'Polski'], ['en', 'English'], ...(maWersjeDe(sciezka) ? [['de', 'Deutsch']] : [])]
    .map(([kod, nazwa]) => ({ kod, nazwa, href: hrefJezyka(kod), aktywny: lang === kod }));

  // Pozycja tylko wtedy, gdy strona istnieje w tym języku i jest opublikowana (inaczej null).
  const naDe = (href) => lang !== 'de' || maWersjeDe(href);
  const hrefMenu = (href) => (lang === 'de' ? (maWersjeDe(href) ? href : null) : ((lang === 'pl' || !tylkoPl(href)) ? hrefJesliOpublikowana(href) : null));
  const pl = lang === 'pl';
  const de = lang === 'de';
  // Etykieta w trzech językach (DE ma własne słowa).
  const x = (p, e, d) => (de ? d : pl ? p : e);
  const hrefSprawdzarki = hrefMenu('/sprawdz-widocznosc-w-ai');
  const hrefWizytowki = hrefMenu('/pozycjonowanie-wizytowki-google');
  const hrefCopywritingu = hrefMenu('/copywriting-seo');
  const hrefLinkBuildingu = hrefMenu('/link-building');
  const hrefNarzedzi = hrefMenu('/narzedzia');
  const hrefDarmowegoAudytu = hrefMenu('/narzedzia/audyt-seo');
  const hrefPorownan = hrefMenu('/porownania');
  const hrefZmianyAgencji = hrefMenu('/zmiana-agencji-seo');

  // next-intl Link nie zna adresów DE nowych pozycji: pozycje z polem `adres` idą zwykłym NextLink.
  const wDe = (klucz, tekst) => ({ href: klucz, adres: hrefDe(klucz), tekst });
  // Formularz na tej stronie, a na stronach prawnych (bez formularza) na stronie głównej.
  const formularz = bezFormularza(sciezka) ? (de ? '/de#kontakt' : pl ? '/#kontakt' : '/en#contact') : hash('kontakt', lang);
  const wycena = t('cta').replace(/\s*→$/, '');
  const grupyMenu = [
    { id: 'start', etykieta: x('Zacznij tutaj', 'Start here', 'Hier starten'), linki: [
      { id: 'wycena', href: 'wycena', zewn: formularz, tekst: wycena, cta: 'footer_menu_quote' },
      { id: 'uslugi', href: homeHash('uslugi', lang), tekst: t('services') },
      { id: 'cennik', href: '/cennik-pozycjonowania', tekst: t('pricing') },
      // Ten sam cel co „Wyniki” w menu na komputerze: wyniki klientów, a nie „Dlaczego my” (1.01.2027).
      { id: 'wyniki', href: '/#portfolio', tekst: t('results') },
    ] },
    { id: 'uslugi', etykieta: x('Usługi', 'Services', 'Leistungen'), linki: [
      { id: 'pozycjonowanie', href: '/pozycjonowanie-stron-internetowych', tekst: tr(lang, 'Pozycjonowanie', 'SEO Services') },
      // Lokalne SEO zaraz po Pozycjonowaniu: kontrola fraz liczy „pozycjonowanie lokalne” na styku pozycji.
      { id: 'lokalne', href: naDe('/seo-lokalne-warszawa') ? '/seo-lokalne-warszawa' : null, tekst: tr(lang, 'Lokalne SEO', 'Local SEO') },
      { id: 'audyt', href: '/audyt-seo', tekst: tr(lang, 'Audyt SEO', 'SEO Audit') },
      { id: 'wizytowka', href: hrefWizytowki, tekst: tr(lang, 'Pozycjonowanie wizytówki Google', 'Google Business Profile') },
      { id: 'copywriting', href: hrefCopywritingu, tekst: tr(lang, 'Copywriting SEO', 'SEO Copywriting') },
      { id: 'linkbuilding', href: hrefLinkBuildingu, tekst: tr(lang, 'Link building', 'Link Building') },
      { id: 'strony', href: naDe('/projektowanie-stron-internetowych') ? '/projektowanie-stron-internetowych' : null, tekst: tr(lang, 'Tworzenie Stron', 'Web Design') },
      ...(de && maWersjeDe('/seo-agentur-polen') ? [{ id: 'polen', ...wDe('/seo-agentur-polen', 'SEO Agentur Polen') }] : []),
    ] },
    { id: 'ai', etykieta: x('Widoczność w AI', 'AI visibility', 'KI-Sichtbarkeit'), linki: [
      { id: 'ai-poz', href: '/pozycjonowanie-w-ai', tekst: tr(lang, 'Pozycjonowanie w AI', 'AI Search') },
      { id: 'sprawdzarka', href: hrefSprawdzarki, tekst: tr(lang, 'Sprawdź widoczność w AI', 'AI Visibility Check') },
      ...(de && maWersjeDe('/porownania/seo-vs-geo') ? [{ id: 'seo-geo', ...wDe('/porownania/seo-vs-geo', 'SEO vs GEO') }] : []),
    ] },
    { id: 'narzedzia', etykieta: x('Narzędzia i szablony', 'Tools and templates', 'Tools und Vorlagen'), linki: de ? [
      { id: 'de-hub', ...wDe('/narzedzia', 'Kostenlose Tools') },
      { id: 'de-audyt', ...wDe('/narzedzia/audyt-seo', 'Kostenloser SEO Audit') },
      { id: 'de-rechner', ...wDe('/narzedzia/kalkulator-strat-seo', 'SEO-Verlustrechner') },
      { id: 'de-cwv', ...wDe('/narzedzia/test-core-web-vitals-porownanie', 'Core Web Vitals Vergleich') },
      { id: 'de-crawler', ...wDe('/narzedzia/tester-robotow-ai-robots-txt', 'KI-Crawler & robots.txt Test') },
      { id: 'de-llms', ...wDe('/narzedzia/generator-llms-txt', 'llms.txt Generator') },
      { id: 'de-da', ...wDe('/narzedzia/autorytet-domeny', 'Domain Authority Checker') },
      { id: 'de-plan', ...wDe('/narzedzia/content-plan', 'Redaktionsplan Vorlage') },
      { id: 'de-check', ...wDe('/narzedzia/checklista-seo', 'SEO Checkliste') },
    ].filter((l) => l.adres) : [
      { id: 'narzedzia', href: hrefNarzedzi, tekst: pl ? 'Narzędzia' : 'Free Tools' },
      { id: 'darmowy-audyt', href: hrefDarmowegoAudytu, tekst: pl ? 'Darmowy audyt SEO online' : 'Free SEO audit tool' },
      { id: 'szablony', href: hrefNarzedzi, hash: 'szablony', tekst: pl ? 'Szablony' : 'Templates' },
      { id: 'straty', href: hrefMenu('/narzedzia/kalkulator-strat-seo'), tekst: x('Kalkulator strat SEO', 'SEO loss calculator') },
      { id: 'autorytet', href: hrefMenu('/narzedzia/autorytet-domeny'), tekst: x('Autorytet domeny', 'Domain authority') },
      { id: 'llms', href: hrefMenu('/narzedzia/generator-llms-txt'), tekst: x('Generator llms.txt', 'llms.txt generator') },
      { id: 'makieta', href: hrefMenu('/narzedzia/makieta-redesignu'), tekst: x('Makieta nowej strony', 'Homepage mockup') },
      { id: 'roboty', href: hrefMenu('/narzedzia/tester-robotow-ai-robots-txt'), tekst: x('Tester robotów AI', 'AI crawler tester') },
      { id: 'cwv', href: hrefMenu('/narzedzia/test-core-web-vitals-porownanie'), tekst: x('Porównanie Core Web Vitals', 'Core Web Vitals comparison') },
    ] },
    { id: 'wiedza', etykieta: x('Wiedza', 'Knowledge', 'Wissen'), linki: [
      { id: 'blog', href: naDe('/blog') ? '/blog' : null, tekst: t('blog') },
      { id: 'porownania', href: hrefPorownan, tekst: tr(lang, 'Porównania', 'Comparisons') },
      { id: 'zmiana', href: hrefZmianyAgencji, tekst: tr(lang, 'Zmiana agencji SEO', 'Switching SEO agencies') },
    ] },
    { id: 'firma', etykieta: x('Firma i klient', 'Company and clients', 'Unternehmen'), linki: [
      { id: 'onas', href: '/o-nas', tekst: tr(lang, 'O Nas', 'About Us') },
      { id: 'panel', href: naDe('/panel-klienta') ? '/panel-klienta' : null, tekst: tr(lang, 'Panel klienta', 'Client Portal') },
      { id: 'demo', href: 'demo', zewn: panelDemoUrl(lang), tekst: x('Demo panelu klienta', 'Client portal demo', 'Live-Demo'), cta: 'footer_panel_demo' },
      { id: 'wdrozenia', href: pl ? '/blog/wyniki-wdrozen-seo-2026' : null, tekst: 'Wyniki 5\u00a0domen ·\u00a0dane GSC' },
    ] },
  ].map((g) => ({ ...g, linki: g.linki.filter((l) => l.href) })).filter((g) => g.linki.length > 0);


  // Trzy kafle obok menu: wycena, darmowe narzędzie, płatny audyt.
  const kafle = [
    { id: 'wycena', zewn: formularz, tekst: wycena, ikona: 'sluchawka', cta: 'footer_quote' },
    { id: 'darmowy', ...(de ? wDe('/narzedzia/audyt-seo') : { href: hrefDarmowegoAudytu }), tekst: x('Darmowy audyt SEO', 'Free SEO audit', 'Kostenloser SEO Audit'), ikona: 'strzalka' },
    { id: 'audyt', href: '/audyt-seo', tekst: tr(lang, 'Audyt SEO', 'SEO Audit'), ikona: 'strzalka' },
  ].filter((k) => k.zewn || k.adres || k.href);

  // Nagłówek: te same grupy bez pozycji, które ma obok (przycisk wyceny, demo i kafel z wynikami).
  const grupyNaw = grupyMenu.map((g) => ({ ...g, linki: g.linki.filter((l) => !['wycena', 'demo', 'wdrozenia'].includes(l.id)) }));
  // Menu telefonu: z narzędzi tylko trzy wejścia, resztę pokazuje strona /narzedzia.
  const grupyTelefonu = grupyNaw.map((g) => (g.id === 'narzedzia' && !de
    ? { ...g, linki: g.linki.filter((l) => ['narzedzia', 'darmowy-audyt', 'szablony'].includes(l.id)) } : g));
  const grupa = (...ids) => ids.map((id) => grupyNaw.find((g) => g.id === id)).filter(Boolean);
  // Panel „Narzędzia”: darmowy audyt jest w pomarańczowym kaflu, a na trzecim miejscu stoi sprawdzarka AI.
  const narzedziaNaw = de ? grupa('narzedzia').map((g) => ({ ...g, linki: g.linki.filter((k) => k.id !== 'de-audyt') })) : grupa('narzedzia').map((g) => {
    const l = g.linki.filter((k) => k.id !== 'darmowy-audyt');
    const ai = { id: 'nw-ai', href: hrefSprawdzarki || hrefMenu('/pozycjonowanie-w-ai'), tekst: x('Widoczność w AI', 'AI visibility check') };
    return { ...g, linki: [...l.slice(0, 2), ai, ...l.slice(2)].filter((k) => k.href) };
  });
  const pozycjeNaw = [
    { id: 'n-uslugi', tekst: x('Usługi', 'Services', 'Leistungen'), linki: grupa('uslugi', 'ai'), wyroznik: { href: '/audyt-seo', tekst: tr(lang, 'Audyt SEO', 'SEO Audit') } },
    { id: 'n-narzedzia', tekst: x('Narzędzia', 'Tools', 'Tools'), linki: narzedziaNaw, wyroznik: { ...(de ? wDe('/narzedzia/audyt-seo') : { href: hrefDarmowegoAudytu || '/audyt-seo' }), tekst: x('Darmowy audyt SEO', 'Free SEO audit', 'Kostenloser SEO Audit') } },
    { id: 'n-wyniki', tekst: x('Wyniki', 'Results', 'Ergebnisse'), href: '/#portfolio' },
    { id: 'n-cennik', tekst: x('Cennik', 'Pricing', 'Preise'), href: '/cennik-pozycjonowania' },
    { id: 'n-wiedza', tekst: x('Firma', 'Company', 'Unternehmen'), linki: grupa('firma', 'wiedza'), wyroznik: pl
      ? { href: '/blog/wyniki-wdrozen-seo-2026', tekst: 'Wyniki 5\u00a0domen ·\u00a0dane GSC' }
      : { zewn: panelDemoUrl(lang), tekst: x('Demo panelu klienta', 'Client portal demo', 'Live-Demo'), cta: 'nav_panel_demo' } },
  ];

  // Strona, na której jesteśmy: aria-current="page" i otwarta grupa w menu telefonu.
  const jestAktualna = (href) => Boolean(href) && !href.includes('#') && href === sciezka;
  const grupaAktualna = grupyTelefonu.find((g) => g.linki.some((l) => jestAktualna(l.href)))?.id;
  // „Wyceń projekt”: kotwica na tej stronie, a na stronach bez formularza adres formularza na stronie głównej.
  const kontakt = { href: formularz, onClick: (e) => przejdzDoSekcji(e, 'kontakt', lang, router) };
  // Link next-intl do /#kontakt: gdy formularz jest na tej stronie, przewija do niego.
  const goToContact = (e) => { if (przewinDoSekcji('kontakt', lang)) e.preventDefault(); };

  return {
    lang, pl, x, sciezka, naDe, hrefMenu, grupyMenu, kafle, jezyki, onLangClick, logowanie: panelLoginUrl(lang),
    pozycjeNaw, grupyTelefonu, jestAktualna, grupaAktualna, kontakt, goToContact, tekstCta: wycena, demo: panelDemoUrl(lang),
  };
}
