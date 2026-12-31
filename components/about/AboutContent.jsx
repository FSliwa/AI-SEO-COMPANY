'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { hrefJesliOpublikowana } from '@/lib/publikacja';
import './om.css';

// Audyt 3 (BR-04): link kontekstowy do porównania agencji z freelancerem (po publikacji strony).
const HREF_FREELANCER = hrefJesliOpublikowana('/porownania/agencja-seo-czy-freelancer');

// C8 (18.11.2026): „Jak powstają nasze treści”. Każde zdanie ma pokrycie w repozytorium:
// autor i podpis (components/Byline.jsx, AboutAuthor.jsx), źródła z datą odczytu (components/Zrodla.jsx),
// okno pomiaru przy danych z GSC (AboutAuthor.jsx), data aktualizacji z lib/lastmod.json (Byline.jsx),
// przegląd faktów 18.11.2026 (commit 78d8a17), polityka AI (playbook-seo.md 5.1 i 8),
// bramka publikacji nowych stron (lib/publikacja.js). Bez nowych typów JSON-LD i bez nowych faktów o osobach.
export default function AboutContent() {
  const isEn = useLocale() === 'en';

  return (
    <section className="om-sekcja om-standardy">
      <div className="om-szer om-standardy-siatka">
        <div className="om-standardy-glowa">
          <div className="section-tag">{isEn ? 'Our standards' : 'Nasze standardy'}</div>
          <h2 id={isEn ? 'how-our-content-is-made' : 'jak-powstaja-tresci'}>
            {isEn ? 'How our content is made' : 'Jak powstają nasze treści'}
          </h2>
        </div>
        <div className="om-standardy-lista">
            {isEn ? (
              <>
                <p>
                  <strong>Who is responsible.</strong> The guides on our blog are written under the name of Filip Śliwa, CEO and SEO specialist at AI SEO COMPANY, who signs each of them and answers for its content.
                </p>
                <p>
                  <strong>How we check facts.</strong> We base factual claims on primary sources, such as Google Search Central documentation. Where an article has a list of sources, each one shows the date we read it. Our own data, for example Google Search Console results, comes with the measurement window. On 18 November 2026 we went through the site again and corrected some of the claims.
                </p>
                <p>
                  <strong>The role of AI.</strong> We use AI tools for the site code and for drafts. We review content before it is published, and new pages go public only after our publication checks.
                </p>
                <p>
                  <strong>Corrections.</strong> The update date under an article changes only when its content really changes. If you spot an error, write to <a href="mailto:kontakt@ai-seo-company.pl">kontakt@ai-seo-company.pl</a>.
                </p>
                {HREF_FREELANCER && (
                  <p>
                    <strong>Agency or freelancer?</strong> If you are deciding who should run your SEO, the <Link href={HREF_FREELANCER}>SEO agency vs freelancer</Link> comparison sets monthly cost, hours of work, cover during absence, Google accounts and the contract side by side.
                  </p>
                )}
              </>
            ) : (
              <>
                <p>
                  <strong>Kto odpowiada.</strong> Poradniki na naszym blogu powstają pod nazwiskiem Filipa Śliwy, prezesa i specjalisty SEO w AI SEO COMPANY. Podpisuje każdy z nich i odpowiada za jego treść.
                </p>
                <p>
                  <strong>Jak sprawdzamy fakty.</strong> Twierdzenia faktograficzne opieramy na źródłach pierwotnych, na przykład dokumentacji Google Search Central. Tam, gdzie artykuł ma listę źródeł, przy każdym widać datę odczytu. Dane własne, na przykład wyniki z Google Search Console, podajemy z oknem pomiaru. 18 listopada 2026 przeszliśmy przez serwis jeszcze raz i poprawiliśmy część twierdzeń.
                </p>
                <p>
                  <strong>Rola AI.</strong> Korzystamy z narzędzi AI przy kodzie strony i szkicach. Treści przeglądamy przed publikacją, a nowe strony trafiają do publicznej wersji dopiero po naszej kontroli publikacji.
                </p>
                <p>
                  <strong>Poprawki.</strong> Data aktualizacji pod artykułem zmienia się tylko wtedy, gdy treść faktycznie się zmieniła. Jeśli zauważysz błąd, napisz na <a href="mailto:kontakt@ai-seo-company.pl">kontakt@ai-seo-company.pl</a>.
                </p>
                {HREF_FREELANCER && (
                  <p>
                    <strong>Agencja czy freelancer?</strong> Jeśli zastanawiasz się, komu zlecić SEO, w porównaniu <Link href={HREF_FREELANCER}>freelancer SEO czy agencja</Link> zestawiamy koszt miesięczny, godziny pracy, zastępstwo, konta Google i umowę.
                  </p>
                )}
              </>
            )}
        </div>
      </div>
    </section>
  );
}
