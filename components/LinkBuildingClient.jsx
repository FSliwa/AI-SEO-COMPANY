'use client';

// Strona usługi: link building (PL /link-building, EN /en/link-building-services). 18.11.2026.
// Wzorzec: components/WizytowkaClient.jsx (najnowszy wzorzec strony usługowej: Reveal, AnswerBox,
// CompareTable, Zrodla, AppleFaq, Contact). PL i EN w jednym pliku; EN przez useLocale().
//
// Oferta (tylko to, co sprzedajemy, wg kodu): link building jest w pakietach SEO. Standard: 2 linki
// miesięcznie, Premium: 4 linki miesięcznie (components/Pricing.jsx, components/PricingClient.jsx);
// większe programy digital PR wycenia się indywidualnie, a proces i metryki (audyt, zasób, outreach,
// publikacja, raport KPI) opisuje artykuł /blog/link-building-b2b-dla-marketerow-strategie-i-checklista
// (sekcja „Jak podchodzimy do link buildingu w AI SEO COMPANY”). Bez obietnic liczby linków ponad
// pakiet i bez obietnic pozycji. Metody (broker linków, katalogi masowe, PBN) nie są w ofercie.
// Odróżnienie od artykułu B2B: tu usługa, zakres, ceny i pomiar; metody i checklista są w artykule.

import { useLocale } from 'next-intl';
import { zPodpisem } from '@/lib/nowa/uslugaPozycjonowanie';
import Contact from '@/components/Contact';
import AppleFaq from '@/components/service/AppleFaq';
import AnswerBox from '@/components/AnswerBox';
import Byline from '@/components/Byline';
import CompareTable from '@/components/CompareTable';
import Zrodla from '@/components/Zrodla';
import { Link } from '@/i18n/routing';
import { hash } from '@/lib/anchors';
import { hrefJesliOpublikowana } from '@/lib/publikacja';
import { UmHero, UmGlowa, UmKroki } from './uslugi-male/Klocki';
import { ScenaLancuch } from './uslugi-male/Sceny';
import R12Koniec from './uslugi-male/R12Koniec';
import R12Raport from './uslugi-male/R12Raport';

const SCIEZKA = '/link-building';
const DATA = '2026-11-18';

const ZRODLA_PL = [
  { url: 'https://developers.google.com/search/docs/crawling-indexing/links-crawlable?hl=pl', nazwa: 'Google Search Central: Wskazówki dotyczące linków (linki jako sygnał, tekst linku)', data: '2026-11-18' },
  { url: 'https://developers.google.com/search/docs/essentials/spam-policies?hl=pl', nazwa: 'Google Search Central: Zasady dotyczące spamu (spam linkowy, linki płatne)', data: '2026-11-18' },
];
const ZRODLA_EN = [
  { url: 'https://developers.google.com/search/docs/crawling-indexing/links-crawlable', nazwa: 'Google Search Central: SEO link best practices (links as a signal, anchor text)', data: '2026-11-18' },
  { url: 'https://developers.google.com/search/docs/essentials/spam-policies', nazwa: 'Google Search Central: Spam policies (link spam, paid links)', data: '2026-11-18' },
];


export default function LinkBuildingClient({ faqData }) {
  const lang = useLocale();
  const en = lang === 'en';
  const ZRODLA = en ? ZRODLA_EN : ZRODLA_PL;
  const kontakt = hash('kontakt', lang);
  const idEl = (pl, enId) => (en ? enId : pl);
  // Reguła 6.0: link do strony spoza rejestru pozostaje bez <a>, dopóki strona nie jest opublikowana.
  const hrefPorownanie = hrefJesliOpublikowana('/porownania/pozycjonowanie-za-efekt-czy-abonament');
  const hrefAutorytet = hrefJesliOpublikowana('/narzedzia/autorytet-domeny');
  const hrefDlugo = en ? '/blog/how-long-does-seo-take' : null;

  const wierszePakiety = en
    ? [
        { id: 'cena', co: 'Price', standard: 'from €450 net a month', premium: '€590 net a month' },
        { id: 'linki', co: 'Links a month', standard: '2', premium: '4' },
        { id: 'tresci', co: 'Content pieces a month', standard: '2', premium: '4' },
        { id: 'frazy', co: 'Keywords', standard: 'up to 20', premium: 'up to 50' },
        { id: 'strategia', co: 'Link building strategy', standard: 'yes', premium: 'yes, with expert article expansion' },
        { id: 'umowa', co: 'Contract', standard: 'monthly, cancellation at the end of the paid period', premium: 'monthly, cancellation at the end of the paid period' },
      ]
    : [
        { id: 'cena', co: 'Cena', standard: 'od 1 900 zł netto miesięcznie', premium: '2 500 zł netto miesięcznie' },
        { id: 'linki', co: 'Linki miesięcznie', standard: '2', premium: '4' },
        { id: 'tresci', co: 'Treści miesięcznie', standard: '2', premium: '4' },
        { id: 'frazy', co: 'Frazy', standard: 'do 20', premium: 'do 50' },
        { id: 'strategia', co: 'Strategia link buildingu', standard: 'tak', premium: 'tak, z rozbudową artykułów eksperckich' },
        { id: 'umowa', co: 'Umowa', standard: 'miesięczna, wypowiedzenie na koniec opłaconego okresu', premium: 'miesięczna, wypowiedzenie na koniec opłaconego okresu' },
      ];

  const wierszeKryteria = en
    ? [
        { id: 'trafnosc', kryterium: 'Topical relevance', szukamy: 'A site from your industry or your customers’ world', unikamy: 'An unrelated general portal' },
        { id: 'ruch', kryterium: 'Traffic of the source', szukamy: 'Real traffic from search engines', unikamy: 'No traffic or artificial traffic' },
        { id: 'miejsce', kryterium: 'Placement', szukamy: 'In the body of an article, in context', unikamy: 'Footer, sidebar, link lists' },
        { id: 'kotwica', kryterium: 'Anchor text', szukamy: 'Natural, descriptive, relevant to the page it points to', unikamy: 'Mass exact-match anchors for commercial phrases' },
        { id: 'profil', kryterium: 'Profile of the source site', szukamy: 'Diverse, editorial', unikamy: 'PBN networks and link schemes' },
      ]
    : [
        { id: 'trafnosc', kryterium: 'Zgodność tematyczna', szukamy: 'Serwis z Twojej branży lub ze świata Twoich klientów', unikamy: 'Ogólny portal bez związku z tematem' },
        { id: 'ruch', kryterium: 'Ruch źródła', szukamy: 'Prawdziwy ruch z wyszukiwarek', unikamy: 'Brak ruchu albo ruch sztuczny' },
        { id: 'miejsce', kryterium: 'Miejsce linku', szukamy: 'W treści artykułu, w kontekście', unikamy: 'Stopka, pasek boczny, listy linków' },
        { id: 'kotwica', kryterium: 'Tekst linku', szukamy: 'Naturalny, opisowy, pasujący do strony docelowej', unikamy: 'Masowe kotwice w dokładnym brzmieniu frazy komercyjnej' },
        { id: 'profil', kryterium: 'Profil serwisu źródłowego', szukamy: 'Zróżnicowany, redakcyjny', unikamy: 'Sieci PBN i schematy wymiany linków' },
      ];

  return (
    <main className="subpage-main um um-link" style={{ color: 'var(--w-tusz)', overflowX: 'clip' }}>
      <UmHero
        tlo="brzoskwinia"
        scena={<ScenaLancuch />}
        tag={<>{en ? 'SEO · Links' : 'SEO · Linki'}</>}
        h1={<>{en ? 'Link building services: editorial links inside your SEO package' : 'Link building: pozyskiwanie linków do Twojej strony w pakiecie SEO'}</>}
        lead={<>{en
                ? 'We do not sell links by the piece or in bulk. We build them as one part of SEO work, next to the audit, content and technical fixes, and larger digital PR programs are quoted individually. You see what was done in the client portal and in a monthly report.'
                : 'Nie sprzedajemy linków na sztuki ani hurtem. Budujemy je jako jedną z części pracy nad SEO, obok audytu, treści i poprawek technicznych, a większe programy digital PR wyceniamy indywidualnie. Co zrobiliśmy, widzisz w panelu klienta i w raporcie miesięcznym.'}</>}
        przyciski={<>
              <a href={kontakt} className="hero-btn-primary" data-cta="service_hero_link_building" data-plan="standard">
                {en ? zPodpisem('Get Proposal', 'Ask about link building in your package') : zPodpisem('Wyceń projekt', 'Zapytaj o link building w pakiecie')}{' '}<span aria-hidden="true">→</span>
              </a>
              <a href={`#${idEl('pakiety', 'packages')}`} className="hero-btn-secondary" data-cta="service_hero_link_building_pakiety">
                {en ? 'See how many links you get' : 'Zobacz, ile linków dostajesz'}
              </a>
        </>}
        stopka={<Byline sciezka={SCIEZKA} data={DATA} takzeEn />}
      />
      <div className="um-srodek um-odpowiedz">
        <AnswerBox etykieta={en ? 'Short answer' : undefined}>
                {en
                  ? 'Link building services are the work of earning links from other websites to yours: Google uses links as a signal of relevance and to find new pages. At AI SEO COMPANY link building is part of the SEO packages: 2 links a month in SEO Standard, from €450 net, and 4 links a month in SEO Premium, €590 net.'
                  : 'Link building to pozyskiwanie linków z innych stron do Twojej: Google używa linków jako sygnału trafności i do znajdowania nowych stron. W AI SEO COMPANY link building wchodzi w pakiety SEO: 2 linki miesięcznie w SEO Standard, od 1 900 zł netto, i 4 linki miesięcznie w SEO Premium, 2 500 zł netto.'}
              </AnswerBox>
      </div>

      <>
<section className="um-sek ">
<div className="um-srodek">
<div className="um-boki">
<UmGlowa tag={en ? 'Scope' : 'Zakres'} id={idEl('zakres', 'scope')} h2={en ? 'What link building services include at AI SEO COMPANY' : 'Co obejmuje link building w AI SEO COMPANY'} />
<div>
<div className="um-tekst um-przed-krokami">
<p className="um-p">
              {en
                ? 'Every link building program starts with the same five steps. None of them is buying links in PBN networks or mass directories, and we advise against both.'
                : 'Każdy program link buildingu zaczyna się od tych samych pięciu kroków. Żaden z nich nie polega na kupowaniu linków w sieciach PBN ani w katalogach masowych i odradzamy jedno i drugie.'}
            </p>
</div>
{en ? (
              <UmKroki kroki={[
[<>Audit and competitor analysis.</>, <>We check your current link profile, content gaps and the partner relationships that can be activated at once. It is the same review as in an <Link href="/audyt-seo">SEO audit</Link>.</>],
[<>A linkable asset.</>, <>A report, calculator or benchmark with data that an editor can quote with a source.</>],
[<>Outreach.</>, <>A personal approach to selected editorial boards and partners, not mass mailing.</>],
[<>Publication.</>, <>The link is placed in context and points to the page that should rank for the agreed keywords.</>],
[<>Monthly reporting.</>, <>New referring domains, the average DR of the new links and organic traffic on the pages we support.</>]
]} />
            ) : (
              <UmKroki kroki={[
[<>Audyt i analiza konkurencji.</>, <>Sprawdzamy obecny profil linków, luki w treściach i relacje z partnerami, które można uruchomić od razu. To ten sam przegląd, co w <Link href="/audyt-seo">audycie SEO</Link>.</>],
[<>Zasób wart linkowania.</>, <>Raport, kalkulator albo benchmark z danymi, które redakcja może zacytować ze źródłem.</>],
[<>Outreach.</>, <>Indywidualne podejście do wybranych redakcji i partnerów, a nie masowa wysyłka.</>],
[<>Publikacja.</>, <>Link w kontekście, prowadzący na podstronę, która ma rankować na uzgodnione frazy.</>],
[<>Raport miesięczny.</>, <>Nowe domeny odsyłające, średnie DR nowych linków i ruch organiczny na wspieranych podstronach.</>]
]} />
            )}
<div className="um-tekst um-po">

            <p className="um-p">
              {en ? (
                <>Why links matter at all: Google says it uses links as a signal when determining the relevancy of pages and to find new pages to crawl (see the sources below). How the individual methods work, from research-driven assets to digital PR, is described in our guide to{' '}
                  <Link href="/blog/link-building-b2b-dla-marketerow-strategie-i-checklista">B2B link building strategies with a checklist</Link>; this page covers what we do for you and what it costs.</>
              ) : (
                <>Dlaczego linki w ogóle mają znaczenie: Google podaje, że używa linków jako sygnału przy ocenie trafności stron i do znajdowania nowych stron do przeskanowania (źródła niżej). Jak działają poszczególne metody, od zasobów opartych na badaniach po digital PR, opisujemy w poradniku{' '}
                  <Link href="/blog/link-building-b2b-dla-marketerow-strategie-i-checklista">link building B2B: strategie i checklista</Link>; ta strona dotyczy tego, co robimy dla Ciebie i ile to kosztuje.</>
              )}
            </p>
</div>
</div>
</div>
</div>
</section>
</>

      <>
<section className="um-sek um-sek--papier">
<div className="um-srodek">
<UmGlowa tag={en ? 'Pricing' : 'Cennik'} id={idEl('pakiety', 'packages')} h2={en ? 'How many links you get: packages and prices' : 'Ile linków dostajesz: pakiety i ceny'}>
<p className="um-p">
              {en
                ? 'The number of links is written into the package, and we promise no more than that. We do not guarantee position 1, because Google’s algorithm decides the rankings. We commit to the scope of work, a monthly report and access to the client portal.'
                : 'Liczba linków jest wpisana w pakiet i nie obiecujemy więcej niż tam stoi. Nie gwarantujemy pozycji nr 1, bo o pozycjach decyduje algorytm Google. Zobowiązujemy się do zakresu prac, raportu miesięcznego i dostępu do panelu klienta.'}
            </p>
</UmGlowa>
<div className="um-tabela-mocna">

            <CompareTable
              id={idEl('tabela-pakietow', 'package-table')}
              caption={en ? 'Link building in the SEO Standard and SEO Premium packages' : 'Link building w pakietach SEO Standard i SEO Premium'}
              columns={en
                ? [{ key: 'co', label: 'What you get' }, { key: 'standard', label: 'SEO Standard' }, { key: 'premium', label: 'SEO Premium' }]
                : [{ key: 'co', label: 'Zakres' }, { key: 'standard', label: 'SEO Standard' }, { key: 'premium', label: 'SEO Premium' }]}
              rows={wierszePakiety}
              przypis={en
                ? 'Source: our SEO pricing page, as of 18 November 2026. Prices net of VAT; euro amounts as shown on the English pricing page. Digital PR programs larger than the package are quoted individually.'
                : 'Źródło: nasz cennik pozycjonowania, stan na 18.11.2026. Ceny netto. Programy digital PR większe niż pakiet wyceniamy indywidualnie.'}
            />
</div>
<div className="um-kolumny">
<div>
            <p className="um-p">
              {en ? (
                <>The packages also contain the audit, content, technical optimization and local SEO, so you do not buy links in isolation. <Link href="/cennik-pozycjonowania">How much does SEO cost</Link> with each package is spelled out on our pricing page.{' '}
                  {hrefPorownanie && <>If you are deciding how to pay for SEO, see <Link href={hrefPorownanie}>pay-for-results SEO or a monthly retainer</Link>.</>}</>
              ) : (
                <>Pakiety obejmują też audyt, treści, optymalizację techniczną i SEO lokalne, więc nie kupujesz samych linków. Pełne porównanie zakresu pakietów jest w <Link href="/cennik-pozycjonowania">cenniku pozycjonowania</Link>.{' '}
                  {hrefPorownanie && <>Jeśli wybierasz model rozliczeń, zobacz <Link href={hrefPorownanie}>pozycjonowanie za efekt czy abonament</Link>.</>}</>
              )}
            </p>
            </div>
<div>
<div className="um-przycisk">
              <a href={kontakt} className="btn btn-primary" data-cta="service_cena_link_building" data-plan="standard">
                {en ? zPodpisem('Get Proposal', 'Ask about the package - reply within 24 h, 7\u00a0days a\u00a0week') : zPodpisem('Wyceń projekt', <>Zapytaj o pakiet - odpowiedź w{' '}24{' '}h, 7{'\u00a0'}dni w{'\u00a0'}tygodniu</>)}
              </a>
            </div>
</div>
</div>
</div>
</section>
</>

      <>
<section className="um-sek ">
<div className="um-srodek">
<UmGlowa tag={en ? 'Quality' : 'Jakość'} id={idEl('jakie-linki', 'which-links')} h2={en ? 'White-hat link building: which links we go for and which we avoid' : 'Jakich linków szukamy, a jakich unikamy'}>
<p className="um-p">
              {en ? (
                <>White-hat link building means earning links from relevant sites through content and outreach, not buying, swapping or generating them. When comparing link building companies, check how they source placements: Google’s spam policies define link spam as creating links to or from a site primarily to manipulate rankings, and list buying or selling links, excessive link exchanges and automated link creation as examples. Paid links are allowed for advertising or sponsorship only when marked with <code>rel=&quot;sponsored&quot;</code> or <code>rel=&quot;nofollow&quot;</code>. We refuse private blog networks and paid placements without a <code>rel=&quot;sponsored&quot;</code> tag, and we apply a simple filter to every source before we accept a link.</>
              ) : (
                <>Nie każdy link warto mieć. Zasady Google dotyczące spamu definiują spam linkowy jako tworzenie linków do witryny lub z niej głównie po to, by manipulować pozycjami, a jako przykłady podają kupowanie i sprzedaż linków, nadmierną wymianę linków i automatyczne tworzenie linków. Linki płatne są dozwolone w reklamie i sponsoringu, o ile mają atrybut <code>rel=&quot;sponsored&quot;</code> albo <code>rel=&quot;nofollow&quot;</code>. Każde źródło sprawdzamy prostym filtrem, zanim przyjmiemy link.</>
              )}
            </p>
</UmGlowa>
<div className="um-filtr">
<CompareTable
              id={idEl('tabela-kryteriow', 'criteria-table')}
              caption={en ? 'How we judge a link source' : 'Jak oceniamy źródło linku'}
              columns={en
                ? [{ key: 'kryterium', label: 'Criterion' }, { key: 'szukamy', label: 'We look for' }, { key: 'unikamy', label: 'We avoid' }]
                : [{ key: 'kryterium', label: 'Kryterium' }, { key: 'szukamy', label: 'Szukamy' }, { key: 'unikamy', label: 'Unikamy' }]}
              rows={wierszeKryteria}
              przypis={en
                ? 'Based on the link quality matrix in our B2B link building guide and on Google’s guidance on anchor text and link spam, read 18 November 2026.'
                : 'Na podstawie macierzy jakości linku z naszego poradnika o link buildingu B2B oraz wskazówek Google o tekście linku i spamie linkowym, odczyt 18.11.2026.'}
            />
</div>
<div className="um-tekst um-po">
            <p className="um-p">
              {en ? (
                <>Google describes good anchor text as descriptive, reasonably concise and relevant to the page it is on and the page it links to, so we do not push exact-match anchors. {hrefAutorytet && <>To see where your domain stands on links before you start, use our free <Link href={hrefAutorytet}>domain authority checker</Link>.</>}</>
              ) : (
                <>Google opisuje dobry tekst linku jako opisowy, w miarę zwięzły i związany ze stroną, na której stoi, i ze stroną docelową, dlatego nie wymuszamy kotwic w dokładnym brzmieniu frazy. {hrefAutorytet && <>Żeby sprawdzić, gdzie Twoja domena stoi pod względem linków, zanim zaczniemy, użyj naszego bezpłatnego <Link href={hrefAutorytet}>sprawdzania autorytetu domeny</Link>.</>}</>
              )}
            </p>
</div>
</div>
</section>
</>

      <>
<section className="um-sek um-sek--noc">
<div className="um-srodek">
<UmGlowa tag={en ? 'Reporting' : 'Raportowanie'} id={idEl('pomiar', 'measurement')} h2={en ? 'How we measure link building' : 'Jak mierzymy link building'} />
<div className="um-tekst um-pomiar-lb">
            {en ? (
              <>
                <p className="um-p">We report three things, because the number of links alone says little:</p>
                <R12Raport podpis="example: Madame Thai, clicks from Google" pozycje={['new referring domains from topically related sites;', 'the average DR of the new links, as a check on source quality;', 'organic traffic on the pages we build links to.']} />
                <p className="um-p">You get them in the monthly report, and the <Link href="/panel-klienta">client portal</Link> shows Google data and a work log around the clock. Links take time to show an effect; how long, and what Google itself says about it, is covered in{' '}
                  {hrefDlugo ? <Link href={hrefDlugo}>how long SEO takes</Link> : 'our article on how long SEO takes'}.</p>
              </>
            ) : (
              <>
                <p className="um-p">Raportujemy trzy rzeczy, bo sama liczba linków mówi niewiele:</p>
                <R12Raport podpis="przykład: Madame Thai, kliknięcia z Google" pozycje={['nowe domeny odsyłające z serwisów zbliżonych tematycznie;', 'średnie DR nowych linków, jako kontrolę jakości źródeł;', 'ruch organiczny na podstronach, do których budujemy linki.']} />
                <p className="um-p">Dostajesz je w raporcie miesięcznym, a <Link href="/panel-klienta">panel klienta</Link> pokazuje dane z Google i dziennik prac przez całą dobę. Linki potrzebują czasu, żeby dać efekt; ogólne ramy czasowe pracy nad SEO opisujemy w <Link href="/pozycjonowanie-stron-internetowych">pozycjonowaniu stron</Link>.</p>
              </>
            )}
</div>
</div>
</section>
</>

      <>
<section className="um-sek um-sek--brzoskwinia">
<div className="um-srodek">
<UmGlowa tag={en ? 'In practice' : 'Z praktyki'} id={idEl('digital-pr', 'digital-pr')} h2={en ? 'Example: digital PR built on our own data' : 'Przykład: digital PR na danych własnych'} />
<div className="um-kolumny um-kolumny--duze">
<div>
<p className="um-p">
              {en
                ? 'In October 2026 we checked the offer pages, price lists, terms and directory profiles of 17 SEO agencies operating in Poland. As of 25 October 2026, 12 of the 17 publish a “from” price or a range, 11 bill without a performance-based component, and 6 state a notice period. These are the kind of numbers an editor can quote with a source, which is why they work as a linkable asset.'
                : 'W październiku 2026 sprawdziliśmy strony ofertowe, cenniki, regulaminy i profile w katalogach 17 agencji SEO działających w Polsce. Według stanu na 25 października 2026 cenę „od” albo widełki publikuje 12 z 17 agencji, 11 rozlicza się bez komponentu za efekt, a okres wypowiedzenia podaje 6. To liczby, które redakcja może zacytować ze źródłem, dlatego sprawdzają się jako zasób wart linkowania.'}
            </p>
</div>
<div>

            <p className="um-p">
              {en
                ? 'We do not name the agencies and do not rate their services. What we do not know yet: how many links this study will earn. It is fresh, so we publish no link count and will measure the effect as we measure everything else, in new referring domains and brand mentions.'
                : 'Nie podajemy nazw agencji i nie oceniamy ich usług. Czego jeszcze nie wiemy: ile linków zdobędzie to zestawienie. Jest świeże, więc nie podajemy liczby linków, a efekt zmierzymy tak jak wszystko inne: liczbą nowych domen odsyłających i wzmianek o marce.'}
            </p>
</div>
</div>
</div>
</section>
<div className="um-srodek um-zrodla">
<Zrodla zrodla={ZRODLA} en={en} />
</div>
</>

      <AppleFaq
        faqData={faqData}
        title={en ? 'Questions about link building services' : 'Pytania o link building'}
        sectionId={idEl('pytania', 'faq')}
      />

      <R12Koniec href={kontakt} cta="service_bottom_link_building" przycisk={en ? zPodpisem('Get Proposal', 'Ask about link building') : zPodpisem('Wyceń projekt', 'Zapytaj o link building')}>
        {en
          ? 'Want to know which links your site is missing? Send us the address and we will reply within 24 hours, 7 days a week.'
          : 'Chcesz wiedzieć, jakich linków brakuje Twojej stronie? Wyślij adres, a odpowiemy w ciągu 24 godzin, 7 dni w tygodniu.'}
      </R12Koniec>

      <Contact />
    </main>
  );
}
