// Texte fuer /de/webdesign-agentur (Schluessel PL: /projektowanie-stron-internetowych; Stand: 23.12.2026).
// Reiner ESM-Code ohne React. Preise nur aus lib/de/uslugiGemeinsam.js (PREISE), keine langen Gedankenstriche.
// Keine Uebersetzung der PL-Seite: eigener Text fuer das Cluster "webdesign agentur" / "website relaunch"
// (seo/frazy-de.csv). Abgrenzung: /de/tools/website-relaunch-checkliste (Vorlage), /de/tools/website-relaunch-mockup
// (Tool) und /de/vergleiche/programmierte-website-oder-baukasten-seo (Vergleich) bedienen andere Suchabsichten.
// Fakten am 23.12.2026 an der Quelle geprueft (WD_QUELLEN).

import { PREISE, verweis } from './uslugiGemeinsam.js';
import { eur } from '../formatDe.js';

const e = (n) => eur(n, 'de');

export const WD_KURZANTWORT = `Als Webdesign Agentur aus Warschau entwickeln wir Unternehmenswebsites in Next.js, die SEO von Anfang an mitdenken: Seitenstruktur, Weiterleitungen, Ladezeit und strukturierte Daten stehen fest, bevor das Design entsteht. Eine Unternehmenswebsite kostet ab ${e(PREISE.website)} netto. Im Booster Pack ist die neue Website in der SEO-Betreuung für ${e(PREISE.booster)} netto pro Monat enthalten, bei mindestens 3 Monaten Laufzeit.`;

export const WD_LEISTUNGEN = [
  {
    kicker: '01 / STRUKTUR',
    titel: 'Seitenstruktur nach Suchanfragen statt nach Organigramm',
    text: 'Wir beginnen mit der Frage, wonach Ihre Kunden suchen und welche Seite darauf antworten soll. Daraus entsteht der Seitenplan: ein Thema, eine Seite, klare interne Links.',
    lieferung: ['Keyword-Zuordnung', 'Seitenplan', 'Interne Verlinkung'],
  },
  {
    kicker: '02 / DESIGN',
    titel: 'Individuelles UX/UI-Design für Computer und Smartphone',
    text: 'Sie sehen zuerst einen klickbaren Entwurf mit Ihren echten Inhalten. Programmiert wird erst, wenn Aufbau, Texte und Kontaktwege freigegeben sind.',
    lieferung: ['Entwurf vor Code', 'Mobile Ansicht', 'Kontaktwege'],
  },
  {
    kicker: '03 / ENTWICKLUNG',
    titel: 'Next.js ohne Plugin-Kette',
    text: 'Die Seiten werden vorab als fertiges HTML erzeugt. Google und Besucher erhalten den vollständigen Inhalt sofort, und es gibt keine Plugins, die Sie laufend aktualisieren müssen.',
    lieferung: ['Fertiges HTML', 'Core Web Vitals', 'JSON-LD'],
  },
  {
    kicker: '04 / RELAUNCH',
    titel: 'Website Relaunch mit vollständiger 301-Liste',
    text: 'Beim Relaunch ordnen wir jeder alten Adresse mit Besuchern oder Backlinks eine neue zu. Nach dem Start prüfen wir Statuscodes, Sitemap und Indexierung in der Search Console.',
    lieferung: ['301-Weiterleitungen', 'Vorher-Nachher-Crawl', 'Kontrolle nach Start'],
  },
];

export const WD_PREIS_ZEILEN = [
  ['Unternehmenswebsite in Next.js', `ab ${e(PREISE.website)} einmalig`, 'Preis abhängig von Seitenzahl, Schnittstellen (CRM, Zahlung) und Umfang der Texte'],
  ['Booster Pack: Website plus SEO', `${e(PREISE.booster)} pro Monat`, 'Neue Website im Paket enthalten, Laufzeit mindestens 3 Monate, mit SSL, Hosting und technischer Betreuung'],
  ['SEO Audit vor dem Relaunch', `ab ${e(PREISE.audit)} einmalig`, 'Bestandsaufnahme der alten Website, damit gute Seiten und Backlinks erhalten bleiben'],
];

export const WD_RELAUNCH_ZEILEN = [
  ['Vor dem Start', 'Alte Website vollständig crawlen, Positionen und Klicks sichern, Liste alter und neuer Adressen erstellen'],
  ['Am Tag des Starts', 'Weiterleitungen 301 aktivieren, Testsperren (noindex, robots.txt) entfernen, neue Sitemap einreichen'],
  ['In den ersten 4 Wochen', '404-Fehler, Indexierung und Klicks in der Search Console verfolgen, fehlende Weiterleitungen ergänzen'],
  ['Danach', 'Weiterleitungen möglichst dauerhaft behalten, laut Google in der Regel mindestens ein Jahr'],
];

export const WD_PASST = [
  'Sie brauchen eine Unternehmenswebsite mit etwa 5 bis 60 Seiten, die Anfragen bringen soll.',
  'Ihre bestehende Website ist langsam, schwer zu pflegen oder wird in Google kaum gefunden.',
  'Sie möchten Webdesign und SEO aus einer Hand, statt nach dem Start eine zweite Agentur zu beauftragen.',
];

export const WD_PASST_NICHT = [
  'Sie suchen einen Onlineshop mit Warenkorb und Zahlungsabwicklung. Dafür haben wir bisher keine öffentliche Referenz.',
  'Sie wünschen Termine vor Ort. Wir arbeiten aus Warschau, per Videogespräch und E-Mail.',
  'Sie möchten eine Vorlage selbst zusammenklicken. Dann ist ein Baukasten günstiger.',
];

export const WD_FAQ = [
  {
    id: 'was-kostet-eine-website',
    frage: 'Was kostet eine Website bei einer Webdesign Agentur?',
    antwort: `Bei uns kostet eine Unternehmenswebsite in Next.js ab ${e(PREISE.website)} netto. Der Preis hängt von der Seitenzahl, von Schnittstellen wie CRM oder Zahlung und vom Umfang der Texte ab. Alternativ ist die Website im Booster Pack enthalten: ${e(PREISE.booster)} netto pro Monat bei mindestens 3 Monaten Laufzeit. Alle Pakete stehen unter ${verweis('/cennik-pozycjonowania', 'SEO Kosten')}.`,
  },
  {
    id: 'ranking-verlust-relaunch',
    frage: 'Verliere ich beim Website Relaunch meine Google-Rankings?',
    antwort: `Schwankungen sind normal, dauerhafte Verluste meist vermeidbar. Google schreibt, dass Positionen während eines Umzugs schwanken können und dass es bei kleinen bis mittleren Websites einige Wochen dauert, bis die meisten Seiten umgezogen sind. Entscheidend ist, dass jede alte Adresse per 301 auf die passende neue zeigt. Unsere Schritte finden Sie in der kostenlosen ${verweis('/narzedzia/checklista-migracji-strony', 'Website Relaunch Checkliste')}.`,
  },
  {
    id: 'nextjs-wordpress-webflow',
    frage: 'Next.js, WordPress oder Webflow: Was ist besser?',
    antwort: `Das hängt davon ab, wer die Website pflegt. Next.js liefert fertiges HTML ohne Plugins und passt, wenn Tempo und Sicherheit zählen. WordPress und Webflow passen, wenn Ihr Team Seiten häufig selbst umbaut. Die Unterschiede zeigt unser Vergleich ${verweis('/porownania/nextjs-vs-wordpress-seo', 'Next.js vs WordPress')}. Bestehende WordPress-Websites betreuen wir ebenfalls, siehe ${verweis('/pozycjonowanie-wordpress', 'WordPress SEO Agentur')}.`,
  },
  {
    id: 'barrierefreiheit-bfsg',
    frage: 'Muss meine Website barrierefrei sein?',
    antwort: 'Das Barrierefreiheitsstärkungsgesetz (BFSG) gilt seit dem 28. Juni 2025 unter anderem für Dienstleistungen im elektronischen Geschäftsverkehr, die sich an Verbraucher richten. Kleinstunternehmen, die Dienstleistungen anbieten, sind ausgenommen: weniger als zehn Beschäftigte und höchstens 2 Millionen Euro Jahresumsatz oder Bilanzsumme. Ob Ihre Website darunter fällt, klärt eine Rechtsberatung. Wir gestalten nach WCAG 2.2, Stufe AA, und prüfen die Barrierefreiheit vor der Übergabe.',
  },
  {
    id: 'website-und-seo-aus-einer-hand',
    frage: 'Reicht eine neue Website aus, um bei Google gefunden zu werden?',
    antwort: `Nein. Eine schnelle, sauber gebaute Website ist die Voraussetzung, aber über die Position entscheiden vor allem hilfreiche Inhalte und Vertrauen, zum Beispiel durch Verweise anderer Websites. Deshalb verbinden wir Webdesign mit laufender ${verweis('/pozycjonowanie-stron-internetowych', 'SEO-Betreuung')}. Platz 1 garantieren wir nicht, denn die Reihenfolge bestimmt Google.`,
  },
  {
    id: 'neue-startseite-ansehen',
    frage: 'Kann ich vorab sehen, wie meine neue Startseite aussehen könnte?',
    antwort: `Ja. Unser kostenloses Tool ${verweis('/narzedzia/makieta-redesignu', 'Website Relaunch Mockup')} liest Ihre aktuelle Startseite und zeigt einen Entwurf für Computer und Smartphone. Der Entwurf ist ein Gesprächsstart, kein fertiges Design.`,
  },
];

export const WD_QUELLEN = [
  { url: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=de', nazwa: 'Google Search Central: Website mit URL-Änderungen umziehen (Dauer, Schwankungen, Weiterleitungen)', data: '2026-12-23' },
  { url: 'https://web.dev/articles/vitals?hl=de', nazwa: 'web.dev: Core Web Vitals, Zielwerte am 75. Perzentil', data: '2026-12-23' },
  { url: 'https://www.gesetze-im-internet.de/bfsg/__1.html', nazwa: 'BFSG § 1: Zweck und Anwendungsbereich', data: '2026-12-23' },
  { url: 'https://www.gesetze-im-internet.de/bfsg/__3.html', nazwa: 'BFSG § 3 Absatz 3: Ausnahme für Kleinstunternehmen bei Dienstleistungen', data: '2026-12-23' },
];
