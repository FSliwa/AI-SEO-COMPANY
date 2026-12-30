import Image from 'next/image';
import { Seite, Hero, Abschnitt, Absatz, Tabelle } from './UslugiBausteine';
import PortretPole from '@/components/about/PortretPole';
import Zasady from '@/components/about/Zasady';
import ZespolFilary from '@/components/about/ZespolFilary';
import Proces from '@/components/service/Proces';
import '@/components/about/om.css';
import { ENTITAET, GRUNDSAETZE, METHODE, TEAM, WERTE } from '@/lib/de/ueberUns';
import { FIRMA, KONTAKT } from '@/lib/de/uslugiGemeinsam';
import { wpisDe, maWersjeDe } from '@/lib/stronyDe';
import { Link } from '@/i18n/routing';
import { PROFILE_FIRMY } from '@/lib/firma';

const BILDER = ['/images/unsplash-1561070791-2526d30994b5.jpg', '/images/unsplash-1460925895917-afdab827c52f.jpg', '/images/unsplash-1552581234-26160f608093.jpg'];
const AUTOR_ID = 'https://www.ai-seo-company.pl/o-nas#filip-sliwa';

export default function UeberUnsDe() {
  const w = wpisDe('/o-nas');
  const autorSameAs = [PROFILE_FIRMY.linkedinAutor, PROFILE_FIRMY.githubAutor].filter(Boolean);
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': AUTOR_ID,
    name: 'Filip Śliwa',
    givenName: 'Filip',
    familyName: 'Śliwa',
    jobTitle: 'SEO-Spezialist',
    url: 'https://www.ai-seo-company.pl/de/ueber-uns',
    email: KONTAKT.mail,
    image: 'https://www.ai-seo-company.pl/images/filip/filip-sliwa.webp',
    worksFor: { '@id': 'https://www.ai-seo-company.pl/#organization' },
    knowsAbout: ['Suchmaschinenoptimierung', 'Technisches SEO', 'Lokales SEO', 'Webanalyse', 'Generative Engine Optimization (GEO)'],
    ...(autorSameAs.length ? { sameAs: autorSameAs } : {}),
  };
  return (
    <Seite krumen="Über uns">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <div className="om-de-hero">
        <Hero kicker="Über uns" h1={w.h1} lead={ENTITAET} cta="Kontakt aufnehmen" bok={<PortretPole imie="Filip Śliwa" rola="SEO-Spezialist" />} />
      </div>

      <section className="om-sekcja">
        <div className="om-szer" lang="de">
          <div className="section-header om-glowa">
            <div className="section-tag">Mission</div>
            <h2>Wir arbeiten datenbasiert und legen offen, was wir tun</h2>
            <p>Fünf Grundsätze, nach denen wir arbeiten.</p>
          </div>
          <Zasady pozycje={GRUNDSAETZE.map((g, i) => ({ haslo: ['100%', 'UX', 'ROI', '1:1', '∞'][i], etykieta: g.kicker, tytul: g.titel, tresc: g.text }))} />
        </div>
      </section>

      <section className="om-sekcja om-noc w-ciemne">
        <div className="om-szer" lang="de">
          <div className="section-header om-glowa">
            <div className="section-tag">Methode</div>
            <h2>Unsere Methode in drei Schritten</h2>
            <p>So führen wir Marken in den Suchergebnissen nach vorn.</p>
          </div>
          <Proces etykieta="Schritt" kroki={METHODE.map((m, i) => ({
            tytul: m.titel,
            tresc: (
              <>
                <p>{m.text}</p>
                <div className="om-kadr"><Image src={BILDER[i]} alt="" fill sizes="(min-width: 900px) 33vw, 100vw" /></div>
              </>
            ),
          }))} />
        </div>
      </section>

      <section className="om-sekcja">
        <div className="om-szer" lang="de">
          <div className="section-header om-glowa">
            <div className="section-tag">TEAM</div>
            <h2>Die Menschen hinter Ihrem SEO</h2>
            <p>Die drei Säulen unseres Teams in Technik, Gestaltung und Optimierung.</p>
          </div>
          <ZespolFilary osoby={TEAM.map((t, i) => ({ nazwa: t.titel, dodatek: t.kicker, rola: t.rolle, cel: t.plakette, tresc: t.text, figura: ['predkosc', 'podium', 'okno'][i] }))} />
        </div>
      </section>

      <section id="autor" className="om-sekcja om-autor">
        <div className="om-szer">
          <div className="om-autor-glowa">
            <Image unoptimized className="om-autor-portret" src="/images/filip/filip-sliwa.webp" alt="Filip Śliwa" width={800} height={800} />
            <div>
              <div className="section-tag">Ansprechpartner</div>
              <h2 lang="de" className="w-kropka">Filip Śliwa: Wer Ihr SEO betreut</h2>
              <p lang="de" className="om-autor-rola">SEO-Spezialist, AI SEO COMPANY</p>
            </div>
          </div>
          <div className="om-autor-tekst">
        <p lang="de">Filip Śliwa ist SEO-Spezialist bei AI SEO COMPANY und Autor der Ratgeber auf unserem Blog (polnisch und englisch). Er arbeitet an technischem SEO, lokaler Sichtbarkeit und Analytik für B2B-Unternehmen: Audits, Indexierung, Core Web Vitals, Google Unternehmensprofil und die Einrichtung der Anfragemessung.</p>
        <p lang="de">Wir arbeiten ohne Vertriebsmitarbeiter: Auf Nachrichten antworten wir innerhalb von 24 Stunden an Werktagen, und die Antwort kommt von der Person, die das SEO Ihrer Website betreut. Was wir getan haben, sehen Sie im Kundenportal: ein Arbeitsprotokoll mit Datum, verständliche Beschreibungen der Änderungen an der Website und die Liste der gewonnenen Links.</p>
        <p lang="de">Jede Methode erproben wir zuerst auf ai-seo-company.pl: eine Seitenarchitektur nach Keyword-Gruppen, polnische, englische und deutsche Version, verknüpft über hreflang, und strukturierte Daten. Ergebnisse zeigen wir als Daten, nicht als Behauptungen: Die Referenzen auf unserer Startseite enthalten Screenshots aus der Google Search Console mit dem Messzeitraum jedes Projekts. Verkaufsdaten unserer Kunden veröffentlichen wir nicht, nur die Sichtbarkeit, die Sie selbst nachprüfen können.</p>
        <p lang="de">
          Kontakt: <a href={`mailto:${KONTAKT.mail}`}>{KONTAKT.mail}</a>, Telefon <a href={KONTAKT.telHref} data-cta="de_ueber_uns_tel">{KONTAKT.tel}</a>
          {PROFILE_FIRMY.linkedinAutor ? <>{', '}<a href={PROFILE_FIRMY.linkedinAutor} target="_blank" rel="noopener noreferrer" data-cta="de_ueber_uns_linkedin">LinkedIn</a></> : null}
          {PROFILE_FIRMY.githubAutor ? <>{', '}<a href={PROFILE_FIRMY.githubAutor} target="_blank" rel="noopener noreferrer" data-cta="de_ueber_uns_github">GitHub</a></> : null}
        </p>
          </div>
        </div>
      </section>

      <section className="om-sekcja om-pomarancz">
        <div className="om-szer" lang="de">
          <div className="section-header om-glowa">
            <div className="section-tag">Werte</div>
            <h2 className="w-kropka">Unsere Werte</h2>
            <p>Die Grundsätze, nach denen wir Erfolg aufbauen.</p>
          </div>
          <div className="om-wartosci">
            {WERTE.map((v) => (
              <div key={v.titel} className="om-wartosc" data-w-oknie="">
                <h3>{v.titel}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Abschnitt tag="Firma" titel="Unternehmensdaten" id="unternehmensdaten">
        <Absatz>AI SEO COMPANY ist eine Marke der folgenden Gesellschaft polnischen Rechts (die vollständige Anbieterkennzeichnung steht im {maWersjeDe('/impressum') ? <Link href="/impressum" style={{ textDecoration: 'underline' }}>Impressum</Link> : 'Impressum'}):</Absatz>
        <Tabelle
          beschriftung="Angaben zum Unternehmen"
          spalten={['Angabe', 'Wert']}
          zeilen={[
            ['Marke', FIRMA.marke],
            ['Unternehmen', FIRMA.rechtsname],
            ['Sitz der Gesellschaft', `${FIRMA.strasse}, ${FIRMA.ort}`],
            ['Büroanschrift', FIRMA.buero],
            ['Registergericht', FIRMA.gericht],
            ['KRS', FIRMA.krs],
            ['NIP', FIRMA.nip],
            ['REGON', FIRMA.regon],
            ['Telefon', <a key="t" href={KONTAKT.telHref} style={{ textDecoration: 'underline' }}>{KONTAKT.tel}</a>],
            ['E-Mail', <a key="m" href={`mailto:${KONTAKT.mail}`} style={{ textDecoration: 'underline' }}>{KONTAKT.mail}</a>],
            ['Erreichbarkeit', 'Montag bis Samstag, 7 bis 23 Uhr (MEZ); Antwort auf Anfragen innerhalb von 24 Stunden an Werktagen, meist schneller'],
          ]}
        />
      </Abschnitt>
    </Seite>
  );
}
