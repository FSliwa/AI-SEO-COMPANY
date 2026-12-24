'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { tr } from '@/lib/shellDe';
import { maWersjeDe, hrefDe, STRONY_DE } from '@/lib/stronyDe';
import NextLink from 'next/link';
import { Link, usePathname, useRouter, getPathname } from '../i18n/routing';
import { track } from '@/lib/track';
import { blogPosts, isPostAvailableIn } from '@/lib/blogPosts';
import { hash, homeHash, przewinDoSekcji, przejdzDoSekcji, bezFormularza } from '@/lib/anchors';
import { tylkoPl, celPrzelacznikaEn } from '@/lib/plOnly';
import { tylkoEn, zamiennikPl } from '@/lib/stronyTylkoEn';
import { hrefJesliOpublikowana, wpisPublikacji } from '@/lib/publikacja';
// 18.11.2026 (menu): style rozwiniętego menu (grupy, kolumny, ruch) w osobnym pliku.
import './HeaderMenu.css';

// Logowanie do paneli (klient i administrator) to osobna aplikacja na subdomenie.
// NEXT_PUBLIC_PANEL_URL pozwala lokalnie wskazać panel na localhost.
import { panelDemoUrl, panelLoginUrl } from '@/lib/panel';

// Czas zamkniecia menu (ms): musi byc rowny przejsciu w components/HeaderMenu.css (.menu-ov, 240 ms).
const CZAS_ZAMKNIECIA_MENU = 260;

// A3b/BL-02 (PLAN-v2 6.17): lista tras bez <Contact /> współdzielona w lib/anchors.js (bezFormularza).

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  // 7.11.2026: hero strony glownej = robot 3D na jasnym tle sceny z makiety,
  // wiec naglowek ma ciemny tekst takze przed przewinieciem.
  const naJasnym = true;
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuExpanded, setMenuExpanded] = useState(false);
  // Telefon (do 767 px): grupy menu zwijane. Na serwerze i do hydracji false = wszystkie grupy
  // rozwiniete w HTML (crawler widzi komplet linkow), zwijanie dopiero po stronie klienta.
  const [kompakt, setKompakt] = useState(false);
  const [otwarteGrupy, setOtwarteGrupy] = useState(['start']);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const menuRef = useRef(null);
  // Od klikniecia zamkniecia do ukrycia menu mija ok. 260 ms animacji. W tym
  // czasie pulapka fokusu nie moze juz dzialac: goToContact przenosi fokus
  // do sekcji kontaktu, a straznik focusin cofalby go na ukrywany przycisk X.
  const zamykanieRef = useRef(false);
  const przywrocFokusRef = useRef(false);
  const lang = useLocale();
  const t = useTranslations('nav');
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams();
  // usePathname z next-intl zwraca na trasach dynamicznych SZABLON klucza routingu
  // ('/porownania/[slug]'), a Link z takim hrefem bez params rzuca błąd przy renderze.
  // sciezka = szablon z wstawionymi parametrami ('/porownania/seo-vs-geo'): nieznany klucz
  // next-intl przepuszcza bez zmian, a EN_ZAMIENNIK (lib/plOnly.js) dopasowuje konkretną stronę.
  const sciezka = pathname && pathname.includes('[')
    ? pathname.replace(/\[(?:\.\.\.)?([^\]]+)\]/g, (_, klucz) => {
      const v = params?.[klucz];
      return Array.isArray(v) ? v.join('/') : String(v ?? '');
    })
    : pathname;
  // Podstrony z własnym formularzem (landingi Google Ads) wysyłały „Kontakt”
  // i „Darmowa Wycena” na stronę główną: 7 MB sceny 3D zamiast formularza,
  // który był kilka ekranów niżej. Gdy formularz jest na tej stronie, link
  // przewija do niego; bez JS i na stronach bez formularza zostaje /#kontakt.
  const goToContact = (e) => {
    closeMenu();
    if (!przewinDoSekcji('kontakt', lang)) return;
    e.preventDefault();
  };

  // T1b (PLAN-v2 7, SA-05 z korektą, BL-01 pkt 3, CB-15; Integracja 5.11.2026): przełącznik
  // języka to link <a>, a nie <button> z router.replace. Crawler widzi z każdej strony PL link
  // do jej wersji EN (sekcja EN była nieosiągalna z linków: 0/29 URL-i od „/”). Cel:
  // - artykuł bez tłumaczenia -> lista bloga (jak wcześniej toggleLang),
  // - strona tylko-PL (lib/plOnly.js) -> odpowiednik EN z EN_ZAMIENNIK, spoke GEO -> hub, reszta -> /,
  // - artykuł z rejestru publikacji bez wpisu w blogPosts (B1 przed partią 3, tylko podgląd) -> /blog,
  // - inaczej ta sama strona w drugim języku.
  // Dzięki temu klik EN nigdy nie kończy się 404 (wcześniej /en/sprawdz-widocznosc-w-ai = 404).
  const celPrzelacznika = (loc) => {
    if (loc === lang) return sciezka;
    // Wersja niemiecka (18.11.2026): strona tylko-DE (Impressum, SEO Agentur Polen) nie ma PL ani EN,
    // więc przełącznik wraca na stronę główną; reszta jak dotąd (klucz routingu jest wspólny).
    if (lang === 'de' && (STRONY_DE[sciezka]?.tylkoDe || sciezka === '/de-platzhalter' || sciezka === '/de-404')) return '/';
    // Articles can be published in one language only. Swapping the locale on the
    // same path would land on a URL that does not exist in the target language,
    // or serve the wrong language under it, so fall back to the blog index.
    const post = blogPosts.find(p => p.slug === sciezka);
    if (post) return isPostAvailableIn(post, loc) ? sciezka : '/blog';
    // 18.11.2026: strona tylko EN (lib/stronyTylkoEn.js) nie ma wersji PL; przełącznik PL prowadzi do strony z pola zamiennikPl.
    if (loc === 'pl' && tylkoEn(sciezka)) return zamiennikPl(sciezka);
    if (loc === 'en') {
      if (tylkoPl(sciezka)) return celPrzelacznikaEn(sciezka);
      if (sciezka.startsWith('/blog/') && wpisPublikacji(sciezka)) return '/blog';
    }
    return sciezka;
  };
  // Gotowy adres (np. '/cennik-pozycjonowania', '/en/seo-pricing') przez getPathname i zwykły
  // next/link: Link z next-intl z propem locale dokleja prefiks domyślnego języka ('/pl/...'),
  // a /pl/* to 308 (next.config.mjs). Przy localeDetection: false i bez ciasteczka języka
  // prefiks nie jest potrzebny do przełączenia.
  const hrefJezyka = (loc) => getPathname({ href: celPrzelacznika(loc), locale: loc });
  const onLangClick = (newLocale) => {
    if (lang === newLocale) return;
    // Sesja z USA przełączająca /en na polski to sygnał złego targetowania reklam.
    track('language_switch', { from: lang, to: newLocale, page_path: sciezka });
  };
  // Pozycja menu tylko wtedy, gdy strona istnieje w tym języku (tylko-PL nie w EN) i jest
  // opublikowana (lib/publikacja.js); inaczej null (bez linku do 404).
  // DE: pozycja menu tylko dla strony z niemieckim odpowiednikiem (lib/stronyDe.js).
  const naDe = (href) => lang !== 'de' || maWersjeDe(href);
  const hrefMenu = (href) => (lang === 'de' ? (maWersjeDe(href) ? href : null) : ((lang === 'pl' || !tylkoPl(href)) ? hrefJesliOpublikowana(href) : null));
  const hrefSprawdzarki = hrefMenu('/sprawdz-widocznosc-w-ai');
  const hrefWizytowki = hrefMenu('/pozycjonowanie-wizytowki-google');
  // 18.11.2026 (lista airSlate): nowe strony usług, z wersją EN.
  const hrefCopywritingu = hrefMenu('/copywriting-seo');
  const hrefLinkBuildingu = hrefMenu('/link-building');
  const hrefNarzedzi = hrefMenu('/narzedzia');
  const hrefDarmowegoAudytu = hrefMenu('/narzedzia/audyt-seo');
  // Porownania i zmiana agencji (strony z 6-18.11.2026) byly tylko w stopce.
  const hrefPorownan = hrefMenu('/porownania');
  const hrefZmianyAgencji = hrefMenu('/zmiana-agencji-seo');
  // Szablony mieszkaja w sekcji #szablony huba narzedzi (lib/narzedzia.js).
  // Kotwica jako osobne pole: Link next-intl lokalizuje sciezke tylko dla obiektu {pathname, hash}.

  // 18.11.2026 (menu): linki rozwinietego menu pogrupowane. Dane w jednym miejscu: ta sama
  // lista zasila uklad kolumnowy na desktopie i zwijane grupy na telefonie. Kolejnosc = wazność
  // (Zacznij tutaj, Uslugi, ...). Grupa bez linkow (strona tylko-PL w EN, nieopublikowana) znika.
  // Etykiety grup to zwykly tekst (nie naglowki): outline strony i licznik fraz bez zmian.
  const pl = lang === 'pl';
  const de = lang === 'de';
  // Etykieta w trzech językach; DE ma własne słowa (grupy menu nie istnieją w słowniku tr()).
  const x = (p, e, d) => (de ? d : pl ? p : e);
  // Adres DE strony (lib/stronyDe.js): next-intl Link nie zna slugów DE nowych pozycji, więc
  // pozycje DE z `adres` idą zwykłym NextLink z gotowym /de/....
  const wDe = (klucz, tekst) => ({ href: klucz, adres: hrefDe(klucz), tekst });
  const grupyMenu = [
    { id: 'start', etykieta: x('Zacznij tutaj', 'Start here', 'Hier starten'), linki: [
      { id: 'uslugi', href: homeHash('uslugi', lang), tekst: t('services') },
      { id: 'cennik', href: '/cennik-pozycjonowania', tekst: t('pricing') },
      { id: 'wyniki', href: '/#why-us', tekst: t('results') },
      { id: 'przyklady', href: '/#portfolio', tekst: t('process') },
    ] },
    { id: 'uslugi', etykieta: x('Usługi', 'Services', 'Leistungen'), linki: [
      { id: 'pozycjonowanie', href: '/pozycjonowanie-stron-internetowych', tekst: tr(lang, 'Pozycjonowanie', 'SEO Services') },
      // Lokalne SEO zaraz po Pozycjonowaniu: kontrola fraz liczy „pozycjonowanie lokalne” takze
      // na styku sasiednich pozycji menu (jak w poprzednim ukladzie), wiec ta kolejnosc ja utrzymuje.
      { id: 'lokalne', href: naDe('/seo-lokalne-warszawa') ? '/seo-lokalne-warszawa' : null, tekst: tr(lang, 'Lokalne SEO', 'Local SEO') },
      { id: 'audyt', href: '/audyt-seo', tekst: tr(lang, 'Audyt SEO', 'SEO Audit') },
      // L1 (PLAN-v2 6.6): tylko PL i dopiero po publikacji partii 2.
      { id: 'wizytowka', href: hrefWizytowki, tekst: tr(lang, 'Pozycjonowanie wizytówki Google', 'Google Business Profile') },
      { id: 'copywriting', href: hrefCopywritingu, tekst: tr(lang, 'Copywriting SEO', 'SEO Copywriting') },
      { id: 'linkbuilding', href: hrefLinkBuildingu, tekst: tr(lang, 'Link building', 'Link Building') },
      { id: 'strony', href: naDe('/projektowanie-stron-internetowych') ? '/projektowanie-stron-internetowych' : null, tekst: tr(lang, 'Tworzenie Stron', 'Web Design') },
      // DE: strona tylko niemiecka (rynek polski dla firm z DACH).
      ...(de && maWersjeDe('/seo-agentur-polen') ? [{ id: 'polen', ...wDe('/seo-agentur-polen', 'SEO Agentur Polen') }] : []),
    ] },
    { id: 'ai', etykieta: x('Widoczność w AI', 'AI visibility', 'KI-Sichtbarkeit'), linki: [
      { id: 'ai-poz', href: '/pozycjonowanie-w-ai', tekst: tr(lang, 'Pozycjonowanie w AI', 'AI Search') },
      // Sprawdzarka istnieje tylko po polsku (EN = 404; lista stron tylko-PL: lib/plOnly.js).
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
      // Narzędzia (PLAN-v2 6.9): tylko PL i dopiero po publikacji partii 3.
      { id: 'narzedzia', href: hrefNarzedzi, tekst: pl ? 'Narzędzia' : 'Free Tools' },
      { id: 'darmowy-audyt', href: hrefDarmowegoAudytu, tekst: pl ? 'Darmowy audyt SEO online' : 'Free SEO audit tool' },
      { id: 'szablony', href: hrefNarzedzi, hash: 'szablony', tekst: pl ? 'Szablony' : 'Templates' },
    ] },
    { id: 'wiedza', etykieta: x('Wiedza', 'Knowledge', 'Wissen'), linki: [
      { id: 'blog', href: naDe('/blog') ? '/blog' : null, tekst: t('blog') },
      { id: 'porownania', href: hrefPorownan, tekst: tr(lang, 'Porównania', 'Comparisons') },
      { id: 'zmiana', href: hrefZmianyAgencji, tekst: tr(lang, 'Zmiana agencji SEO', 'Switching SEO agencies') },
    ] },
    { id: 'firma', etykieta: x('Firma i klient', 'Company and clients', 'Unternehmen'), linki: [
      { id: 'onas', href: '/o-nas', tekst: tr(lang, 'O Nas', 'About Us') },
      { id: 'panel', href: naDe('/panel-klienta') ? '/panel-klienta' : null, tekst: tr(lang, 'Panel klienta', 'Client Portal') },
    ] },
  ].map((g) => ({ ...g, linki: g.linki.filter((l) => l.href) })).filter((g) => g.linki.length > 0);
  // Kolumny desktopu (>= 1100 px); splaszczone daja kolejnosc grup z telefonu i tabletu.
  const kolumnyMenu = [['start'], ['uslugi'], ['ai', 'narzedzia'], ['wiedza', 'firma']]
    .map((ids) => ids.map((id) => grupyMenu.find((g) => g.id === id)).filter(Boolean))
    .filter((k) => k.length > 0);
  // Strona bez kotwicy, na ktorej jestesmy: oznaczana aria-current="page" i otwierana na telefonie.
  const jestAktualna = (href) => !href.includes('#') && href === sciezka;
  const grupaAktualna = grupyMenu.find((g) => g.linki.some((l) => jestAktualna(l.href)))?.id;
  const przelaczGrupe = (id) => setOtwarteGrupy((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const ustaw = () => setKompakt(mq.matches);
    ustaw();
    mq.addEventListener('change', ustaw);
    return () => mq.removeEventListener('change', ustaw);
  }, []);

  useEffect(() => {
    const p = typeof window !== 'undefined' ? window.location.pathname : '';
    const isSubpage = p !== '/' && p !== '/pl' && p !== '/en' && p !== '/de' && p !== '/pl/' && p !== '/en/' && p !== '/de/';
    const root = document.documentElement;
    const SELEKTOR_SEKCJI = [
      '[data-header-box]',
      '#whyus-carousel',
      '#service-carousel-scroll',
      '#subpage-portfolio-carousel',
      '#about-methodology-carousel',
      '.portfolio-mosaic',
      '.hn-wnetrze',
      '.hero-klienci',
      '.dn-kontener',
      '.results-scena-globu',
      '.realizacje-pas > .container',
      '.w-noc-panele > section > .container',
      '.powiazane-kontener',
      '.sz-hero__siatka',
      '.sz-uklad',
      '#nw-tresc',
      '.narz-app',
      '.article-content',
      'main article > .container',
      '.subpage-main article > .container',
      'main section > .container',
      '.subpage-main section > .container',
      'main aside > .container',
      '.subpage-main aside > .container',
      'main > .container',
      '.subpage-main > .container',
      'footer > .container',
    ].join(', ');

    const PELNA_SZEROKOSC_IDS = new Set([
      'whyus-carousel',
      'service-carousel-scroll',
      'subpage-portfolio-carousel',
      'about-methodology-carousel',
    ]);

    let ostatniaSzer = 0;
    let raf = 0;

    const obliczSzerokoscNaglowka = () => {
      raf = 0;
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const czySkrolowany = isSubpage || window.scrollY > 40;
      setScrolled(czySkrolowany);

      if (vw <= 768) {
        if (ostatniaSzer !== vw) {
          ostatniaSzer = vw;
          root.style.setProperty('--header-szer', '100%');
        }
        return;
      }

      // Punkt probkowania w gornej czesci aktywnego widoku pod plywajacym naglowkiem
      const uDoluStrony = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      const probeY = window.scrollY <= 40 && !isSubpage
        ? 120
        : uDoluStrony
          ? Math.max(140, window.innerHeight * 0.72)
          : Math.min(Math.max(112, window.innerHeight * 0.22), 210);
      const kandydaci = document.querySelectorAll(SELEKTOR_SEKCJI);
      let wybrany = null;
      let najmniejszaWys = Infinity;

      for (let i = 0; i < kandydaci.length; i++) {
        const el = kandydaci[i];
        const r = el.getBoundingClientRect();
        if (r.height < 36 || r.width < 240) continue;
        if (r.top <= probeY && r.bottom >= probeY) {
          // Wybieramy najbardziej szczegolowy (najmniejszy w pionie, a przy rownej wysokosci - wezszy) kontener
          if (
            r.height < najmniejszaWys - 2 ||
            (Math.abs(r.height - najmniejszaWys) <= 2 && (!wybrany || r.width < wybrany.r.width))
          ) {
            najmniejszaWys = r.height;
            wybrany = { el, r };
          }
        }
      }

      // Zapas: jesli linia lezy w odstepie miedzy dwoma kontenerami, bierzemy najblizszy w pionie
      if (!wybrany) {
        let minDyst = Infinity;
        for (let i = 0; i < kandydaci.length; i++) {
          const el = kandydaci[i];
          const r = el.getBoundingClientRect();
          if (r.height < 36 || r.width < 240) continue;
          const dyst = r.top > probeY ? r.top - probeY : probeY - r.bottom;
          if (dyst < minDyst - 2 || (Math.abs(dyst - minDyst) <= 2 && (!wybrany || r.width < wybrany.r.width))) {
            minDyst = dyst;
            wybrany = { el, r };
          }
        }
      }

      if (!wybrany) return;

      const { el, r } = wybrany;
      const navPad = 48; // 1.5rem z lewej + 1.5rem z prawej, gdy pasek na gorze nie ma jeszcze kapsuly
      let docelowa;

      if (PELNA_SZEROKOSC_IDS.has(el.id) || el.classList.contains('portfolio-mosaic')) {
        // Pelnoekranowe pasma karuzeli i sciany realizacji - szeroki rozstaw naglowka
        docelowa = Math.min(vw - 24, 1680);
      } else {
        const cs = window.getComputedStyle(el);
        const padL = parseFloat(cs.paddingLeft) || 0;
        const padR = parseFloat(cs.paddingRight) || 0;
        let szerTresci = Math.max(0, r.width - padL - padR);
        if (el.classList.contains('sz-uklad') && vw >= 1100) {
          szerTresci = Math.min(szerTresci, 1056);
        }
        // Gdy widoczna jest kapsula Liquid Glass (.header.scrolled), zewnetrzny obrys kapsuly zrownuje sie 1:1 z trescia sekcji
        docelowa = czySkrolowany ? Math.round(szerTresci) : Math.round(szerTresci + navPad);
      }

      // Kontrolki (logo + PL/EN/DE + ikona logowania + CTA + menu) potrzebuja ~635 px przy ukrytych odznakach (@container <= 1080px),
      // wiec prog 740 px pozwala naglowkowi realnie zwezac sie na sekcjach 752-960 px i rozszerzac na 1192-1680 px.
      const minBezpieczna = Math.min(vw - 24, 740);
      const koncowa = Math.max(minBezpieczna, Math.min(vw - (czySkrolowany ? 24 : 0), docelowa));

      if (Math.abs(koncowa - ostatniaSzer) >= 4) {
        ostatniaSzer = koncowa;
        root.style.setProperty('--header-szer', `${koncowa}px`);
      }
    };

    const zaplanujPomiar = () => {
      if (!raf) raf = window.requestAnimationFrame(obliczSzerokoscNaglowka);
    };

    obliczSzerokoscNaglowka();
    const poNawigacji = window.requestAnimationFrame(obliczSzerokoscNaglowka);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(zaplanujPomiar) : null;
    const mainEl = document.querySelector('main');
    if (ro && mainEl) ro.observe(mainEl);
    window.addEventListener('scroll', zaplanujPomiar, { passive: true });
    window.addEventListener('resize', zaplanujPomiar, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.cancelAnimationFrame(poNawigacji);
      if (ro) ro.disconnect();
      window.removeEventListener('scroll', zaplanujPomiar);
      window.removeEventListener('resize', zaplanujPomiar);
    };
  }, [sciezka]);

  const toggleMenu = () => {
    if (menuOpen) {
      closeMenu();
    } else {
      zamykanieRef.current = false;
      przywrocFokusRef.current = false;
      // Telefon: otwarta grupa startowa i ta ze strona, na ktorej jestesmy.
      setOtwarteGrupy(grupaAktualna ? ['start', grupaAktualna] : ['start']);
      setMenuOpen(true);
      // Dwie ramki: najpierw element z visibility:visible i stanem poczatkowym,
      // dopiero potem klasa is-open, zeby przejscie (opacity + transform) ruszylo.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setMenuExpanded(true);
        });
      });
    }
  };

  // przywrocFokus === true tylko dla X i Escape: linki menu przekazuja tu
  // zdarzenie klikniecia (onClick={closeMenu}) i nie maja zabierac fokusu.
  const closeMenu = (przywrocFokus = false) => {
    zamykanieRef.current = true;
    przywrocFokusRef.current = przywrocFokus === true;
    setMenuExpanded(false);
    setTimeout(() => {
      setMenuOpen(false);
    }, CZAS_ZAMKNIECIA_MENU);
  };

  // Menu z klawiatury (05.10.2026). Pomiar etapu 5 (Chromium i WebKit, 390,
  // 768, 1440): Escape nie zamykal menu; po otwarciu fokus zostawal na ≡ pod
  // nakladka; 16. Tab (w Safari juz 1.) wychodzil na niewidoczne elementy
  // strony pod spodem; po X fokus ladowal na BODY; strona pod menu
  // przewijala sie kolkiem i PageDown.
  // - Blokada na <html>, nie na <body>: html ma overflow-x: clip, wiec
  //   overflow body nie przechodzi na viewport (body: 600 -> 3000 px,
  //   html: 600 -> 600).
  // - Pelna obsluga Taba zamiast pulapki tylko na krawedziach: Safari przy
  //   domyslnych ustawieniach przeskakiwal z X od razu na pola formularza
  //   (17/17 Tabow poza menu).
  // - Fokus wraca na ≡ w sprzataniu efektu, czyli dopiero po ukryciu menu i
  //   zdjeciu nasluchow - wczesniej straznik focusin cofnalby go do menu.
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    const poprzedniOverflow = root.style.overflow;
    const poprzedniGutter = root.style.scrollbarGutter;
    // Zarezerwowane miejsce na pasek przewijania: bez tego strona pod
    // rozwijajacym sie kolem przeskakuje o jego szerokosc (Windows).
    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = 'stable';
    root.style.overflow = 'hidden';
    const wyzwalacz = triggerRef.current;

    let proby = 0;
    let ramka = 0;
    const ustawFokus = () => {
      const el = closeRef.current;
      if (!el || zamykanieRef.current) return;
      el.focus({ preventScroll: true });
      if (document.activeElement !== el && ++proby < 10) ramka = requestAnimationFrame(ustawFokus);
    };
    ustawFokus();

    const onKeyDown = (e) => {
      if (zamykanieRef.current || !menuRef.current) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
        return;
      }
      if (e.key !== 'Tab') return;
      // Tylko widoczne: w zwinietej grupie (telefon) linki maja display:none i nie przyjmuja fokusu.
      const lista = [...menuRef.current.querySelectorAll('a[href], button:not([disabled])')].filter((el) => el.getClientRects().length > 0);
      if (!lista.length) return;
      e.preventDefault();
      const i = lista.indexOf(document.activeElement);
      const krok = e.shiftKey ? -1 : 1;
      const nastepny = i < 0 ? (e.shiftKey ? lista.length - 1 : 0) : (i + krok + lista.length) % lista.length;
      lista[nastepny].focus();
    };
    const onFocusIn = (e) => {
      if (zamykanieRef.current || !menuRef.current) return;
      if (!menuRef.current.contains(e.target)) closeRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('focusin', onFocusIn);

    return () => {
      cancelAnimationFrame(ramka);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('focusin', onFocusIn);
      root.style.overflow = poprzedniOverflow;
      root.style.scrollbarGutter = poprzedniGutter;
      if (przywrocFokusRef.current) {
        przywrocFokusRef.current = false;
        wyzwalacz?.focus();
      }
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''}`} id="header">
        <div
          className="nav-container"
          style={{
            maxWidth: 'var(--header-szer, var(--container-width))',
            margin: '0 auto',
            width: '100%',
          }}
        >
          <div className="header-left" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', minWidth: 0 }}>
            <Link href="/" className="logo" aria-label={tr(lang, 'Strona główna AI SEO COMPANY', 'AI SEO COMPANY homepage')} style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', overflow: 'visible', flexShrink: 0 }}>
              <span className="sr-only">{tr(lang, 'Strona główna AI SEO COMPANY', 'AI SEO COMPANY homepage')}</span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 240 1802 294" 
                overflow="visible"
                className="header-logo-svg"
                style={{ 
                  display: 'block',
                  flexShrink: 0
                }}
              >
                {/* Text AI SEO COMPANY - dynamically changes color on scroll */}
                <g fill={naJasnym ? '#1E1E1E' : '#FFFFFF'} style={{ transition: 'fill 0.5s ease' }}>
                  <path d="M 1386 282 L 1388 287 L 1394 296 L 1398 304 L 1413 328 L 1472 427 L 1476 434 L 1477 436 L 1477 529 L 1527 529 L 1527 436 L 1528 434 L 1529 432 L 1533 425 L 1543 408 L 1547 401 L 1583 341 L 1590 329 L 1594 322 L 1595 320 L 1595 315 L 1593 306 L 1593 303 L 1594 295 L 1595 291 L 1596 290 L 1596 288 L 1589 289 L 1581 291 L 1573 292 L 1564 293 L 1552 294 L 1551 297 L 1549 299 L 1542 313 L 1522 350 L 1507 380 L 1505 387 L 1504 389 L 1502 391 L 1499 386 L 1493 371 L 1492 369 L 1491 367 L 1484 354 L 1472 332 L 1448 288 L 1446 286 L 1445 283 Z M 1332 282 L 1332 426 L 1334 450 L 1333 461 L 1331 458 L 1329 454 L 1316 427 L 1309 415 L 1306 410 L 1303 405 L 1293 389 L 1238 301 L 1234 295 L 1219 295 L 1209 294 L 1202 293 L 1195 292 L 1190 291 L 1181 289 L 1177 288 L 1174 286 L 1172 286 L 1170 285 L 1170 529 L 1222 528 L 1222 410 L 1221 382 L 1219 362 L 1220 349 L 1222 352 L 1224 357 L 1228 366 L 1237 383 L 1242 392 L 1249 404 L 1258 419 L 1273 443 L 1325 526 L 1327 529 L 1383 529 L 1383 282 Z M 1079 282 L 1076 283 L 1064 290 L 1059 292 L 1054 294 L 1051 295 L 1048 296 L 1044 297 L 1040 298 L 1035 299 L 1022 300 L 1019 300 L 1009 300 L 1008 303 L 1005 314 L 1003 317 L 993 346 L 972 407 L 952 468 L 940 500 L 931 527 L 931 529 L 986 529 L 986 527 L 988 523 L 991 514 L 997 493 L 1003 475 L 1005 473 L 1094 474 L 1095 477 L 1097 483 L 1111 525 L 1112 529 L 1168 529 L 1167 526 L 1165 520 L 1162 511 L 1154 489 L 1139 446 L 1094 320 L 1087 300 L 1083 286 L 1081 282 Z M 1048 324 L 1049 328 L 1050 332 L 1053 343 L 1057 358 L 1061 372 L 1069 400 L 1080 432 L 1017 432 L 1018 429 L 1019 425 L 1026 406 L 1034 378 L 1038 363 L 1046 328 Z M 752 283 L 752 529 L 803 529 L 804 447 L 863 447 L 871 446 L 875 445 L 882 443 L 885 442 L 888 441 L 895 438 L 897 437 L 905 432 L 910 428 L 921 417 L 924 413 L 926 410 L 932 398 L 935 389 L 936 384 L 937 379 L 938 366 L 938 364 L 937 351 L 936 346 L 935 341 L 932 332 L 930 327 L 927 321 L 925 318 L 923 315 L 920 311 L 910 301 L 898 293 L 896 292 L 889 289 L 884 287 L 880 286 L 872 284 L 865 283 L 854 282 Z M 804 324 L 850 324 L 856 325 L 859 326 L 862 327 L 870 331 L 875 335 L 876 336 L 880 341 L 884 349 L 885 352 L 886 357 L 886 373 L 885 378 L 884 381 L 880 389 L 877 393 L 874 396 L 870 399 L 867 401 L 865 402 L 863 403 L 860 404 L 857 405 L 852 406 L 803 405 Z M 465 282 L 465 529 L 515 529 L 515 393 L 513 352 L 514 335 L 516 339 L 518 346 L 519 353 L 521 360 L 531 394 L 540 421 L 550 449 L 575 519 L 577 522 L 578 527 L 579 529 L 622 528 L 623 525 L 625 517 L 627 514 L 633 497 L 645 463 L 658 426 L 667 399 L 670 389 L 682 347 L 684 336 L 686 332 L 687 342 L 685 380 L 685 529 L 735 529 L 735 282 L 658 283 L 657 285 L 656 290 L 651 302 L 643 325 L 635 348 L 626 374 L 622 386 L 615 407 L 613 415 L 603 459 L 602 463 L 601 464 L 600 466 L 599 461 L 596 448 L 590 424 L 586 409 L 584 402 L 578 384 L 566 350 L 548 299 L 543 285 L 542 283 Z M 325 279 L 319 280 L 313 281 L 309 282 L 305 283 L 296 286 L 289 289 L 287 290 L 285 291 L 278 295 L 273 298 L 269 301 L 263 306 L 255 314 L 250 320 L 247 324 L 245 327 L 243 330 L 240 335 L 238 339 L 235 345 L 233 350 L 229 362 L 228 366 L 227 371 L 226 376 L 225 383 L 224 393 L 224 419 L 225 429 L 226 436 L 227 441 L 230 453 L 231 456 L 232 459 L 234 464 L 241 478 L 244 483 L 246 486 L 249 490 L 252 494 L 266 508 L 270 511 L 273 513 L 276 515 L 281 518 L 285 520 L 291 523 L 296 525 L 308 529 L 313 530 L 318 531 L 325 532 L 339 533 L 341 533 L 355 532 L 363 531 L 368 530 L 378 527 L 381 526 L 386 524 L 400 517 L 403 515 L 406 513 L 410 510 L 415 506 L 425 496 L 429 491 L 432 487 L 434 484 L 436 481 L 439 476 L 442 470 L 445 463 L 447 458 L 448 455 L 449 452 L 450 448 L 451 444 L 452 439 L 453 434 L 454 427 L 455 414 L 455 399 L 454 385 L 453 378 L 452 372 L 449 360 L 446 351 L 444 346 L 437 332 L 431 323 L 428 319 L 422 313 L 422 312 L 417 307 L 411 302 L 407 299 L 404 297 L 399 294 L 394 291 L 392 290 L 390 289 L 383 286 L 374 283 L 370 282 L 366 281 L 361 280 L 353 279 Z M 335 323 L 343 323 L 352 324 L 357 325 L 360 326 L 365 328 L 374 333 L 379 337 L 385 343 L 388 347 L 390 350 L 392 353 L 394 357 L 397 363 L 400 372 L 401 376 L 402 380 L 403 387 L 404 398 L 404 414 L 403 424 L 402 431 L 401 435 L 400 439 L 396 451 L 395 453 L 391 460 L 389 463 L 387 466 L 377 476 L 373 479 L 369 481 L 363 484 L 360 485 L 357 486 L 352 487 L 344 488 L 334 488 L 326 487 L 319 485 L 314 483 L 306 479 L 301 475 L 292 466 L 289 462 L 287 459 L 283 451 L 281 446 L 280 443 L 279 440 L 278 436 L 277 432 L 276 425 L 275 417 L 275 394 L 276 386 L 277 380 L 278 376 L 279 371 L 282 363 L 288 351 L 290 348 L 293 344 L 300 337 L 305 333 L 310 330 L 312 329 L 314 328 L 319 326 L 323 325 L 327 324 Z M 102 279 L 93 280 L 88 281 L 84 282 L 77 284 L 72 286 L 67 288 L 63 290 L 57 293 L 52 296 L 49 298 L 46 300 L 41 304 L 28 317 L 25 321 L 22 325 L 20 328 L 18 331 L 15 337 L 10 347 L 8 352 L 5 361 L 4 365 L 3 370 L 2 375 L 1 381 L 0 390 L 0 421 L 1 430 L 2 437 L 3 442 L 4 446 L 5 450 L 9 462 L 11 467 L 13 471 L 16 477 L 19 482 L 21 485 L 23 488 L 26 492 L 31 498 L 38 505 L 44 510 L 48 513 L 53 516 L 60 520 L 62 521 L 64 522 L 71 525 L 80 528 L 84 529 L 88 530 L 93 531 L 99 532 L 116 533 L 130 532 L 137 531 L 142 530 L 147 529 L 159 525 L 164 523 L 166 522 L 168 521 L 175 517 L 178 515 L 181 513 L 185 510 L 201 494 L 204 490 L 206 487 L 208 484 L 211 479 L 214 473 L 218 463 L 220 456 L 221 452 L 222 446 L 222 444 L 171 444 L 171 446 L 170 447 L 170 450 L 169 453 L 167 458 L 166 460 L 163 465 L 160 469 L 153 476 L 147 480 L 144 482 L 139 484 L 136 485 L 133 486 L 129 487 L 120 488 L 111 488 L 103 487 L 98 486 L 95 485 L 92 484 L 88 482 L 82 479 L 78 476 L 67 465 L 65 462 L 63 459 L 61 455 L 58 449 L 55 441 L 54 437 L 53 432 L 52 427 L 51 419 L 51 393 L 52 385 L 53 379 L 54 375 L 55 371 L 56 368 L 58 363 L 64 351 L 66 348 L 71 342 L 76 337 L 80 334 L 83 332 L 86 330 L 88 329 L 93 327 L 96 326 L 99 325 L 104 324 L 113 323 L 118 323 L 128 324 L 132 325 L 136 326 L 141 328 L 147 331 L 150 333 L 158 340 L 159 341 L 162 345 L 164 348 L 168 356 L 169 359 L 170 362 L 170 365 L 171 367 L 222 367 L 221 361 L 220 356 L 219 352 L 218 348 L 217 345 L 215 340 L 208 326 L 206 323 L 204 320 L 201 316 L 186 301 L 182 298 L 179 296 L 174 293 L 170 291 L 164 288 L 159 286 L 147 282 L 142 281 L 137 280 L 129 279 Z" fillRule="evenodd" />
                </g>

                {/* Orange Rays */}
                <g fill="#D85A30">
                  <path d="M 954 120 L 952 121 L 950 122 L 914 158 L 911 160 L 909 161 L 901 161 L 892 157 L 886 152 L 883 150 L 875 146 L 872 145 L 869 144 L 865 143 L 860 142 L 847 142 L 842 143 L 838 144 L 835 145 L 832 146 L 830 147 L 821 152 L 818 154 L 813 158 L 799 172 L 794 179 L 792 182 L 787 191 L 786 193 L 785 195 L 784 198 L 783 202 L 782 206 L 781 212 L 781 223 L 782 227 L 785 233 L 789 237 L 792 239 L 794 240 L 798 241 L 808 241 L 812 240 L 815 239 L 820 237 L 840 227 L 853 220 L 858 217 L 863 214 L 869 210 L 878 204 L 885 199 L 894 192 L 899 188 L 904 184 L 911 178 L 924 165 L 926 164 L 928 163 L 931 162 L 933 162 L 935 164 L 935 172 L 934 180 L 930 199 L 929 207 L 929 236 L 930 241 L 931 244 L 932 247 L 936 255 L 943 262 L 945 263 L 948 264 L 951 265 L 955 265 L 959 267 L 960 269 L 961 272 L 963 275 L 973 285 L 977 288 L 985 292 L 997 296 L 1001 297 L 1006 298 L 1033 298 L 1039 297 L 1043 296 L 1047 295 L 1056 292 L 1061 290 L 1071 285 L 1080 281 L 1087 277 L 1102 268 L 1111 262 L 1126 252 L 1133 247 L 1140 242 L 1164 224 L 1173 217 L 1193 201 L 1197 198 L 1198 197 L 1199 195 L 1199 193 L 1198 190 L 1196 188 L 1191 188 L 1183 192 L 1180 194 L 1172 200 L 1141 223 L 1133 230 L 1125 236 L 1115 243 L 1112 245 L 1101 252 L 1094 256 L 1076 265 L 1069 268 L 1063 270 L 1051 274 L 1046 275 L 1040 276 L 1026 276 L 1022 275 L 1018 274 L 1014 272 L 1008 269 L 1003 265 L 1002 264 L 999 260 L 998 258 L 999 255 L 1001 255 L 1004 253 L 1009 252 L 1024 246 L 1031 243 L 1038 240 L 1047 236 L 1058 231 L 1071 225 L 1098 212 L 1106 208 L 1110 205 L 1113 202 L 1114 200 L 1115 198 L 1115 193 L 1114 191 L 1112 189 L 1109 188 L 1106 188 L 1097 192 L 1082 200 L 1056 212 L 1047 216 L 1038 220 L 1017 229 L 1005 234 L 1000 235 L 997 237 L 994 236 L 994 225 L 995 192 L 994 189 L 991 185 L 988 183 L 986 182 L 983 181 L 978 181 L 974 182 L 972 183 L 967 188 L 965 191 L 960 202 L 959 205 L 956 215 L 955 220 L 954 226 L 954 239 L 952 243 L 950 241 L 949 239 L 948 236 L 948 209 L 949 199 L 951 188 L 952 183 L 954 174 L 960 153 L 963 133 L 965 129 L 965 126 L 964 124 L 960 120 Z M 858 174 L 864 174 L 870 175 L 875 177 L 878 180 L 878 184 L 875 188 L 871 192 L 866 196 L 863 198 L 856 202 L 836 212 L 829 214 L 824 216 L 822 218 L 819 219 L 817 219 L 814 218 L 812 216 L 811 216 L 810 212 L 811 210 L 814 205 L 816 202 L 820 197 L 830 187 L 836 182 L 839 180 L 844 178 L 847 177 L 850 176 L 854 175 Z M 1010 50 L 1008 51 L 1006 54 L 1002 61 L 1001 63 L 999 68 L 997 73 L 996 76 L 995 79 L 992 91 L 990 103 L 991 109 L 993 110 L 997 111 L 1001 111 L 1004 110 L 1006 109 L 1008 108 L 1013 103 L 1014 101 L 1015 99 L 1017 93 L 1021 81 L 1025 67 L 1025 60 L 1024 56 L 1018 50 Z M 1242 0 L 1234 1 L 1228 2 L 1224 3 L 1220 4 L 1208 8 L 1204 10 L 1198 13 L 1189 19 L 1183 24 L 1176 31 L 1172 36 L 1169 40 L 1166 44 L 1163 49 L 1162 52 L 1161 55 L 1161 63 L 1162 66 L 1163 69 L 1164 71 L 1165 73 L 1167 76 L 1173 83 L 1179 88 L 1182 90 L 1185 92 L 1190 95 L 1194 97 L 1200 100 L 1214 106 L 1262 126 L 1278 133 L 1287 137 L 1289 138 L 1291 139 L 1298 143 L 1303 146 L 1311 151 L 1314 153 L 1321 158 L 1325 161 L 1330 165 L 1335 169 L 1343 176 L 1353 189 L 1346 190 L 1338 191 L 1321 192 L 1296 195 L 1288 196 L 1282 197 L 1266 200 L 1261 201 L 1256 202 L 1247 204 L 1230 208 L 1223 210 L 1216 212 L 1199 217 L 1187 221 L 1182 223 L 1175 226 L 1162 232 L 1159 234 L 1155 237 L 1151 241 L 1147 246 L 1145 249 L 1144 251 L 1143 254 L 1143 261 L 1146 267 L 1152 273 L 1156 276 L 1159 278 L 1162 280 L 1167 283 L 1169 284 L 1172 284 L 1175 286 L 1178 287 L 1182 288 L 1191 290 L 1197 291 L 1203 292 L 1212 293 L 1225 294 L 1248 294 L 1257 293 L 1264 292 L 1270 291 L 1286 287 L 1292 285 L 1301 282 L 1306 280 L 1311 278 L 1329 269 L 1336 265 L 1341 262 L 1344 260 L 1348 257 L 1353 253 L 1359 247 L 1363 242 L 1365 239 L 1368 234 L 1369 232 L 1370 230 L 1372 225 L 1373 221 L 1374 213 L 1375 209 L 1376 207 L 1379 204 L 1381 203 L 1387 202 L 1416 201 L 1445 200 L 1466 201 L 1465 203 L 1461 209 L 1455 221 L 1454 224 L 1453 227 L 1452 231 L 1451 236 L 1451 251 L 1452 256 L 1453 259 L 1457 267 L 1460 271 L 1467 278 L 1470 280 L 1473 282 L 1481 286 L 1490 289 L 1494 290 L 1499 291 L 1504 292 L 1513 293 L 1531 294 L 1533 294 L 1552 293 L 1571 291 L 1579 290 L 1587 288 L 1594 287 L 1597 288 L 1597 291 L 1596 292 L 1595 297 L 1595 312 L 1596 319 L 1597 323 L 1598 326 L 1601 332 L 1604 336 L 1608 340 L 1611 342 L 1613 343 L 1616 344 L 1619 345 L 1625 346 L 1633 346 L 1639 345 L 1647 342 L 1661 335 L 1669 330 L 1674 326 L 1680 321 L 1692 309 L 1696 304 L 1699 300 L 1699 299 L 1703 294 L 1705 295 L 1709 297 L 1713 300 L 1715 301 L 1728 307 L 1734 309 L 1770 327 L 1785 334 L 1790 336 L 1797 336 L 1799 335 L 1801 332 L 1799 330 L 1796 328 L 1795 328 L 1789 323 L 1780 318 L 1765 310 L 1740 297 L 1730 292 L 1724 290 L 1718 287 L 1709 282 L 1707 280 L 1707 278 L 1708 264 L 1707 261 L 1706 258 L 1705 256 L 1702 252 L 1698 248 L 1695 246 L 1692 244 L 1690 243 L 1687 242 L 1681 241 L 1679 238 L 1680 235 L 1679 233 L 1677 231 L 1675 230 L 1673 229 L 1667 228 L 1659 229 L 1655 230 L 1652 231 L 1644 235 L 1639 238 L 1634 241 L 1631 243 L 1626 247 L 1620 252 L 1612 260 L 1608 265 L 1605 269 L 1604 272 L 1602 274 L 1599 275 L 1594 276 L 1584 278 L 1578 279 L 1572 280 L 1565 281 L 1557 282 L 1546 283 L 1523 283 L 1512 282 L 1507 281 L 1502 280 L 1490 276 L 1484 273 L 1481 271 L 1478 269 L 1473 264 L 1471 261 L 1470 259 L 1469 257 L 1468 254 L 1467 251 L 1467 233 L 1468 227 L 1471 218 L 1473 214 L 1476 208 L 1481 200 L 1490 198 L 1511 198 L 1530 197 L 1532 196 L 1533 190 L 1535 189 L 1541 189 L 1546 188 L 1558 185 L 1565 183 L 1567 182 L 1569 181 L 1572 179 L 1576 176 L 1578 173 L 1579 171 L 1580 169 L 1581 166 L 1581 157 L 1580 153 L 1579 151 L 1577 148 L 1572 143 L 1569 141 L 1563 138 L 1560 137 L 1556 136 L 1541 136 L 1537 137 L 1534 138 L 1529 140 L 1515 147 L 1512 149 L 1509 151 L 1505 154 L 1500 158 L 1484 174 L 1479 181 L 1476 184 L 1455 185 L 1428 186 L 1402 186 L 1401 187 L 1376 187 L 1372 186 L 1370 185 L 1368 184 L 1360 176 L 1360 175 L 1351 166 L 1343 159 L 1338 155 L 1334 152 L 1330 149 L 1324 145 L 1315 139 L 1310 136 L 1305 133 L 1296 128 L 1284 122 L 1247 104 L 1240 100 L 1233 95 L 1222 87 L 1217 83 L 1212 79 L 1207 75 L 1205 73 L 1203 70 L 1202 68 L 1202 64 L 1203 62 L 1204 60 L 1212 52 L 1220 47 L 1229 42 L 1235 39 L 1240 37 L 1244 37 L 1248 36 L 1256 32 L 1260 28 L 1261 26 L 1262 22 L 1262 17 L 1261 13 L 1260 11 L 1259 9 L 1254 4 L 1252 3 L 1250 2 L 1247 1 Z M 1664 261 L 1665 264 L 1667 267 L 1669 270 L 1678 279 L 1682 282 L 1688 286 L 1689 286 L 1690 289 L 1687 295 L 1682 302 L 1675 310 L 1672 313 L 1666 318 L 1663 320 L 1660 322 L 1655 325 L 1653 326 L 1644 329 L 1640 330 L 1628 330 L 1626 329 L 1623 327 L 1621 325 L 1619 322 L 1618 320 L 1617 314 L 1618 307 L 1619 303 L 1620 300 L 1621 297 L 1623 292 L 1625 288 L 1628 282 L 1631 279 L 1635 278 L 1652 273 L 1657 271 L 1659 270 L 1662 267 L 1663 265 Z M 1679 249 L 1686 249 L 1688 250 L 1690 252 L 1691 252 L 1692 253 L 1692 254 L 1694 256 L 1695 259 L 1695 263 L 1696 264 L 1696 267 L 1694 274 L 1692 273 L 1690 271 L 1687 270 L 1684 268 L 1681 266 L 1674 259 L 1674 257 L 1673 255 L 1674 253 L 1677 250 Z M 1665 246 L 1665 249 L 1664 252 L 1663 262 L 1660 259 L 1656 259 L 1652 260 L 1648 262 L 1644 261 L 1648 257 L 1653 253 L 1656 251 L 1659 249 L 1663 247 Z M 1340 206 L 1356 206 L 1358 207 L 1361 210 L 1361 215 L 1357 226 L 1356 228 L 1355 230 L 1340 245 L 1336 248 L 1333 250 L 1330 252 L 1325 255 L 1323 256 L 1321 257 L 1316 259 L 1311 260 L 1306 263 L 1301 265 L 1283 271 L 1279 272 L 1275 273 L 1260 276 L 1251 277 L 1240 277 L 1239 278 L 1229 278 L 1213 277 L 1205 276 L 1198 275 L 1191 274 L 1184 272 L 1179 270 L 1174 268 L 1166 264 L 1162 260 L 1162 258 L 1162 255 L 1162 253 L 1163 251 L 1167 247 L 1170 245 L 1173 243 L 1175 242 L 1177 242 L 1179 241 L 1183 238 L 1187 236 L 1193 234 L 1202 231 L 1212 228 L 1223 225 L 1231 223 L 1243 220 L 1257 217 L 1262 216 L 1267 215 L 1278 213 L 1291 211 L 1298 210 L 1306 209 L 1315 208 L 1325 207 Z M 1546 150 L 1551 150 L 1554 151 L 1556 152 L 1561 157 L 1560 163 L 1557 164 L 1552 166 L 1548 167 L 1544 168 L 1536 169 L 1512 168 L 1518 162 L 1521 160 L 1524 158 L 1532 154 L 1535 153 L 1538 152 L 1542 151 Z" fillRule="evenodd" />
                </g>
              </svg>
            </Link>
            
            {/* Plakietki zaufania. 29.10.2026: "Reviews 5★" (Fixly, bez linku
                do zrodla) zastapiona demo panelu klienta - decyzja D3 z planu
                przewagi; wraca ocena Google, gdy bedzie 5+ opinii. Po polsku
                dodatkowo link do wynikow wdrozen z danymi GSC (wpis tylko w PL).
                Widocznosc od 1200 px bez zmian (globals.css). */}
            <div className="header-award-badges">
              <a href={panelDemoUrl(lang)} className="badge-pill badge-pill--link" data-cta="header_panel_demo" style={{
                color: naJasnym ? 'var(--color-text-muted)' : 'rgba(255,255,255,0.85)',
                background: naJasnym ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255,255,255,0.1)',
                borderColor: naJasnym ? 'var(--color-border)' : 'rgba(255,255,255,0.2)',
                transition: 'color 0.35s ease, background-color 0.35s ease, border-color 0.35s ease'
              }}>{x('Demo panelu klienta', 'Client portal demo', 'Live-Demo')}</a>
              {lang === 'pl' && (
                <Link href="/blog/wyniki-wdrozen-seo-2026" className="badge-pill badge-pill--link" style={{
                  color: naJasnym ? 'var(--color-text-muted)' : 'rgba(255,255,255,0.85)',
                  background: naJasnym ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255,255,255,0.1)',
                  borderColor: naJasnym ? 'var(--color-border)' : 'rgba(255,255,255,0.2)',
                  transition: 'color 0.35s ease, background-color 0.35s ease, border-color 0.35s ease'
                }}>Wyniki 5 domen · dane GSC</Link>
              )}
            </div>
          </div>

          <div className="header-right" style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexShrink: 0 }}>
            {/* Language Switcher (PL | EN).
                Aktywny jezyk byl oznaczony tylko kolorem (na podstronach
                1,42:1 miedzy aktywnym a nieaktywnym), grupa nie miala nazwy,
                a "EN" bez lang="en" czytnik wymawial polska synteza. Stan
                niesie teraz aria-pressed, a separator "|" nie jest czytany
                (05.10.2026). 5.11.2026 (T1b): przyciski zamienione na linki <a>
                z hrefLang i lang; stan aktywny niesie aria-current. */}
            <div className="lang-switcher" role="group" aria-label={tr(lang, 'Język strony', 'Site language')} style={{
              background: naJasnym ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255,255,255,0.1)',
              borderColor: naJasnym ? 'var(--color-border)' : 'rgba(255,255,255,0.2)',
              color: naJasnym ? 'var(--color-text-dark)' : '#FFFFFF',
              transition: 'color 0.35s ease, background-color 0.35s ease, border-color 0.35s ease'
            }}>
              <NextLink
                href={hrefJezyka('pl')}
                hrefLang="pl"
                lang="pl"
                prefetch={false}
                className={`lang-btn ${tr(lang, 'active', '')}`}
                aria-current={lang === 'pl' ? 'true' : undefined}
                style={{ 
                  color: lang === 'pl' ? (naJasnym ? 'var(--color-text-dark)' : '#FFFFFF') : (naJasnym ? 'var(--color-text-muted)' : 'rgba(255,255,255,0.5)'), 
                  transition: 'color 0.35s ease' 
                }}
                onClick={() => onLangClick('pl')}
                title="Polski"
              >
                PL
              </NextLink>
              <span aria-hidden="true" style={{ opacity: 0.35 }}>|</span>
              <NextLink
                href={hrefJezyka('en')}
                hrefLang="en"
                lang="en"
                prefetch={false}
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                aria-current={lang === 'en' ? 'true' : undefined}
                style={{ 
                  color: lang === 'en' ? (naJasnym ? 'var(--color-text-dark)' : '#FFFFFF') : (naJasnym ? 'var(--color-text-muted)' : 'rgba(255,255,255,0.5)'), 
                  transition: 'color 0.35s ease' 
                }}
                onClick={() => onLangClick('en')}
                title="English"
              >
                EN
              </NextLink>
              {/* Wersja niemiecka: przycisk tylko dla strony z niemieckim odpowiednikiem i tylko przy aktywnej wersji DE (lib/stronyDe.js). */}
              {maWersjeDe(sciezka) && (
                <>
                  <span aria-hidden="true" style={{ opacity: 0.35 }}>|</span>
                  <NextLink
                    href={hrefJezyka('de')}
                    hrefLang="de"
                    lang="de"
                    prefetch={false}
                    className={`lang-btn ${lang === 'de' ? 'active' : ''}`}
                    aria-current={lang === 'de' ? 'true' : undefined}
                    style={{
                      color: lang === 'de' ? (naJasnym ? 'var(--color-text-dark)' : '#FFFFFF') : (naJasnym ? 'var(--color-text-muted)' : 'rgba(255,255,255,0.5)'),
                      transition: 'color 0.35s ease'
                    }}
                    onClick={() => onLangClick('de')}
                    title="Deutsch"
                  >
                    DE
                  </NextLink>
                </>
              )}
            </div>

            {/* Logowanie do panelu klienta i panelu administratora. Drugorzędne
                wobec „Wyceń projekt”, więc obrys zamiast wypełnienia. Na telefonie
                zostaje sama ikona 44x44, bo „Wyceń projekt” jest tam ukryty
                i nagłówek ma miejsce tylko na ikony (17.10.2026). */}
            <a
              href={panelLoginUrl(lang)}
              className="header-login-btn"
              aria-label={x('Zaloguj się do panelu klienta', 'Log in to the client portal', 'Im Kundenportal anmelden')}
              style={{
                color: naJasnym ? 'var(--color-text-dark)' : '#FFFFFF',
                borderColor: naJasnym ? 'var(--color-border)' : 'rgba(255,255,255,0.35)',
                background: naJasnym ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
                transition: 'color 0.35s ease, background-color 0.35s ease, border-color 0.35s ease'
              }}
            >
              <UserIcon />
              <span className="header-login-label">{x('Zaloguj się', 'Log in', 'Login')}</span>
            </a>

            {/* Header Hire Us Pill Button. Na stronach bez sekcji kontaktu
                (regulamin, cookies) klikniecie zmienialo tylko adres na
                #kontakt - przejdzDoSekcji przenosi wtedy na strone glowna
                (05.10.2026). 5.11.2026 (A3b/BL-02): na tych stronach takze href
                prowadzi wprost do formularza strony glownej (bez JS i dla crawlera). */}
            <a href={bezFormularza(sciezka, lang) ? (lang === 'de' ? '/de#kontakt' : lang === 'pl' ? '/#kontakt' : '/en#contact') : hash('kontakt', lang)} onClick={(e) => przejdzDoSekcji(e, 'kontakt', lang, router)} className="header-hire-btn" data-cta="header" style={{
              background: 'var(--w-pomarancz-przycisk)',
              color: 'var(--w-na-pomaranczu)',
              transition: 'color 0.35s ease, background-color 0.35s ease, border-color 0.35s ease'
            }}>
              {t('cta')}
            </a>

            {/* KOTA Circular Menu Toggle Trigger. Etykiety byly po angielsku
                ("Toggle Menu") takze na stronach lang="pl" - czytnik czytal je
                polska synteza; brakowalo tez aria-expanded i aria-controls
                (05.10.2026). */}
            <button
              ref={triggerRef}
              className="kota-menu-trigger"
              style={{
                background: naJasnym ? '#000000' : '#FFFFFF',
                color: naJasnym ? '#FFFFFF' : '#000000',
                transition: 'color 0.35s ease, background-color 0.35s ease, border-color 0.35s ease'
              }}
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls="menu-glowne"
              aria-label={tr(lang, 'Otwórz menu', 'Open menu')}
              title={tr(lang, 'Otwórz menu', 'Open menu')}
            >
              ≡
            </button>
          </div>
        </div>
      </header>

      {/* Rozwiniete menu (przebudowa 18.11.2026). Zostaje z poprzedniej wersji:
          markup zawsze w DOM (crawler widzi linki w HTML serwerowym; visibility:hidden
          usuwa menu z kolejnosci Tab i drzewa dostepnosci, gdy zamkniete), role="dialog" +
          aria-modal, pulapka Tab i Escape (useEffect wyzej), klasa kota-fullscreen-menu
          (tlo, kolory fokusu, ukrywanie przycisku cookies). Nowe: grupy linkow z krotkimi
          etykietami (zwykly tekst + aria-labelledby, bez naglowkow), kolumny na desktopie,
          zwijane grupy na telefonie, CTA i kontakt w stopce, przelacznik jezyka, ruch
          opacity + transform 240 ms. Style: components/HeaderMenu.css. */}
      <div
        ref={menuRef}
        id="menu-glowne"
        className={`kota-fullscreen-menu menu-ov${menuExpanded ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!menuOpen}
        style={{
          visibility: menuOpen ? 'visible' : 'hidden',
          pointerEvents: menuOpen ? 'auto' : 'none'
        }}
      >
        <div className="menu-pasek">
          <div className="menu-pasek-wew">
            <div className="menu-jezyk" role="group" aria-label={tr(lang, 'Język strony', 'Site language')}>
              <NextLink
                href={hrefJezyka('pl')}
                hrefLang="pl"
                lang="pl"
                prefetch={false}
                className="menu-jezyk-link"
                aria-current={lang === 'pl' ? 'true' : undefined}
                onClick={() => onLangClick('pl')}
                title="Polski"
              >PL</NextLink>
              <span aria-hidden="true" className="menu-jezyk-kreska" />
              <NextLink
                href={hrefJezyka('en')}
                hrefLang="en"
                lang="en"
                prefetch={false}
                className="menu-jezyk-link"
                aria-current={lang === 'en' ? 'true' : undefined}
                onClick={() => onLangClick('en')}
                title="English"
              >EN</NextLink>
              {maWersjeDe(sciezka) && (
                <>
                  <span aria-hidden="true" className="menu-jezyk-kreska" />
                  <NextLink
                    href={hrefJezyka('de')}
                    hrefLang="de"
                    lang="de"
                    prefetch={false}
                    className="menu-jezyk-link"
                    aria-current={lang === 'de' ? 'true' : undefined}
                    onClick={() => onLangClick('de')}
                    title="Deutsch"
                  >DE</NextLink>
                </>
              )}
            </div>
            {/* transitionProperty: regula .kota-menu-trigger ma transition: all, wiec X
                dziedziczyl visibility menu z animacja i przez pierwsze klatki mial
                computed visibility hidden - focus() po otwarciu bywal ignorowany
                (WebKit: 1 z 3 prob) (05.10.2026). */}
            <button
              ref={closeRef}
              className="kota-menu-trigger close-variant"
              style={{ transitionProperty: 'transform, background-color, color, box-shadow' }}
              onClick={() => closeMenu(true)}
              aria-label={tr(lang, 'Zamknij menu', 'Close menu')}
              title={tr(lang, 'Zamknij menu', 'Close menu')}
            >
              ✕
            </button>
          </div>
        </div>

        <div className="menu-przewijanie">
          <div className="menu-tresc">
            {/* Linki menu w <nav> (05.10.2026): punkt orientacyjny nawigacji. */}
            <nav aria-label={tr(lang, 'Menu główne', 'Main menu')}>
              <div className="menu-siatka">
                {kolumnyMenu.map((kol, ki) => (
                  <div className="menu-kolumna" key={ki}>
                    {kol.map((g) => {
                      const otwarta = !kompakt || otwarteGrupy.includes(g.id);
                      const idEt = `menu-gr-${g.id}`;
                      return (
                        <div className="menu-grupa" key={g.id} style={{ '--i': grupyMenu.indexOf(g) }}>
                          {kompakt ? (
                            <button
                              type="button"
                              id={idEt}
                              className="menu-grupa-nazwa menu-grupa-przycisk"
                              aria-expanded={otwarta}
                              aria-controls={`${idEt}-lista`}
                              onClick={() => przelaczGrupe(g.id)}
                            >
                              <span>{g.etykieta}</span>
                              <span className="menu-szewron" aria-hidden="true" />
                            </button>
                          ) : (
                            <p id={idEt} className="menu-grupa-nazwa">{g.etykieta}</p>
                          )}
                          <ul id={`${idEt}-lista`} className="menu-lista" aria-labelledby={idEt} hidden={!otwarta}>
                            {g.linki.map((l) => (
                              <li key={l.id}>
                                {l.adres ? (
                                  <NextLink
                                    href={l.adres}
                                    onClick={closeMenu}
                                    aria-current={jestAktualna(l.href) ? 'page' : undefined}
                                  >{l.tekst}</NextLink>
                                ) : (
                                  <Link
                                    href={l.hash ? { pathname: l.href, hash: l.hash } : l.href}
                                    onClick={closeMenu}
                                    aria-current={!l.hash && jestAktualna(l.href) ? 'page' : undefined}
                                  >{l.tekst}</Link>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </nav>
          </div>
        </div>

        <div className="menu-stopka">
          <div className="menu-stopka-wew">
            <div className="menu-akcje">
              <Link href={homeHash('kontakt', lang)} onClick={goToContact} data-cta="menu" className="menu-cta">{tr(lang, 'Darmowa Wycena', 'Free Quote')}</Link>
              <Link href={homeHash('kontakt', lang)} onClick={goToContact} data-cta="menu" className="menu-przycisk">{tr(lang, 'Kontakt', 'Contact')}</Link>
              <a href={panelLoginUrl(lang)} onClick={closeMenu} className="menu-przycisk">{x('Logowanie do panelu', 'Portal login', 'Portal-Login')}</a>
            </div>
            <div className="menu-kontakt">
              <div className="menu-kontakt-poz">
                <span className="menu-kontakt-etykieta">{tr(lang, 'Napisz do nas', 'Email Us')}</span>
                <a href="mailto:kontakt@ai-seo-company.pl" className="menu-kontakt-wartosc" data-cta="menu">kontakt@ai-seo-company.pl</a>
              </div>
              <div className="menu-kontakt-poz">
                <span className="menu-kontakt-etykieta">{tr(lang, 'Zadzwoń', 'Call us')}</span>
                <a href="tel:+48518815055" className="menu-kontakt-wartosc" data-cta="menu">{lang === 'de' ? '+48 518 815 055' : '518 815 055'}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
