'use client';

import Image from 'next/image';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { PROFILE_FIRMY } from '@/lib/firma';
import useWejscie from '../nowa/r13-useWejscie';
import './om.css';
import '@/app/r13/uslugi.css';

// Strona /o-nas byla linkowana w stopce jako sygnal E-E-A-T, ale nie padalo na
// niej ani jedno nazwisko i nie bylo schematu Person. Jednoczesnie kazdy artykul
// deklarowal autora "Filip Śliwa" jako byt bez @id, url i sameAs. Autor wisial
// w prozni: Google nie mial jak polaczyc artykulu z osoba, a osoby z firma.
// Ten komponent zamyka lancuch - widoczny podpis + wezel Person z trwalym @id,
// na ktory wskazuje ArticleSchema.
export const AUTHOR_ID = 'https://www.ai-seo-company.pl/o-nas#filip-sliwa';

export default function AboutAuthor() {
  const lang = useLocale();
  const isEn = lang === 'en';
  const sekcja = useWejscie(0.15);

  const authorSameAs = [PROFILE_FIRMY.linkedinAutor, PROFILE_FIRMY.githubAutor].filter(Boolean);

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': AUTHOR_ID,
    name: 'Filip Śliwa',
    givenName: 'Filip',
    familyName: 'Śliwa',
    jobTitle: isEn ? 'CEO and SEO specialist' : 'Prezes i specjalista SEO',
    url: isEn
      ? 'https://www.ai-seo-company.pl/en/about-us'
      : 'https://www.ai-seo-company.pl/o-nas',
    email: 'kontakt@ai-seo-company.pl',
    image: 'https://www.ai-seo-company.pl/images/filip/filip-sliwa.webp',
    worksFor: { '@id': 'https://www.ai-seo-company.pl/#organization' },
    // 5.11.2026 (PLAN-v2 6.24, EEAT1; SA-07, AV-19): + GEO z rozwinięciem skrótu (to samo brzmienie
    // co knowsAbout #organization w layout.js). sameAs czytany z PROFILE_FIRMY (lib/firma.js).
    knowsAbout: isEn
      ? ['Search engine optimization', 'Technical SEO', 'Local SEO', 'Web analytics', 'AI search optimization (GEO, Generative Engine Optimization)']
      : ['Pozycjonowanie stron', 'Techniczne SEO', 'SEO lokalne', 'Analityka internetowa', 'Pozycjonowanie w AI (GEO, Generative Engine Optimization)'],
    ...(authorSameAs.length ? { sameAs: authorSameAs } : {}),
  };


  return (
    <section className="om-sekcja om-autor" ref={sekcja}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <div className="om-szer">
        <div className="om-autor-glowa">
          <Image unoptimized data-bez-wejscia="" className="om-autor-portret" src="/images/filip/filip-sliwa.webp" alt="Filip Śliwa" width={800} height={800} />
          <div>
            {/* Etykieta jak w pozostałych sekcjach: mono z pomarańczową gwiazdką (.section-tag). */}
            <div className="section-tag">{isEn ? 'Your contact' : 'Twój kontakt'}</div>
            {/* 5.11.2026 (PLAN-v2 6.24, EEAT1; MSA-13 po weryfikacji): H2 „Filip Śliwa: kto prowadzi
                Twoje SEO”, PL 150-200 słów. Wyłącznie sprawdzalne fakty: rola i zakres pracy (dotychczasowy
                opis z tego pliku), odpowiedź w 24 h bez handlowców (teksty-dla-filipa 1.3, wpis z wynikami),
                panel klienta (/panel-klienta), testy metod na własnej domenie i zestawienie 5 domen z GSC
                (/blog/wyniki-wdrozen-seo-2026), telefon z podpisu Filipa. Bez lat doświadczenia i bez
                certyfikatów - nie ma ich w źródłach (por. TODO w BlogCTA.jsx). Wpis z wynikami jest tylko
                po polsku, więc wersja EN odsyła do realizacji ze zrzutami GSC na stronie głównej. */}
            <h2 className="w-kropka">
              {isEn ? 'Filip Śliwa: who runs your SEO' : 'Filip Śliwa: kto prowadzi Twoje SEO'}
            </h2>
            <p className="om-autor-rola">
              {isEn ? 'CEO and SEO specialist, AI SEO COMPANY' : 'Prezes i specjalista SEO, AI SEO COMPANY'}
            </p>
          </div>
        </div>
        <div className="om-autor-tekst">
            {isEn ? (
              <>
                <p>
                  <span className="rs-zdanie">Filip Śliwa is the CEO and an SEO specialist at AI SEO COMPANY and the author of the guides on our blog.</span> He works on technical SEO, local visibility and analytics for B2B companies: audits, indexing, Core Web Vitals, Google Business Profile and enquiry tracking.
                </p>
                <p>
                  <span className="rs-zdanie">We work without salespeople: we reply to messages within 24 hours, 7 days a week, and the reply comes from the person who does the SEO on your site.</span> What we did is visible in the <Link href="/panel-klienta" className="rs-link">client portal</Link>: a dated work log, plain-language site changes and the list of links we earned.
                </p>
                <p>
                  <span className="rs-zdanie">We test every method on ai-seo-company.pl first: page architecture built around keyword groups, Polish and English versions linked with hreflang, and structured data.</span> We show results as data, not claims: the <Link href="/#portfolio" className="rs-link">portfolio on our home page</Link> has Google Search Console screenshots with the measurement window for each project.
                </p>
              </>
            ) : (
              <>
                <p>
                  <span className="rs-zdanie">Filip Śliwa jest prezesem i specjalistą SEO w AI SEO COMPANY oraz autorem poradników publikowanych na naszym blogu.</span> Zajmuje się technicznym SEO, widocznością lokalną i analityką dla firm B2B: audytami, indeksacją, Core Web Vitals, Profilem Firmy w Google i konfiguracją pomiaru zapytań.
                </p>
                <p>
                  <span className="rs-zdanie">Pracujemy bez handlowców: na wiadomości odpowiadamy w ciągu 24 godzin, 7 dni w tygodniu, a odpisuje osoba, która robi SEO na Twojej stronie.</span> To, co zrobiliśmy, widzisz w <Link href="/panel-klienta" className="rs-link">panelu klienta</Link>: dziennik prac z datami, opisy zmian na stronie i listę zdobytych linków.
                </p>
                <p>
                  <span className="rs-zdanie">Każdą metodę najpierw sprawdzamy na ai-seo-company.pl: architekturę stron pod grupy fraz, wersję polską i angielską połączone tagami hreflang oraz dane strukturalne.</span> Wyniki pokazujemy na danych, nie na deklaracjach. Zestawienie sześciu domen z 2026 roku, czterech klientów i dwóch naszych projektów, z kliknięciami i wyświetleniami z Google Search Console oraz oknem pomiaru przy każdej liczbie, znajdziesz we wpisie o <Link href="/blog/wyniki-wdrozen-seo-2026" className="rs-link">wynikach wdrożeń SEO w 2026 roku</Link>. Nie publikujemy danych sprzedażowych klientów, tylko widoczność, którą sprawdzisz sam.
                </p>
              </>
            )}
            <p className="rs-kontakt">
              <span className="rs-etykieta">{isEn ? 'Contact: ' : 'Kontakt: '}</span>
              <a href="mailto:kontakt@ai-seo-company.pl">
                kontakt@ai-seo-company.pl
              </a>
              <span className="rs-sr">{isEn ? ', phone ' : ', tel. '}</span>
              <a href="tel:+48518815055" data-cta="o_nas_autor_tel" className="rs-tel">
                {isEn ? '+48 518 815 055' : '518 815 055'}
              </a>
              {PROFILE_FIRMY.linkedinAutor ? (
                <>
                  <span className="rs-sr">, </span>
                  <a href={PROFILE_FIRMY.linkedinAutor} target="_blank" rel="noopener noreferrer" data-cta="o_nas_autor_linkedin">
                    LinkedIn
                  </a>
                </>
              ) : null}
              {PROFILE_FIRMY.githubAutor ? (
                <>
                  <span className="rs-sr">, </span>
                  <a href={PROFILE_FIRMY.githubAutor} target="_blank" rel="noopener noreferrer" data-cta="o_nas_autor_github">
                    GitHub
                  </a>
                </>
              ) : null}
            </p>
        </div>
      </div>
    </section>
  );
}
