// Deutsche Ratgeber- und Übergabeseite /de/seo-agentur-wechseln (Schlüssel PL: /zmiana-agencji-seo, 22.11.2026).
// Serverkomponente auf Basis von UslugiBausteine.jsx; ohne E-Mail-Formular, da /api/checklista nur PL/EN unterstützt.
import { Seite, Tabelle, CtaZeile, Faq } from './UslugiBausteine';
import { UmStrona, UmGlowa, UmKroki } from '@/components/uslugi-male/Klocki';
import { DeHero, DeSek, DeBoki } from '@/components/uslugi-male/De';
import { ScenaKlucz } from '@/components/uslugi-male/Sceny';
import AnswerBox from '@/components/AnswerBox';
import { BylineDe } from '@/components/de/GeoBausteineDe';
import { ZrodlaDe } from '@/components/de/narzedzia/UkladDe';
import { Link } from '@/i18n/routing';
import { wpisDe, maWersjeDe } from '@/lib/stronyDe';
import { PREISE } from '@/lib/de/uslugiGemeinsam';
import { panelDemoUrl } from '@/lib/panel';
import { eur } from '@/lib/formatDe';
import {
  STAND_WECHSEL_DE,
  WECHSEL_KURZANTWORT,
  VERTRAG_PRUEFPUNKTE_DE,
  WECHSEL_SCHRITTE_DE,
  CHECKLISTE_32_DE,
  CHECKLISTE_32_ANZAHL,
  WECHSEL_FAQ_DE,
  WECHSEL_QUELLEN_DE,
} from '@/lib/de/seoAgenturWechseln';

const KLUCZ = '/zmiana-agencji-seo';
const e = (n) => eur(n, 'de');

export default function SeoAgenturWechselnDe() {
  const w = wpisDe(KLUCZ);

  return (
    <Seite krumen="SEO Agentur wechseln">
        <UmStrona className="um-zmiana">
      <DeHero
          tlo="noc"
          scena={<ScenaKlucz />}
        kicker={`Leitfaden & ${CHECKLISTE_32_ANZAHL}-Punkte-Übergabeliste`}
        h1={w?.h1 ?? 'SEO Agentur wechseln: 6 Schritte und 32 Prüfpunkte ohne Rankingverlust'}
        lead="Drei Fehler kosten Unternehmen beim Agenturwechsel am häufigsten Sichtbarkeit und Geld: Google-Konten unter fremden Agentur-Logins, gemietete Backlinks, die am Kündigungstag verschwinden, und verpasste Kündigungsfristen. Mit diesem Ablaufplan sichern Sie vorab alle Konten, Daten und Rechte."
        cta="Kostenlosen 30-Minuten-Check anfragen"
      />

      <DeBoki id="kurzantwort" klasa="um-sek--ciasno um-odp-de" titel="Kurzantwort: Sicher die SEO Agentur wechseln ohne Sichtbarkeitsverlust">
        <BylineDe stand={STAND_WECHSEL_DE} />
        <AnswerBox etykieta="Kurzantwort">
          <p lang="de" style={{ margin: 0 }}>{WECHSEL_KURZANTWORT}</p>
        </AnswerBox>
        <p className="um-p">
          AI SEO COMPANY übernimmt auf Anfrage laufende SEO-Projekte von B2B-Unternehmen aus Deutschland, Österreich und der Schweiz. Direkt auf dieser Seite finden Sie den{' '}
          <a href="#sechs-schritte">6-Schritte-Ablaufplan</a>, die komplette{' '}
          <a href="#checkliste-32">{CHECKLISTE_32_ANZAHL}-Punkte-Übergabeliste</a>{' '}
          {maWersjeDe('/narzedzia/umowa-na-pozycjonowanie') && (
            <>
              sowie den Link zu unserer druckfertigen{' '}
              <Link href="/narzedzia/umowa-na-pozycjonowanie">SEO Vertrag Checkliste (kostenloses PDF)</Link>
            </>
          )}
          .
        </p>
</DeBoki>

      <DeSek id="vertrag-pruefen" klasa="um-sek--papier">
<UmGlowa tag="Vertragslage" h2="Vor der Kündigung: 6 Punkte im Vertrag und AVV prüfen">
        <p className="um-p">
          Nehmen Sie Ihren bestehenden Agenturvertrag, die Allgemeinen Geschäftsbedingungen und den Auftragsverarbeitungsvertrag zur Hand, bevor Sie ein Kündigungsschreiben absenden. Diese sechs Klauseln bestimmen Ihre Kosten, Ihre Stichtage und was technisch bei Ihnen verbleibt:
        </p>
</UmGlowa>

        <Tabelle
          beschriftung="Vertrags- und Datenschutz-Check vor dem Kündigungsschreiben"
          spalten={['Prüffeld', 'Worauf Sie in Vertrag, AGB und AVV achten sollten']}
          zeilen={VERTRAG_PRUEFPUNKTE_DE}
        />
        <p className="um-p">
          Vergleichen Sie vor Abschluss des Folgevertrags auch das Abrechnungsmodell:{' '}
          {maWersjeDe('/porownania/pozycjonowanie-za-efekt-czy-abonament') ? (
            <Link href="/porownania/pozycjonowanie-za-efekt-czy-abonament">
              SEO erfolgsbasiert oder monatlicher Retainer
            </Link>
          ) : (
            'SEO erfolgsbasiert oder monatlicher Retainer'
          )}{' '}
          zeigt, warum reine Positionsprämien oft falsche Keywords fördern.{' '}
          {maWersjeDe('/porownania/agencja-seo-czy-freelancer') && (
            <>
              Wägen Sie zwischen Agentur, Einzelberater und eigenem Team ab, lesen Sie{' '}
              <Link href="/porownania/agencja-seo-czy-freelancer">
                SEO-Agentur, Freelancer oder Inhouse
              </Link>
              .
            </>
          )}
        </p>
        <p className="um-p um-male">
          <em>Hinweis: Dieser Leitfaden dient der kaufmännischen und technischen Orientierung und stellt keine Rechtsberatung dar. Fristen, Formvorschriften und Datenschutzpflichten richten sich nach Ihrem konkreten Vertrag und dem anwendbaren Recht (DE, AT, CH oder PL).</em>
        </p>
</DeSek>

      <DeBoki id="sechs-schritte" tag="Ablauf" titel="SEO-Agentur wechseln: Schritt für Schritt in 6 Phasen">
        <p className="um-p">
          Halten Sie beim Wechsel unbedingt diese Reihenfolge ein - erst Konten und Exporte sichern, dann kündigen:
        </p>
<UmKroki kroki={WECHSEL_SCHRITTE_DE.map((s) => [`${s.title}:`, s.text])} />
</DeBoki>

      <CtaZeile text="Kostenlosen 30-Minuten-Check anfragen" />

      <DeSek id="checkliste-32" klasa="um-sek--brzoskwinia">
<UmGlowa tag="Unterlagen" h2={`Übergabe-Checkliste: Was Sie von der bisherigen Agentur mitnehmen (${CHECKLISTE_32_ANZAHL} Punkte)`}>
        <p className="um-p">
          Arbeiten Sie alle {CHECKLISTE_32_ANZAHL} Prüfpunkte direkt auf Ihren eigenen Konten ab. Die vollständige Liste steht Ihnen hier ohne E-Mail-Schranke offen zur Verfügung:
        </p>
</UmGlowa>


        {CHECKLISTE_32_DE.map((gruppe) => (
          <div key={gruppe.id} id={gruppe.id} className="um-grupa-de">
            <h3 className="um-po">{gruppe.titel}</h3>
            <p className="um-p um-male">
              {gruppe.beschreibung}
            </p>
            <Tabelle
              beschriftung={gruppe.titel}
              spalten={['Nr.', 'Konto / Bereich', 'Zielzustand vor und zum Vertragsende']}
              zeilen={gruppe.zeilen}
            />
          </div>
        ))}

        <div className="um-po">
          <p className="um-p">
            <strong>PDF-Vorlage für Ihren nächsten Vertrag &amp; persönlicher Übergabe-Check:</strong>{' '}
            Prüfen Sie den Vertragsentwurf Ihrer neuen Agentur vorab mit unserer druckbaren PDF-Checkliste oder buchen Sie unseren kostenfreien 30-Minuten-Termin auf Ihren Konten.
          </p>
          <div className="um-przyciski">
            {maWersjeDe('/narzedzia/umowa-na-pozycjonowanie') && (
              <Link href="/narzedzia/umowa-na-pozycjonowanie" className="btn btn-secondary">
                SEO Vertrag Checkliste (PDF-Download)
              </Link>
            )}
            <a href="#kontakt" className="btn btn-primary" data-cta="de_wechsel_checkliste" data-plan="przeglad-agencji">
              Kostenloser Check der Arbeit Ihrer bisherigen Agentur (30 Min.)
            </a>
          </div>
        </div>
</DeSek>

      <DeBoki id="kostenloser-check" klasa="um-sek--noc um-tekst-noc" tag="Zweitmeinung" titel="Kostenloser Check der Arbeit Ihrer bisherigen Agentur (30 Min.)">
<div className="um-tekst um-przeglad">
        <p className="um-p">
          In 30 Minuten per Video-Call gehen wir gemeinsam mit Ihnen auf Ihren eigenen Konten durch die wichtigsten Übergabepunkte: Wer hält die primäre Inhaberschaft in Google Search Console, GA4, Tag Manager und Google Unternehmensprofil, welche Backlinks und Fachtexte bleiben dauerhaft bestehen und wie entwickeln sich Klicks und Positionen im 16-Monats-Verlauf? Sie erhalten direkt im Anschluss eine priorisierte Sicherungsliste vor Ihrer Kündigung - unverbindlich, ohne Verkaufsgespräch und ohne juristische Vertragsbewertung. Deckt der Kurz-Check tiefere technische Altlasten auf, startet ein vollständiges{' '}
          {maWersjeDe('/audyt-seo') ? <Link href="/audyt-seo">SEO Audit</Link> : 'SEO Audit'}{' '}
          ab {e(PREISE.audit)} netto.
        </p>
        <p className="um-p">
          Bei uns selbst gibt es keine Ausstiegshürden: flexibler Monatsvertrag in SEO Standard (ab {e(PREISE.standard)} netto/Monat) und SEO Premium ({e(PREISE.premium)} netto/Monat), Kündigung per E-Mail ohne Ausstiegsgebühr, volle Kontenhoheit auf Ihrem Firmennamen sowie jederzeitiger Export aller Linklisten und Berichte im Kundenportal. Lesen Sie unsere{' '}
          {maWersjeDe('/cennik-pozycjonowania') ? (
            <Link href={{ pathname: '/cennik-pozycjonowania', hash: 'faire-vertraege' }}>
              sechs Grundsätze für faire Verträge
            </Link>
          ) : (
            'sechs Grundsätze für faire Verträge'
          )}
          .
        </p>
        <p className="um-p">
          Sie holen gerade Vergleichsangebote für die Nachfolge ein? Nutzen Sie unseren Einkaufsleitfaden{' '}
          {maWersjeDe('/porownania/jak-wybrac-agencje-seo') && (
            <>
              <Link href="/porownania/jak-wybrac-agencje-seo">
                SEO Agentur finden: 12 Fragen vor der Unterschrift
              </Link>
              {', '}
            </>
          )}
          {maWersjeDe('/narzedzia/zapytanie-ofertowe-seo') && (
            <>
              die kostenlose{' '}
              <Link href="/narzedzia/zapytanie-ofertowe-seo">
                SEO Ausschreibung Vorlage (RFP als PDF)
              </Link>{' '}
            </>
          )}
          {maWersjeDe('/narzedzia/raport-seo') && (
            <>
              sowie unsere{' '}
              <Link href="/narzedzia/raport-seo">
                SEO Report Vorlage als PDF
              </Link>
            </>
          )}
          .
        </p>
        <div className="um-przyciski">
          <a href="#kontakt" className="btn btn-primary" data-cta="de_wechsel_termin" data-plan="przeglad-agencji">
            Kostenlosen 30-Minuten-Check buchen
          </a>
          <a href={panelDemoUrl('de')} className="btn btn-secondary" rel="noopener" data-cta="de_wechsel_demo">
            Live-Demo des Kundenportals ansehen
          </a>
        </div>
</div>
</DeBoki>

      <Faq eintraege={WECHSEL_FAQ_DE} titel="Häufige Fragen zum Wechsel der SEO-Agentur" id="faq" />

      <div className="um-srodek um-zrodla">
        <ZrodlaDe zrodla={WECHSEL_QUELLEN_DE} />
      </div>
      </UmStrona>
      </Seite>
  );
}
