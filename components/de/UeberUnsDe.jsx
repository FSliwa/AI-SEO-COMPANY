import Image from 'next/image';
import { Seite, Hero, Abschnitt, Absatz, Tabelle } from './UslugiBausteine';
import PortretPole from '@/components/about/PortretPole';
import Zasady from '@/components/about/Zasady';
import ZespolOsoby from '@/components/about/ZespolOsoby';
import { zespol } from '@/lib/zespol';
import R12Droga from '@/components/about/R12Droga';
import R12Wartosci from '@/components/about/R12Wartosci';
import '@/components/about/om.css';
import { ENTITAET, GRUNDSAETZE, METHODE, WERTE } from '@/lib/de/ueberUns';
import { FIRMA, KONTAKT } from '@/lib/de/uslugiGemeinsam';
import { wpisDe, maWersjeDe } from '@/lib/stronyDe';
import { Link } from '@/i18n/routing';
import { PROFILE_FIRMY } from '@/lib/firma';
import '@/app/r13/uslugi.css';

const FIGUREN = ['okno', 'klaster', 'zapytania'];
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
    jobTitle: 'CEO und SEO-Spezialist',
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
        <Hero kicker="Über uns" h1={w.h1} lead={ENTITAET} cta="Kontakt aufnehmen" bok={<PortretPole imie="Filip Śliwa" rola="CEO, AI SEO COMPANY" />} />
      </div>

      {zespol('de').osoby.length > 0 && (
      <section className="om-sekcja">
        <div className="om-szer" lang="de">
          <div className="section-header om-glowa">
            <div className="section-tag">Unser Team</div>
            <h2>Die Menschen hinter Ihrem SEO</h2>
            <p>Filip leitet das Projekt und beantwortet Ihre Nachrichten. Diese Menschen arbeiten mit ihm an Ihrer Website. Bei jedem Namen steht, was die Person in Ihrem Projekt macht.</p>
          </div>
          <ZespolOsoby lang="de" />
        </div>
      </section>
      )}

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
            <div className="section-tag">Ablauf</div>
            <h2>Unsere Methode in drei Schritten</h2>
            <p>So führen wir Marken in den Suchergebnissen nach vorn.</p>
          </div>
          <R12Droga etykieta="Schritt" kroki={METHODE.map((m, i) => ({ figura: FIGUREN[i], tytul: m.titel, tresc: m.text }))} />
        </div>
      </section>

      <section id="autor" className="om-sekcja om-autor">
        <div className="om-szer">
          <div className="om-autor-glowa">
            <Image unoptimized className="om-autor-portret" src="/images/filip/filip-sliwa.webp" alt="Filip Śliwa" width={800} height={800} />
            <div>
              <div className="section-tag">Ansprechpartner</div>
              <h2 lang="de" className="w-kropka">Filip Śliwa: Wer Ihr SEO betreut</h2>
              <p lang="de" className="om-autor-rola">CEO und SEO-Spezialist, AI SEO COMPANY</p>
            </div>
          </div>
          <div className="om-autor-tekst">
        <p lang="de"><span className="rs-zdanie">Filip Śliwa ist CEO und SEO-Spezialist bei AI SEO COMPANY sowie Autor der Ratgeber auf unserem Blog (polnisch und englisch).</span> Er arbeitet an technischem SEO, lokaler Sichtbarkeit und Analytik für B2B-Unternehmen: Audits, Indexierung, Core Web Vitals, Google Unternehmensprofil und die Einrichtung der Anfragemessung.</p>
        <p lang="de"><span className="rs-zdanie">Wir arbeiten ohne Vertriebsmitarbeiter: Auf Nachrichten antworten wir innerhalb von 24 Stunden an 7 Tagen die Woche, und die Antwort kommt von der Person, die das SEO Ihrer Website betreut.</span> Was wir getan haben, sehen Sie im Kundenportal: ein Arbeitsprotokoll mit Datum, verständliche Beschreibungen der Änderungen an der Website und die Liste der gewonnenen Links.</p>
        <p lang="de"><span className="rs-zdanie">Jede Methode erproben wir zuerst auf ai-seo-company.pl: eine Seitenarchitektur nach Keyword-Gruppen, polnische, englische und deutsche Version, verknüpft über hreflang, und strukturierte Daten.</span> Ergebnisse zeigen wir als Daten, nicht als Behauptungen: Die Referenzen auf unserer Startseite enthalten Screenshots aus der Google Search Console mit dem Messzeitraum jedes Projekts. Verkaufsdaten unserer Kunden veröffentlichen wir nicht, nur die Sichtbarkeit, die Sie selbst nachprüfen können.</p>
            <p lang="de" className="rs-kontakt">
              <span className="rs-etykieta">Kontakt: </span>
              <a href={`mailto:${KONTAKT.mail}`}>{KONTAKT.mail}</a>
              <span className="rs-sr">, Telefon </span>
              <a href={KONTAKT.telHref} data-cta="de_ueber_uns_tel" className="rs-tel">{KONTAKT.tel}</a>
              {PROFILE_FIRMY.linkedinAutor ? <><span className="rs-sr">, </span><a href={PROFILE_FIRMY.linkedinAutor} target="_blank" rel="noopener noreferrer" data-cta="de_ueber_uns_linkedin">LinkedIn</a></> : null}
              {PROFILE_FIRMY.githubAutor ? <><span className="rs-sr">, </span><a href={PROFILE_FIRMY.githubAutor} target="_blank" rel="noopener noreferrer" data-cta="de_ueber_uns_github">GitHub</a></> : null}
            </p>
          </div>
        </div>
      </section>

      <section className="om-sekcja om-wartosci-pole">
        <div className="om-szer r12-wartosci-uklad" lang="de">
          <div className="section-header om-glowa">
            <div className="section-tag">Haltung</div>
            <h2 className="w-kropka">Unsere Werte</h2>
            <p>Die Grundsätze, nach denen wir Erfolg aufbauen.</p>
          </div>
          <R12Wartosci pozycje={WERTE.map((v) => ({ tytul: v.titel, tresc: v.text }))} />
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
            ['Erreichbarkeit', 'Montag bis Samstag, 7 bis 23 Uhr (MEZ); Antwort auf Anfragen innerhalb von 24 Stunden an 7 Tagen die Woche, meist schneller'],
          ]}
        />
      </Abschnitt>
    </Seite>
  );
}
