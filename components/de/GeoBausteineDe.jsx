// Gemeinsame kleine Bausteine der deutschen GEO-Seiten (Gruppe de-geo): Autorenzeile, FAQ-Daten für AppleFaq.
// Serverkomponenten ohne Hooks. AppleFaq liest für lang !== 'pl' die Felder questionEn/answerEn,
// deshalb tragen die Einträge den deutschen Text in beiden Feldpaaren (faqFuerAppleFaq).
import { Link } from '@/i18n/routing';
import PodpisPortret from '@/components/PodpisPortret';
import { data as datumDe } from '@/lib/formatDe';

const STIL = { margin: '0 0 1.5rem', fontSize: '0.875rem', lineHeight: 1.5, color: 'var(--w-tusz-2)' };

/** „Verfasst von: Filip Śliwa, SEO-Spezialist · Stand: 18.11.2026“ (Datum = Datum der letzten inhaltlichen Änderung). */
export function BylineDe({ stand, style }) {
  return (
    <p className="byline" lang="de" style={style ? { ...STIL, ...style } : STIL}>
      <PodpisPortret>
      Verfasst von:{' '}
      <Link href="/o-nas" style={{ color: 'inherit', textDecoration: 'underline' }}>Filip Śliwa</Link>
      , SEO-Spezialist
      {stand && (
        <>
          {' · Stand: '}
          <time dateTime={stand}>{datumDe(stand, 'de')}</time>
        </>
      )}
      </PodpisPortret>
    </p>
  );
}

/** [{ question, answer }] -> Einträge für AppleFaq und das FAQPage-JSON-LD (deutscher Text in allen Feldern). */
export function faqFuerAppleFaq(liste) {
  return liste.map(({ question, answer, id }) => ({ question, answer, questionEn: question, answerEn: answer, ...(id ? { id, idEn: id } : {}) }));
}

/** Schema im Antwortfeld: Paare aus den Wörtern der jeweiligen Antwort (ohne Testzahlen). */
export const SCHEMATA = {
  'wie-chatgpt-ihr-unternehmen-empfiehlt': [['Google Unternehmensprofil', 'Quellen des Modells'], ['Daten in Verzeichnissen', 'überall gleich'], ['Website', 'Leistung, Preis, Gebiet']],
  'woher-chatgpt-die-unternehmen-nimmt': [['Bitte um eine Empfehlung', 'Google Maps'], ['Preise und Rankings', 'Websites'], ['Perplexity', 'Artikel und Leistungen']],
  'seo-und-geo': [['SEO', 'Platz in der Ergebnisliste'], ['GEO', 'Nennung in der Antwort']],
  'geo-aeo-aio-llmo': [['GEO und LLMO', 'ChatGPT, Gemini, Perplexity'], ['AIO', 'AI Overviews in Google'], ['AEO', 'Antwortmaschinen']],
  'llms-txt': [['llms.txt', 'Vorschlag, keine Pflicht'], ['robots.txt', 'Zugriff für KI-Bots']],
  'ai-overviews-in-google': [['kurze Antwort unter der Überschrift', 'leichter zu zitieren'], ['für KI schreiben', 'verlangt Google nicht']],
  'ki-sichtbarkeit-pruefen': [['Kundenfragen', 'ChatGPT mit Websuche'], ['Antwort', 'fällt der Firmenname?'], ['Antwort', 'welche Quellen?']],
  'werbung-in-chatgpt': [['Werbung', 'wirkt, solange Sie zahlen'], ['Erwähnungen in Quellen', 'bleiben nach der Kampagne']],
};
