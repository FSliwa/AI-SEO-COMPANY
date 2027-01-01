// Portfolio: teksty słowo w słowo z components/Portfolio.jsx i Realizacje.jsx, zrzuty i alty z Portfolio.jsx.
import { dokladnie, odmianaPl, wSkrocie } from '@/lib/formatGsc';

export function teksty(lang) {
  const pl = lang === 'pl';
  return {
    nad: pl ? 'Nasze wyniki' : 'Our results',
    wstep: pl
      ? [
        'Zobacz wskaźniki wzrostu poparte twardymi danymi analitycznymi klientów. Każdy kafelek to prawdziwy zrzut strony zaprojektowanej przez nasz zespół, a dane z Google Search Console (kliknięcia i wyświetlenia) pokazują wykresy poniżej.',
        'Tak wygląda pozycjonowanie stron: raportujemy zapytania i widoczność z Twoich kont, w stałym abonamencie z jawnym celem TOP 3. Zapytania i dziennik prac widzisz codziennie, pozycje co tydzień.',
      ]
      : [
        'Explore analytics-backed growth metrics across our client case studies. Every tile is a real screenshot of a website designed by our team, and the Google Search Console data (clicks and impressions) is shown in the charts below.',
        'This is how SEO looks with us: we report enquiries and visibility from your own accounts, on a fixed subscription with an explicit TOP 3 goal. You see enquiries and the work log every day, and positions every week.',
      ],
    wiecej: pl ? 'Zobacz zakres współpracy' : 'See how we work',
    realizacje: pl ? 'Wybrane realizacje' : 'Selected case studies',
    widocznosc: pl ? 'Widoczność w Google' : 'Visibility in Google',
    miaryOpis: pl ? 'Dane na wykresie' : 'Chart data',
    miary: pl ? { wysw: 'Wyświetlenia', klik: 'Kliknięcia' } : { wysw: 'Impressions', klik: 'Clicks' },
    cta: pl ? 'Zobacz, jak rosły wyniki' : 'Ask for the Search Console data',
    // Zdanie z components/Linia89.jsx (migawka z datą, stąd własne liczby).
    podpis: pl
      ? ['Staniax: z 9 do 89 kliknięć z Google tygodniowo.', 'Kropka to tydzień, od 24.09 do 23.12.2026. Źródło: Google Search Console.']
      : ['Staniax: from 9 to 89 Google clicks a week.', 'Each dot is one week, 24 Sep to 23 Dec 2026. Source: Google Search Console.'],
    // Nowe podpisy interfejsu.
    inne: pl ? 'Pozostałe miary' : 'Other metrics',
    suwak: pl ? 'Tydzień pomiaru' : 'Week measured',
    zrzuty: pl ? 'Zrzuty stron naszych klientów' : 'Screenshots of our clients’ websites',
  };
}

const z = (src, w, h, alt, altEn, srcEn) => ({ src: `/projects/mosaic/${src}.webp`, srcEn: srcEn && `/projects/mosaic/${srcEn}.webp`, w, h, alt, altEn });

export const ZRZUTY = {
  elkat: z('elkat-a-v2', 1200, 970, 'Sekcja hero katalogu komponentów elektrycznych Elkat Power', 'Hero section of the Elkat Power electrical components catalogue'),
  mad: z('mad-a-v2', 1200, 840, 'Sekcja hero strony głównej restauracji Madame Thai', 'Hero section of the Madame Thai restaurant homepage'),
  own: z('own-hero-pl5', 1200, 752, 'Sekcja hero strony AI SEO COMPANY - krzywa wzrostu i wynik klienta', 'Hero section of the AI SEO COMPANY website - growth curve and a client result', 'own-hero-en5'),
  ase: z('ase-a-v4', 1200, 640, 'Pełna sekcja hero platformy AISAS (ASE-BOT) - AI trading i analiza rynków, angielski nagłówek o analizie rynków kontraktów terminowych i ilustracja satelity', 'Hero section of the AISAS (ASE-BOT) trading platform homepage - “Advanced AI trading & quant market analysis for futures markets” headline with a satellite illustration'),
  tql: z('tql-a-v2', 1200, 840, 'Sekcja hero strony głównej TQL - wdrożenia norm ISO, nagłówek o wdrażaniu systemów ISO i przygotowaniu do certyfikacji oraz liczby klientów', 'Hero section of the TQL ISO implementation homepage - ISO management system implementation and certification headline with client figures', 'tql-a-en-v2'),
  sta: z('sta-a-v4', 1200, 800, 'Sekcja „Kim jesteśmy" strony Staniax - metalizacja próżniowa, ponad 25 lat doświadczenia', 'About section of the Staniax vacuum metallization website', 'sta-a-en3'),
  blog: z('own-blog-pl9', 1200, 840, 'Blog AI SEO COMPANY - artykuły o SEO i web designie, lista najnowszych artykułów', 'AI SEO COMPANY blog - articles on SEO and web design, list of the latest articles', 'own-blog-en8'),
  stef: z('fix-a-v2', 1200, 520, 'Sekcja hero strony producenta świetlików dachowych Stef-Bud', 'Hero section of the Stef-Bud skylight manufacturer website'),
  frazy: z('frazy-a', 1200, 783, 'Podstrona Frazy Studio - biała bluza oversize z nadrukiem samuraja w masce Noh, na tle rzeźbionej zieleni', 'Frazy Studio page - an off-white oversized hoodie with a samurai Noh mask print against sculpted greenery'),
  andrianna: z('andrianna-a', 1200, 750, 'Sekcja hero strony Babushkina Academy - makijaż permanentny i szkolenia PMU w Warszawie, nagłówek „Beauty with precision” i portret kobiety', 'Hero section of the Babushkina Academy website - permanent makeup and PMU training in Warsaw, “Beauty with precision” headline and a portrait of a woman'),
};

// Podpis przy zrzucie po najechaniu (rysuje go CSS z atrybutu data-nazwa).
export const NAZWY = {
  elkat: 'Elkat Power', mad: 'Madame Thai', own: 'AI SEO COMPANY', ase: 'AISAS', tql: 'TQL',
  sta: 'Staniax', blog: 'AI SEO COMPANY', stef: 'Stef-Bud', frazy: 'Frazy Studio', andrianna: 'Babushkina Academy',
};

// Dwa rzędy pod wykresem: dziesięć zrzutów, każdy raz.
export const RZEDY = [['elkat', 'mad', 'own', 'ase', 'tql'], ['sta', 'blog', 'stef', 'frazy', 'andrianna']];

// opinia: { cytat, osoba, zgoda: true } dopisujemy dopiero po otrzymaniu prawdziwej opinii i zgody klienta (wzór prośby: runda-13).
export const KLIENCI = [
  {
    id: 'staniax', seria: 'staniax', nazwa: 'Staniax', domena: 'staniax.pl', zrzut: 'sta',
    pl: { tag: 'SEO / strona WWW', kat: 'B2B Przemysł', opis: (kl, wy, d, slowo) => `Producent, którego strona startowała bez widoczności w Google: ${kl} ${slowo} i ${wy} wyświetleń w ostatnim oknie pomiaru (Search Console).` },
    en: { tag: 'SEO / website', kat: 'B2B Industry', opis: (kl, wy, d) => `A manufacturer whose website started with no Google visibility: ${kl} clicks and ${wy} Google impressions in the last ${d} days measured (Search Console).` },
  },
  {
    id: 'madame-thai', seria: 'madamethai', nazwa: 'Madame Thai', domena: 'madamethai.pl', zrzut: 'mad',
    pl: { tag: 'SEO lokalne / strona WWW', kat: 'Gastronomia', opis: (kl, wy, d, slowo) => `Nowa strona i widoczność w Mapach dla nowo otwartej lokalizacji restauracji: ${kl} ${slowo} i ${wy} wyświetleń w Google (Search Console).` },
    en: { tag: 'Local SEO / website', kat: 'Hospitality', opis: (kl, wy, d) => `A new website and Maps visibility for the newly opened restaurant location: ${kl} clicks and ${wy} Google impressions in ${d} days (Search Console).` },
  },
  {
    id: 'tql', seria: 'tql', nazwa: 'TQL', domena: 'tql.pl', zrzut: 'tql',
    pl: { tag: 'SEO / strona WWW', kat: 'ISO', opis: (kl, wy) => `Firma wdrażająca normy ISO: dynamiczny wzrost do ${kl} kliknięć i ${wy} wyświetleń w Google (Search Console).` },
    en: { tag: 'SEO / website', kat: 'ISO', opis: (kl, wy, d) => `ISO standards consultancy: rapid growth to ${kl} clicks and ${wy} Google impressions in ${d} days (Search Console).` },
  },
  {
    id: 'ase-bot', seria: 'ase-bot', nazwa: 'ASE-BOT', domena: 'ase-bot.live', zrzut: 'ase',
    pl: { tag: 'Projekt własny / SEO', kat: 'SaaS / AI', opis: (kl, wy, d, slowo) => `Nasz własny projekt AI: ${wy} wyświetleń i ${kl} ${slowo} w Google w konkurencyjnej niszy fintech (Search Console).` },
    en: { tag: 'Own project / SEO', kat: 'SaaS / AI', opis: (kl, wy, d) => `Our own AI project: ${wy} Google impressions in ${d} days and steady organic discovery (Search Console).` },
  },
  {
    id: 'stefbud', seria: 'stefbud', nazwa: 'Stef-Bud', domena: 'stefbud.com', zrzut: 'stef',
    pl: { tag: 'Produkcja / strona WWW i SEO', kat: 'Budownictwo B2B', opis: (kl, wy, d, slowo) => `Producent świetlików dachowych i pasm świetlnych: ${kl} ${slowo} i ${wy} wyświetleń na kluczowe zapytania B2B (Search Console).` },
    en: { tag: 'Manufacturing / web & SEO', kat: 'B2B Construction', opis: (kl, wy) => `Rooflight and skylight manufacturer: ${kl} clicks and ${wy} Google impressions on key B2B searches (Search Console).` },
  },
];

const MIESIACE_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function dzien(iso, lang, zRokiem) {
  const [y, m, d] = iso.split('-');
  if (lang === 'pl') return zRokiem ? `${d}.${m}.${y}` : `${d}.${m}`;
  const s = `${Number(d)} ${MIESIACE_EN[Number(m) - 1]}`;
  return zRokiem ? `${s} ${y}` : s;
}

/** Liczby i daty jednego klienta z tych samych danych GSC, co wykres. */
export function dane(m, wygenerowano, lang) {
  const pl = lang === 'pl';
  const kl = dokladnie(m.totalClicks, pl ? 'pl' : 'en');
  const wy = wSkrocie(m.totalImpr, pl ? 'pl' : 'en');
  const akt = wygenerowano ? dzien(wygenerowano.slice(0, 10), lang, true) : null;
  const slowoKl = jednostka(m.totalClicks, 'klik', lang);
  return {
    kl,
    slowoKl,
    wy,
    dni: m.days,
    podpisWy: pl ? `wyświetleń w Google w\u00A0${m.days}\u00A0dni` : `Google impressions in\u00A0${m.days}\u00A0days`,
    podpisKl: pl ? `${slowoKl} z\u00A0wyszukiwarki w\u00A0${m.days}\u00A0dni` : `clicks from search in\u00A0${m.days}\u00A0days`,
    okres: `${pl ? 'Okres' : 'Period'}: ${m.days} ${pl ? 'dni' : 'days'}, ${dzien(m.startDate, lang)}-${dzien(m.endDate, lang, true)}`,
    zrodlo: pl
      ? `Źródło: Google Search Console${akt ? `, aktualizacja ${akt}` : ''}`
      : `Source: Google Search Console${akt ? `, updated ${akt}` : ''}`,
  };
}

export function jednostka(n, miara, lang) {
  if (lang === 'pl') return miara === 'wysw' ? odmianaPl(n, 'wyświetlenie', 'wyświetlenia', 'wyświetleń') : odmianaPl(n, 'kliknięcie', 'kliknięcia', 'kliknięć');
  const s = miara === 'wysw' ? 'impression' : 'click';
  return n === 1 ? s : `${s}s`;
}
