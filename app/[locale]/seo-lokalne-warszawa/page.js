export async function generateMetadata({ params }) {
  const { locale } = await params;
  return {
  title: locale === 'en' ? 'Local SEO Warsaw | Google Maps Visibility for Companies' : 'SEO Lokalne Warszawa | Pozycjonowanie Lokalne Firm',
  description: locale === 'en' ? 'Local SEO agency for Google Maps rankings in Warsaw. We optimise your Google Business Profile, NAP consistency and reviews so nearby customers find you.' : 'Pozycjonowanie lokalne i SEO lokalne w Warszawie. Zdominuj Mapy Google i Profil Firmy, zdobądź klientów z okolicy, wyprzedź lokalną konkurencję.',
      alternates: {
    canonical: locale === 'en' ? 'https://www.ai-seo-company.pl/en/local-seo-warsaw' : 'https://www.ai-seo-company.pl/seo-lokalne-warszawa',
    languages: {
      'pl': 'https://www.ai-seo-company.pl/seo-lokalne-warszawa',
      'x-default': 'https://www.ai-seo-company.pl/seo-lokalne-warszawa',
      'en': 'https://www.ai-seo-company.pl/en/local-seo-warsaw'
    }
  },
};
}

import Header from '@/components/Header';
import { zPodpisem } from '@/lib/nowa/uslugaPozycjonowanie';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import Pricing from '@/components/Pricing';
import ServiceCarousel from '@/components/service/ServiceCarousel';
import AppleFaq from '@/components/service/AppleFaq';
import SubpagePortfolio from '@/components/service/SubpagePortfolio';
import { Reveal } from '@/components/ScrollReveal';
import Wiersze from '@/components/Wiersze';
import Tablica from '@/components/r13-rs-Tablica';
import { Pas, Glowa } from '@/components/lokalne/Klocki';
import R12Rynki from '@/components/R12Rynki';
import CenaWHero from '@/components/CenaWHero';
import ServiceSchema from '@/components/ServiceSchema';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { hash } from '@/lib/anchors';
import Image from 'next/image';
import Byline from '@/components/Byline';
import TloGory from '@/components/TloGory';
import DowodyGsc from '@/components/DowodyGsc';
import { hrefJesliOpublikowana } from '@/lib/publikacja';
import PowiazaneUslugi from '@/components/service/PowiazaneUslugi';
import '@/app/r13/uslugi.css';

// 5.11.2026 (LO1; PLAN-v2 6.21, OP-09, OP-10, AV-06/Z1, CB-16, OP-04) - strona chroniona: tylko
// DODAWANIE w wersji PL (answer, nowe sekcje pod lang === 'pl'); answerEn i EN bez zmian poza kaflem Z1.
// Nowe pytania mają tylkoPl: true - na /en/local-seo-warsaw zostają 3 pytania, na PL jest 6.
// L1 (/pozycjonowanie-wizytowki-google) jest w partii 2: zdania z linkiem do niej renderują się
// dopiero po publikacji (hrefJesliOpublikowana, reguła 6.0). Link do sprawdzarki - po T0.2.
const HREF_L1 = hrefJesliOpublikowana('/pozycjonowanie-wizytowki-google');

const faqData = [
  {
    question: 'Kiedy zobaczę efekty pozycjonowania lokalnego w Warszawie?',
    questionEn: 'When will I see the effects of local SEO in Warsaw?',
    answer: 'Zoptymalizowana wizytówka Google Profil Firmy może przynieść pierwsze telefony i zapytania szybciej niż strona, czasem po kilku tygodniach. Celem dla uzgodnionych fraz lokalnych jest TOP 3 w 2-3 miesiące: postęp widzisz co tydzień w panelu klienta, a jeśli po 3 miesiącach cel nie jest osiągnięty, kolejny miesiąc pracujemy za 0 zł. W najbardziej konkurencyjnych dzielnicach Warszawy zbudowanie wiodącej pozycji może potrwać 3-6 miesięcy.',
    answerEn: 'An optimized Google Business Profile can bring the first new calls and inquiries sooner than the website, sometimes within a few weeks. The goal for agreed local keywords is a TOP 3 within 2-3 months: you track progress weekly in the client portal, and if we miss it after 3 months, the next month is on us. In the most competitive Warsaw districts, building a leading position can take 3-6 months. More on timelines: <a href="/en/blog/how-long-does-seo-take">how long does SEO take</a>.'
  },
  {
    question: 'Czy muszę posiadać fizyczne biuro w Warszawie?',
    questionEn: 'Do I need a physical office in Warsaw?',
    answer: 'Google preferuje firmy z weryfikowalnym adresem fizycznym. Jeśli obsługujesz klientów mobilnie na terenie Warszawy (np. hydraulik, mobilny mechanik), możemy ukryć dokładny adres, konfigurując tzw. obszar świadczenia usług (Service Area Business).',
    answerEn: 'Google prefers businesses with a verifiable physical address. If you serve clients mobile across Warsaw (e.g., plumber, mobile mechanic), we can hide the exact address by configuring a Service Area Business.'
  },
  {
    question: 'Czym różni się SEO lokalne od tradycyjnego pozycjonowania?',
    questionEn: 'How does local SEO differ from traditional SEO?',
    answer: 'SEO lokalne (w stolicy często wyszukiwane jako pozycjonowanie Warszawa lub pozycjonowanie stron Warszawa) skupia się na tzw. "Local Pack", czyli wynikach z Map Google (Mappack) oraz organicznych wynikach geolokalizowanych. Zamiast budować globalny zasięg, walczymy o klientów wyszukujących Twoich usług w promieniu kilku/kilkunastu kilometrów. Oba podejścia łączymy: zakres ogólnopolski opisujemy na stronie o <a href="/pozycjonowanie-stron-internetowych" style="text-decoration:underline">pozycjonowaniu stron</a>.',
    answerEn: 'Local SEO (or local search engine optimization) focuses on the "Local Pack"-results from Google Maps - and geolocated organic results. Instead of building global reach, we compete for clients searching for your services within a few miles radius.'
  },
  {
    // Nowe (LO1, OP-10): 40 słów; „ile kosztuje pozycjonowanie lokalne” 10/mies. (DataForSEO, 4.11.2026).
    id: 'ile-kosztuje-pozycjonowanie-lokalne',
    tylkoPl: true,
    question: 'Ile kosztuje pozycjonowanie lokalne?',
    // Poprawka 6.11.2026: zakres zgodny z listą pakietów (Pricing.jsx) - posty i odpowiedzi na opinie
    // nie są wpisane do SEO Standard.
    answer: 'Pozycjonowanie lokalne jest w cenie każdego pakietu, od 1 900 zł netto miesięcznie w SEO Standard, i obejmuje optymalizację wizytówki Google. Zakres stałego prowadzenia wizytówki (publikacje, odpowiedzi na opinie) zależy od pakietu. Umowa jest miesięczna, a pełne porównanie pakietów znajdziesz w <a href="/cennik-pozycjonowania" style="text-decoration:underline">cenniku pozycjonowania</a>.',
  },
  {
    // Nowe (LO1, OP-10): 44 słowa, bez liczby Senuto. Po T0.2 (POST /api/ai-check z pustym body = 400)
    // link 19 na słowach „Sprawdź za darmo, czy ChatGPT poleca Twoją firmę” → /sprawdz-widocznosc-w-ai.
    id: 'czy-chatgpt-poleca-firmy-lokalne',
    tylkoPl: true,
    question: 'Czy ChatGPT poleca firmy lokalne?',
    answer: 'W naszym teście API (4-5.11.2026) ChatGPT z wyszukiwaniem przy poleceniach firm najczęściej linkował do wyszukiwania w Mapach Google (59 z 62 linków), dlatego prowadzone SEO lokalne (ang. local SEO), w tym wizytówka z opiniami, ma znaczenie także tutaj. Nie wiemy, z jakich źródeł model składa opis firmy. Sprawdź za darmo, czy ChatGPT poleca Twoją firmę, gdy klient pyta o usługę w Twoim mieście.',
  },
  {
    // Nowe (LO1, CB-16): 45 słów (+7 z linkiem do L1 po jej publikacji); celowo inne zdania niż
    // FAQ 6 na L1 („Czym różni się pozycjonowanie wizytówki od pozycjonowania strony?”).
    // Zakres = karty i karuzela tej strony (kategorie, posty, NAP, nazwy dzielnic) + Z1 (opinie).
    id: 'seo-lokalne-a-wizytowka-google',
    tylkoPl: true,
    question: 'Czy SEO lokalne obejmuje prowadzenie wizytówki Google?',
    answer: 'Tak. Optymalizacja wizytówki Google jest w każdym naszym pakiecie SEO: uzupełniamy kategorie i usługi i pilnujemy, żeby nazwa, adres i telefon były takie same jak w katalogach. Posty co najmniej dwa razy w miesiącu i odpowiedzi na opinie w 48 godzin są w pakietach SEO Standard i Premium (porównanie w cenniku). Na stronie firmy dopisujemy treści z nazwami dzielnic, które wzmacniają widoczność w Mapach.'
      + (HREF_L1 ? ` Więcej o tej części pracy: <a href="${HREF_L1}" style="text-decoration:underline">pozycjonowanie wizytówki Google</a>.` : ''),
  },
  // 23.12.2026: „local seo agency” (US+GB ok. 5 000/mies.) było na /en/local-seo-warsaw tylko w treści.
  {
    tylkoEn: true,
    question: 'Co robi agencja SEO lokalnego co miesiąc?',
    questionEn: 'What does a local SEO agency do every month?',
    answer: '',
    answerEn: 'In our packages the monthly work covers your Google Business Profile (categories, services, at least two posts, replies to reviews within 48 hours), content and links for agreed local keywords, technical fixes on the website, and position checks on a map grid. You see the results every week in the client portal and get a report once a month. The exact scope depends on the package: SEO Standard covers up to 20 keywords, SEO Premium up to 50.'
  }
];

// 5.11.2026 (ALT; OP-16): karty 2-3 to zdjęcia stockowe (kłódka na drzwiach, 3 osoby przy laptopach),
// których alt PL był kopią H3 karty - decorative: true = w PL alt="" i bez title (SubpagePortfolio.jsx).
// Karta 1 (alt i plik z frazą „pozycjonowanie lokalne”) bez zmian do D18; alty EN bez zmian.
const portfolioCases = [
  {
    tag: 'Wizytówka Google (GBP)',
    tagEn: 'Google Business Profile (GBP)',
    title: 'Optymalizacja Profilu Firmy',
    titleEn: 'Business Profile Optimization',
    description: 'Konfigurujemy Twoją wizytówkę Google od A do Z. Wdrażamy odpowiednie słowa kluczowe, precyzyjne kategorie i system postów, który przyciąga uwagę klientów',
    descriptionEn: 'We configure your Google Business Profile from A to Z: the right keywords, precise categories and a posting system that reaches customers browsing Maps in Warsaw.',
    figura: 'mapa',
    imgAlt: 'Pozycjonowanie lokalne',
    imgAltEn: 'Local SEO',
    imgTitle: 'Pozycjonowanie lokalne',
    imgTitleEn: 'Local SEO Company',
    gradient: 'linear-gradient(135deg, var(--w-tusz) 0%, #111111 50%, #E1532C 100%)',
    // Audyt 3 (MT-05): bez liczb. Były „+150%” i „+85%” bez źródła; teraz wskaźniki, które mierzymy
    // w Profilu Firmy (wyświetlenia i połączenia), bez obiecanego wyniku.
    metric: 'Wyświetlenia',
    metricEn: 'Views',
    metricLabel: 'Co mierzymy w Profilu Firmy',
    metricLabelEn: 'What we track in the Business Profile',
    metric2: 'Telefony',
    metric2En: 'Calls',
    metric2Label: 'Połączenia z wizytówki',
    metric2LabelEn: 'Calls from the profile'
  },
  {
    tag: 'Sygnały NAP & cytacje',
    tagEn: 'NAP signals & citations',
    title: 'Budowanie Autorytetu Lokalnego',
    titleEn: 'Building Local Authority',
    description: 'Rejestrujemy firmę w katalogach branżowych i lokalnych, które mają ruch w Twojej branży (np. Panorama Firm, Pkt.pl). Pilnujemy, żeby nazwa, adres i telefon były wszędzie identyczne, bo spójne dane ułatwiają klientom znalezienie firmy.',
    descriptionEn: 'We register your business in industry and local directories that get traffic in your industry (e.g. Panorama Firm, Pkt.pl). We keep the name, address and phone number identical everywhere, because consistent data makes the business easier for customers to find.',
    figura: 'linki',
    decorative: true,
    imgAltEn: 'Local authority and NAP consistency',
    imgTitleEn: 'Building local authority',
    gradient: 'linear-gradient(135deg, #E1532C 0%, #E1532C 50%, #E1532C 100%)',
    // Audyt 3 (MT-05): bez „100%” i „Top 3” (wynik nie jest gwarantowany ani zmierzony u klienta).
    metric: 'NAP',
    metricLabel: 'Spójne nazwa, adres i telefon',
    metricLabelEn: 'Consistent name, address and phone',
    metric2: 'Katalogi',
    metric2En: 'Directories',
    metric2Label: 'Branżowe i lokalne',
    metric2LabelEn: 'Industry and local directories'
  },
  {
    tag: 'Opinie klientów',
    tagEn: 'Customer reviews',
    title: 'Strategia Zbierania Opinii',
    titleEn: 'Review Collection Strategy',
    description: 'Wdrażamy proces prośby o opinię po każdej usłudze, do każdego klienta, z bezpośrednim linkiem i odpowiedzią na każdą recenzję, zgodnie z zasadami Google (bez selekcji klientów i bez zachęt). Opinie to ważny sygnał',
    descriptionEn: 'We set up a process that asks every customer for a review after each job, with a direct link and a reply to every review, in line with Google policy (no customer filtering, no incentives). In local search, reviews are an important signal.',
    figura: 'rozmowa',
    decorative: true,
    imgAltEn: 'Review collection strategy',
    imgTitleEn: 'Review collection strategy',
    gradient: 'linear-gradient(135deg, #E1532C 0%, #E1532C 50%, #E1532C 100%)',
    // Z1 / AV-06 (5.11.2026): „Średnia ocen 5.0” nie miała źródła. Teraz proces, który obiecujemy
    // (PLAN-v2 6.26, LOK: odpowiedź na każdą opinię ≤ 48 h), a nie wynik klienta.
    // Poprawka 6.11.2026: bez obietnicy czasu odpowiedzi (≤ 48 h) do potwierdzenia przez właściciela.
    metric: 'Opinie',
    metricEn: 'Reviews',
    metricLabel: 'Proces zbierania i odpowiedzi',
    metricLabelEn: 'Collection and reply process',
    metric2: 'Zaufanie',
    metric2En: 'Trust',
    metric2Label: 'Wiarygodność',
    metric2LabelEn: 'Credibility'
  }
];

const carouselItems = [
  {
    number: 'Audyt',
    numberEn: 'Audit',
    metric: 'Diagnoza',
    figura: 'lupa',
    metricEn: 'Diagnosis',
    title: 'Analiza Konkurencji',
    titleEn: 'Competitor Analysis',
    description: 'Weryfikujemy, co robią liderzy w Twojej dzielnicy i wyznaczamy plan działania oparty na danych.',
    descriptionEn: 'We verify what the leaders in your area are doing and define a data-driven action plan.',
    width: 'min(85vw, 470px)',
    minHeight: '370px'
  },
  {
    number: 'Mapy',
    numberEn: 'Maps',
    metric: 'Profil Firmy',
    metricEn: 'Business Profile',
    figura: 'mapa',
    title: 'Konfiguracja Wizytówki',
    titleEn: 'Profile Configuration',
    description: 'Konfigurujemy Twój Profil Firmy w Google z dostępem menedżera (właścicielem pozostajesz Ty), uzupełniając go o odpowiednie frazy i tagi.',
    descriptionEn: 'We set up your Google Business Profile with manager access (you remain the owner), completing it with the right keywords and tags.',
    width: 'min(75vw, 360px)'
  },
  {
    number: 'Linki',
    numberEn: 'Links',
    metric: 'Autorytet',
    figura: 'linki',
    metricEn: 'Authority',
    title: 'Lokalny Link Building',
    titleEn: 'Local Link Building',
    description: 'Zdobywamy wzmianki o Twojej firmie na lokalnych warszawskich portalach i branżowych stronach.',
    descriptionEn: 'We acquire mentions of your business on local portals and industry websites.',
    width: 'min(80vw, 430px)',
    minHeight: '380px'
  },
  {
    number: 'Treść',
    numberEn: 'Content',
    metric: 'On-Page',
    figura: 'okno',
    title: 'Optymalizacja Witryny',
    titleEn: 'Website Optimization',
    description: 'Dodajemy modyfikatory lokalne (nazwy dzielnic Warszawy) na stronę oraz wdrażamy Schema LocalBusiness.',
    descriptionEn: 'We add local modifiers to your pages and implement Schema LocalBusiness markup.',
    width: 'min(75vw, 370px)'
  }
];

export default async function SeoLokalneWarszawaPage({ params }) {
  // useLocale() w komponencie serwerowym czyta kontekst zadania i wymuszal
  // dynamiczne renderowanie CALEJ trasy (jedyna nie-statyczna strona po
  // wdrozeniu ISR). Locale bierzemy z params, jak na pozostalych stronach.
  const { locale } = await params;
  setRequestLocale(locale);
  const lang = locale;
  // FAQPage = pytania widoczne na stronie: PL 6, EN 4 (bez pytań drugiego języka).
  const faqWidoczne = faqData.filter((f) => (lang === 'pl' ? !f.tylkoEn : !f.tylkoPl));
  return (
    <>
      <ServiceSchema variant="seo-lokalne" />
      <Header />
      <Breadcrumbs pl="SEO Lokalne Warszawa" en="Local SEO Warsaw" />
      <main className="subpage-main lb-main" style={{ paddingTop: '100px', color: 'var(--color-text-main)', minHeight: '100vh' }}>
        
        {/* Hero Banner */}
        <section className="subpage-hero tlo-gory-hero r12-waw" data-petla="" data-wskaznik="" style={{ position: 'relative' }}>
          <TloGory lang={locale} />
          <div className="container">
            <Reveal>
              <div className="section-tag">
                <span className="asterisk" aria-hidden="true">✳</span>
                {lang === 'pl' ? 'SEO Warszawa. Konkurent wyżej?' : 'Local B2B & B2C marketing'}
              </div>
              
              <h1 className="hu-h1" style={{ fontWeight: 500, color: 'var(--w-tusz)', letterSpacing: '-0.04em' }}>
                {lang === 'pl' ? 'SEO lokalne i pozycjonowanie lokalne w Warszawie' : 'Local SEO and Google Maps visibility in Warsaw'}
              </h1>

              <p className="hu-pod">
                {lang === 'pl' ? (
                  <>Zdominuj Swoją Ofertą<br/>Mapy Google</>
                ) : (
                  <>Dominate Your Offer<br/>Google Maps</>
                )}
              </p>

              <p className="hero-lead">
                {lang === 'pl' 
                  ? <>Pozycjonowanie stron w Warszawie od <span style={{ color: 'var(--w-pomarancz-tekst)', fontWeight: 'bold' }}>1 900 zł netto/mies.</span> Umowa na miesiąc. Wizytówka Google, Mapy i wyniki organiczne dla firm z Warszawy - skuteczne <span style={{ fontWeight: 'bold' }}>pozycjonowanie lokalne</span> bez wieloletnich umów.</>
                  : <>Harness the power of local searches. Effective local SEO optimization helps scale businesses by combining <span style={{ color: 'var(--w-pomarancz-tekst)' }}>advanced analytics with proven visibility strategies</span>. Dominate your market!</>}
              </p>
              <div className="hero-cta-row">
                <a href={hash('kontakt', locale)} className="hero-btn-primary" data-cta="service_hero_warszawa">
                  {lang === 'pl' ? zPodpisem('Wyceń projekt', 'Sprawdź Swój Potencjał') : zPodpisem('Get Proposal', 'Check Your Potential')} 
                  <span aria-hidden="true">→</span>
                </a>
                <a href="tel:+48518815055" className="hero-btn-secondary" data-cta="service_hero_warszawa_tel">
                  {lang === 'pl' ? 'Zadzwoń: 518 815 055' : 'Call: +48 518 815 055'}
                </a>
              </div>
              {/* Obietnice z nagłówków RSA w pierwszym ekranie. */}
              <ul className="r12-obietnice">
                {(lang === 'pl'
                  ? ['Wizytówka Google w cenie', 'Raport co miesiąc', 'Odpowiedź w 24 h, 7 dni w tygodniu']
                  : ['Google Business Profile included', 'Monthly report', 'Reply within 24 h, 7 days a week']
                ).map((o, i) => (
                  <li key={o} style={{ '--i': i }}>
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5 6.5 12.5 13.5 4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {o}
                  </li>
                ))}
              </ul>
              <CenaWHero locale={locale} pozycje={[{ klucz: 'seoStandard', nazwa: 'SEO Standard' }]} />
              <div className="r12-waw-dol">
                <p className="hu-dodatek">Search Engine Optimization - <span style={{ whiteSpace: 'nowrap' }}>Local SEO Warsaw</span></p>
                {/* OP-14: autor i data (LASTMOD); na /en Byline nic nie renderuje. */}
                <Byline sciezka="/seo-lokalne-warszawa" />
              </div>
            </Reveal>
          </div>
        </section>

        <DowodyGsc />

        {/* Carousel */}
        <ServiceCarousel
          tag={lang === 'pl' ? 'Skuteczny proces' : 'Proven process'}
          title={lang === 'pl'
            ? 'Inżynieria Zysku na Rynku Lokalnym'
            : 'Engineering Profit in the Local Market'}
          subtitle={lang === 'pl'
            ? 'Proces optymalizacji, który transformuje przypadkowych klikających w płacących klientów z Twojej okolicy.'
            : 'A local SEO process that turns accidental clicks into paying customers from your own neighbourhood.'}
          items={carouselItems}
        />

        <Pas>
          <Glowa tytul={lang === 'pl' ? 'Pozycjonowanie stron w Warszawie - dlaczego lokalnie?' : 'Why Local SEO & Search Engine Optimization Matters'}>
            <p>
              {lang === 'pl'
                  ? 'Zrozum, jak zachowują się użytkownicy smartfonów poszukujący usług.'
                  : 'Understand how smartphone users behave when they search for services near them.'}
            </p>
            {/* OP-09 (link 21): osłabia kanibalizację „pozycjonowanie stron warszawa” ze stroną główną;
                anchor zgodny z istniejącym „agencja seo warszawa” → /. Bez nowego H2 z „Warszawa” (G1). */}
            {lang === 'pl' && (
              <p>
                Jeśli szukasz agencji do pozycjonowania całej strony, a nie tylko widoczności w okolicy, zobacz, jak pracuje nasza <Link href="/">agencja SEO w Warszawie</Link>.
              </p>
            )}
          </Glowa>
          <Wiersze
            pozycje={[
              {
                figura: 'lupa',
                tytul: lang === 'pl' ? 'Wyszukiwania z Intencją "Near Me"' : 'Searches with local intent',
                tresc: (
                  <>
                    <p className="sr-only">{lang === 'pl' ? 'Zasada' : 'Rule'}</p>
                    <p>{lang === 'pl' ? <>Duża część wyszukiwań w Google ma intencję lokalną, a Google pokazuje w nich pakiet lokalny z Mapami. Profesjonalne <span style={{ fontWeight: 'bold' }}>pozycjonowanie lokalne</span> sprawia, że klienci są gotowi do natychmiastowego telefonu lub wizyty w lokalu. Polecamy także sprawdzić <Link href="/blog/jak-pozyskiwac-opinie-google-poradnik" >jak pozyskiwać opinie</Link>.</> : <>A large share of searches have local intent, and Google shows a local pack with Maps for them. Check out our <Link href="/blog/jak-pozyskiwac-opinie-google-poradnik" >Google reviews guide</Link>.</>}</p>
                  </>
                ),
              },
              {
                figura: 'okno',
                tytul: lang === 'pl' ? 'Widoczność Mobilna' : 'Mobile visibility',
                tresc: (
                  <>
                    <p className="sr-only">{lang === 'pl' ? 'Zasada' : 'Rule'}</p>
                    <p>{lang === 'pl' ? 'Dominacja na urządzeniach mobilnych to klucz w branżach lokalnych (gastronomia, usługi prawne, beauty), gdzie decyzje podejmuje się "w drodze".' : 'Mobile dominance is key in local industries (gastronomy, legal services, beauty), where decisions are made on the go.'}</p>
                  </>
                ),
              },
              {
                figura: 'cel',
                tytul: lang === 'pl' ? 'Wysoka Konwersja' : 'High conversion rate',
                tresc: (
                  <>
                    <p className="sr-only">{lang === 'pl' ? 'Zasada' : 'Rule'}</p>
                    <p>{lang === 'pl' ? 'Zapytania z Map często kończą się telefonem lub wizytą; mierzymy to w panelu klienta (połączenia, trasy).' : 'Searches in Maps often end in a call or a visit; we measure this in the client portal (calls, directions).'}</p>
                  </>
                ),
              },
            ]}
          />
          <div className="lb-cta">
            <a href={hash('kontakt', locale)} className="btn btn-primary" data-cta="service_mid_warszawa_1">
              {lang === 'pl' ? zPodpisem('Wyceń projekt', 'Odpowiedź w 24 h, 7\u00a0dni w\u00a0tygodniu') : zPodpisem('Get Proposal', 'Reply within 24 h, 7\u00a0days a\u00a0week')}
            </a>
          </div>
        </Pas>

        {/* Warszawa dzielnica po dzielnicy - tresc lokalna, ktorej nie da sie
            przeniesc do innego miasta. Strona celowala we fraze lokalna, nie
            majac ani jednej nazwy dzielnicy w tresci. */}
        <Pas ton="noc">
          <Glowa tytul={lang === 'pl' ? 'Pozycjonowanie lokalne w Warszawie dzielnica po dzielnicy' : 'Local SEO in Warsaw, district by district'}>
            <p>
              {lang === 'pl'
                  ? 'W wynikach lokalnych Google bierze pod uwagę trafność, odległość i rozpoznawalność firmy. Odległości nie zmienisz, więc w Warszawie liczy się to, gdzie szukający stoi względem firmy, i nie ma jednej strategii: inaczej wygląda walka o widoczność w Śródmieściu, a inaczej na Ursynowie.'
                  : 'In local results Google considers relevance, distance and prominence. You cannot change the distance, so in Warsaw what matters is where the searcher stands in relation to the business, and there is no single strategy: competing in Srodmiescie looks nothing like competing in Ursynow.'}
            </p>
          </Glowa>
          <R12Rynki
            mapa="warszawa"
            en={lang !== 'pl'}
            pozycje={[
                { tytul: lang === 'pl' ? 'Śródmieście i Wola' : 'Srodmiescie and Wola', tresc: <p>{lang === 'pl' ? 'Dzielnica biurowa, w której o te same frazy walczy wiele firm z jednej branży i w podobnej odległości od szukającego. Przy zbliżonej odległości o kolejności pomagają trafność wizytówki i jej rozpoznawalność: według Google m.in. liczba opinii i ocen oraz kompletność danych.' : 'An office district where many companies from one industry compete for the same phrases at a similar distance from the searcher. At a similar distance, the relevance of the profile and its prominence help: according to Google, among other things the number of reviews and ratings, and the completeness of the data.'}</p> },
                { tytul: lang === 'pl' ? 'Mokotów i Służewiec' : 'Mokotow and Sluzewiec', tresc: <p>{lang === 'pl' ? 'Dzielnica biurowa o wyraźnym rytmie dnia: szczyt wyszukiwań przypada na godziny pracy, a zapytania mają charakter „teraz i blisko". Kluczowe są aktualne godziny otwarcia, zdjęcia wnętrza i możliwość dojścia pieszo w kilka minut.' : 'An office district with a clear daily rhythm: searches peak during working hours and the intent is immediate and local. Accurate opening hours, interior photos and a few minutes\' walking distance decide the outcome.'}</p> },
                { tytul: lang === 'pl' ? 'Ursynów, Wilanów, Białołęka' : 'Ursynow, Wilanow and Bialoleka', tresc: <p>{lang === 'pl' ? 'Dzielnice mieszkaniowe, w których klienci szukają usług blisko domu. Odległość działa tu na korzyść firm z sąsiedztwa, a opinie od osób z okolicy wzmacniają rozpoznawalność wizytówki.' : 'Residential districts where customers look for services close to home. Distance works in favour of businesses from the neighbourhood, and reviews from people nearby strengthen the prominence of the profile.'}</p> },
                { tytul: lang === 'pl' ? 'Praga-Południe i Praga-Północ' : 'Praga-Poludnie and Praga-Polnoc', tresc: <p>{lang === 'pl' ? 'Gastronomia, rzemiosło i usługi. Regularne posty i odpowiedzi na opinie pomagają wyróżnić wizytówkę: według Google pozytywne opinie i pomocne odpowiedzi mogą pomóc firmie się wyróżnić.' : 'Restaurants, crafts and services. Regular posts and replies to reviews help a profile stand out: according to Google, positive reviews and helpful replies can help a business stand out.'}</p> },
              ]}
          />
          <div className="r12-waw-po">
            <p className="lb-tekst lb-cta">
              {lang === 'pl'
                  ? 'Jeśli obsługujesz klientów w całym mieście i nie masz lokalu z obsługą, konfigurujemy wizytówkę jako Service Area Business z obszarem obejmującym wszystkie dzielnice - wtedy o widoczność walczymy zasięgiem i opiniami, a nie adresem.'
                  : 'If you serve the whole city and have no walk-in location, we set the profile up as a Service Area Business covering every district - then visibility is won with service area and reviews rather than with an address.'}
            </p>
            <div className="lb-cta">
              <a href={hash('kontakt', locale)} className="btn btn-primary" data-cta="service_mid_warszawa_2">
                {lang === 'pl' ? zPodpisem('Wyceń projekt', 'Odpowiedź w 24 h, 7\u00a0dni w\u00a0tygodniu') : zPodpisem('Get Proposal', 'Reply within 24 h, 7\u00a0days a\u00a0week')}
              </a>
            </div>
          </div>
        </Pas>

        {/* LO1 (OP-10, PLAN-v2 6.21): information gain z panelu - pomiar siatką 7×7 (49 punktów co 14 dni,
            PanelPageClient.jsx:27). Tylko PL. Obraz = demo panelu, więc podpis „dane przykładowe”; od W4
            skan GRID własnej wizytówki z datą skanu (zmiana obrazu i podpisu = dodanie treści). */}
        {lang === 'pl' && (
          <Pas ton="brzoskwinia">
            <div className="lb-obraz">
              <div className="lb-bok-glowa">
                <h2 className="h-dlugi">
                  Jak mierzymy pozycjonowanie lokalne: siatka 7×7 w Mapach Google
                </h2>
                <p className="lb-tekst" style={{ marginTop: '1.5rem' }}>
                  Pozycja wizytówki w Mapach Google zależy od tego, gdzie stoi szukający. Dlatego co 14 dni sprawdzamy ją w siatce 7×7, czyli w 49 punktach wokół adresu firmy, a wynik widzisz w panelu klienta jako mapę. Od razu widać, w których miejscach wokół firmy jesteś w TOP 3, a gdzie wizytówka jeszcze nie wchodzi do pakietu lokalnego.
                </p>
                {HREF_L1 && (
                  <p className="lb-tekst lb-cta">
                    Pracę nad samym Profilem Firmy w Google, od kategorii po posty i opinie, opisujemy osobno na stronie <Link href={HREF_L1}>pozycjonowanie wizytówki Google</Link>.
                  </p>
                )}
              </div>
                <figure style={{ margin: 0 }}>
                  <Image
                    src="/images/panel/mapy-bez-menu.webp"
                    alt="Zakładka Mapy Google w panelu klienta: dwie siatki 7×7 z pozycją wizytówki demonstracyjnej stolarni dla fraz „stolarz” i „meble na wymiar” (dane przykładowe)"
                    width={1269}
                    height={1025}
                    sizes="(max-width: 960px) 100vw, 900px"
                    style={{ width: '100%', height: 'auto', aspectRatio: '1269 / 940', objectFit: 'cover', objectPosition: 'top', display: 'block', borderRadius: '12px', boxShadow: 'none' }}
                  />
                  <figcaption style={{ marginTop: '0.75rem', fontSize: '0.875rem', lineHeight: 1.5, color: 'var(--w-tusz-2)' }}>
                    Panel klienta, dane przykładowe: zielone punkty to miejsca, z których wizytówka jest w TOP 3 Map.
                  </figcaption>
                </figure>
            </div>
          </Pas>
        )}

        {/* Local SEO Strategy Section */}
        <Pas ton="noc" className="rs-lokalne">
          <div className="rs-siatka">
            <div className="rs-glowa">
              <h2 className="w-kropka">{lang === 'pl' ? 'Lokalna Optymalizacja Wyszukiwarek' : 'Local Search Engine Optimization'}</h2>
              <p>{lang === 'pl' ? 'Zaawansowane strategie dla firm szukających lokalnych rozwiązań SEO.' : 'Advanced strategies for businesses looking for local SEO solutions.'}</p>
            </div>
            <div className="rs-okolica">
              <h3>{lang === 'pl' ? 'Firma SEO w Twojej Okolicy' : 'A local SEO company'}</h3>
              <p>{lang === 'pl' ? 'Znalezienie wiarygodnego partnera jest kluczowe. Zapewniamy eksperckie strategie dominacji na lokalnym rynku, trafiając do klientów szukających usług w Twojej okolicy.' : 'Finding a reliable partner is crucial. If you are searching for SEO near me, we provide expert strategies to dominate your local market.'}</p>
            </div>
            <div className="rs-top3">
              <h3>{lang === 'pl' ? 'Najlepsze Lokalne SEO' : 'Leading local SEO'}</h3>
              <p>{lang === 'pl'
                  ? <>Nie gwarantujemy pozycji nr 1 - Google nas o zdanie nie pyta. Obiecujemy plan, robotę, panel klienta z mapami i wynikami organicznymi na bieżąco, comiesięczny raport oraz <span className="rs-cel" tabIndex={0}>cel TOP 3 dla uzgodnionych fraz w 2-3 miesiące</span>. Dedykowane usługi lokalnego SEO dopasowane do Twojego obszaru.</>
                  : <>We do not guarantee the #1 spot - Google does not ask our opinion. We promise a plan, the work, a client portal with map pack and organic results, a monthly report and <span className="rs-cel" tabIndex={0}>a TOP 3 goal for agreed keywords within 2-3 months</span>. Dedicated local SEO services tailored to your area.</>}</p>
              <div className="rs-haslo" aria-hidden="true">
                <span className="rs-wielkie">TOP 3</span>
                <span className="rs-czas">{lang === 'pl' ? '2-3 miesiące' : '2-3 months'}</span>
              </div>
              <Tablica en={lang === 'en'} />
            </div>
            {lang === 'en' && (
              <div className="rs-kraj">
                <h2 id="local-seo-vs-national-seo" className="lb-podtytul">
                  Local SEO vs national SEO
                </h2>
                <p className="lb-tekst">
                  Local SEO targets searches tied to a location (near me, city or district queries, and the Google Maps local pack) and relies on your Google Business Profile, reviews, NAP consistency and local service pages. National SEO targets country-wide queries without a city modifier through topic hubs, technical SEO and domain-level links. Service businesses that sell both locally and remotely often combine both in one roadmap.
                </p>
              </div>
            )}
          </div>
        </Pas>

        {/* Portfolio Section */}
        <SubpagePortfolio
          title={lang === 'pl' ? 'Sektor Strategii Lokalnych' : 'Local Strategy Sector'}
          subtitle={lang === 'pl'
            ? 'Poznaj kluczowe obszary, w których budujemy widoczność firm w wynikach w Warszawie - przykładowe scenariusze, ilustracja metody, nie wyniki konkretnych klientów'
            : 'The key areas of local search engine optimization we use to build companies\' visibility in the Warsaw results - illustrative scenarios of the method, not results of specific clients'}
          cases={portfolioCases}
          layout="vertical"
        />

        {/* Pricing */}
        <Pricing />

        <PowiazaneUslugi locale={lang} bez="/seo-lokalne-warszawa" items={lang === 'pl' ? ['/pozycjonowanie-stron-mazowsze', '/pozycjonowanie-wizytowki-google', '/audyt-seo'] : ['/pozycjonowanie-stron-mazowsze', '/pozycjonowanie-wizytowki-google', '/cennik-pozycjonowania']} />

        {/* FAQ Section */}
        <AppleFaq faqData={faqWidoczne} title={lang === 'pl' ? "Często zadawane pytania (Lokalne SEO)" : "Local Search Engine Optimization FAQs"} />

        <Contact />
      </main>
      <Footer />
    </>
  );
}
