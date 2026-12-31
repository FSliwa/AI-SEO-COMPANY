// Texte der Seite /de/ueber-uns. Firmendaten und Aussagen wie auf /o-nas (components/about/*, Footer.jsx, layout.js).
import { PREISE } from './uslugiGemeinsam.js';
import { eur } from '../formatDe.js';

export const ENTITAET = `AI SEO COMPANY ist eine SEO Agentur und Agentur für Generative Engine Optimization (GEO) aus Warschau für kleine und mittlere Unternehmen: SEO für Websites und Google Unternehmensprofile, SEO Audits, Websites mit Next.js und - in SEO Premium - eine wöchentliche Messung der Sichtbarkeit in ChatGPT, Perplexity, Gemini und den KI-Antworten von Google. Jeder Kunde erhält ein Kundenportal rund um die Uhr, einen Monatsvertrag und transparente Preise ab ${eur(PREISE.standard, 'de')} netto pro Monat.`;

export const GRUNDSAETZE = [
  { kicker: 'KI und Daten', titel: 'Strategie auf Basis harter Daten', text: 'Wir raten nicht. Wir nutzen fortgeschrittene Analytik und KI-Algorithmen für präzises SEO und eine saubere Inhaltsarchitektur, damit jede Entscheidung durch Daten gedeckt ist.' },
  { kicker: 'Design', titel: 'Konsequent klare, minimalistische Gestaltung', text: 'Gutes Design schafft Vertrauen und erleichtert die Entscheidung. Wir gestalten klare, minimalistische Oberflächen, die sich schnell erfassen lassen.' },
  { kicker: 'CRO und Conversion', titel: 'Conversion-Optimierung', text: 'Traffic ist nur der Anfang. Unsere Projekte sind von Grund auf so angelegt, dass aus anonymen Besuchern zahlende, treue Kunden werden.' },
  { kicker: 'Partnerschaft', titel: 'Wir behandeln Ihr Geschäft wie unser eigenes', text: 'Wir sind nicht nur Auftragnehmer, sondern werden zur Verlängerung Ihres Teams. Wir setzen uns mit Ihrem Geschäftsmodell auseinander, um gemeinsam langfristigen Erfolg aufzubauen.' },
  { kicker: 'Innovation', titel: 'Wir ruhen uns nicht aus', text: 'Technologie und Algorithmen ändern sich täglich. Deshalb lernen wir laufend und passen unsere Arbeitsweise an, sobald sich etwas ändert.' },
];

export const METHODE = [
  { kicker: 'Schritt 1', titel: 'Architektur und Design', text: 'UX/UI-Gestaltung und ein solides technisches Fundament.' },
  { kicker: 'Schritt 2', titel: 'Fortgeschrittenes SEO', text: 'Aufbau der Inhaltsstruktur, technisches SEO und organisches Wachstum.' },
  { kicker: 'Schritt 3', titel: 'Conversion', text: 'Aus organischem Traffic werden echte, zahlende Kunden.' },
];

// Team neben dem CEO: nach Aufgaben beschrieben, ohne Namen und ohne Kopfzahl (Entscheidung vom 31.12.2026).
export const TEAM = [
  { figura: 'okno', nazwa: 'Entwicklung', rola: 'Performance • Skalierbarkeit • Next.js', lead: 'Schnelle Websites und sauberer Code.', tresc: 'Das Entwicklungsteam setzt moderne Lösungen auf Basis von Next.js und Serverless-Architektur um. Im Lighthouse-Test vom 24.09.2026 erreichten wir mobil 98-99 von 100 Punkten.', zadania: ['Behebt Fehler bei Indexierung, Weiterleitungen und Sitemap', 'Ergänzt strukturierte Daten und Sprachversionen'], cel: 'Lighthouse mobil 98-99/100 (24.09.2026)' },
  { figura: 'wzrost', nazwa: 'Strategie und SEO', rola: 'Analytik • Linkaufbau • KI', lead: 'Datenbasierte Sichtbarkeit.', tresc: 'Wir verfolgen Änderungen in den Suchmaschinen und in der Dokumentation von Google. Wir stützen uns auf präzises Keyword-Mapping und sauberen Linkaufbau, um die organische Sichtbarkeit Ihres Unternehmens aufzubauen.', zadania: ['Wählt Keywords aus und plant die passenden Seiten', 'Gewinnt Links, die Sie im Kundenportal aufgelistet sehen'], cel: 'Ziel: Top 3' },
  { figura: 'cel', nazwa: 'Gestaltung und UX', rola: 'Designsystem • Branding • Conversion', lead: 'Gestaltung, die verkauft.', tresc: 'Unser Kreativteam verbindet klare, minimalistische Ästhetik mit Erkenntnissen der Konsumentenpsychologie. Jede Oberfläche soll nicht nur gut aussehen, sondern den Kunden zum Warenkorb oder zum Kontaktformular führen.', zadania: ['Erstellt den Entwurf Ihrer neuen Website', 'Verkürzt den Weg zu Telefon und Formular'], cel: 'Ziel: mehr Anfragen' },
  { figura: 'tekst', nazwa: 'Inhalte', rola: 'Ratgeber • Leistungsseiten • Aktualisierungen', lead: 'Texte, die Kundenfragen beantworten.', tresc: 'Das Content-Team erstellt Artikel und Leistungsseiten zu den vereinbarten Keywords. Jeden Ratgeber auf unserem Blog zeichnet Filip und verantwortet seinen Inhalt.', zadania: ['Prüft Fakten in Primärquellen', 'Aktualisiert ältere Texte, wenn sich Daten ändern'], cel: '2 bis 4 Inhalte pro Monat' },
];

export const WERTE = [
  { titel: 'Transparenz', text: 'Keine versteckten Kosten, keine vagen Berichte. Unsere Kunden erhalten vollen Einblick in das, was wir tun, wie wir es tun und warum.' },
  { titel: 'Liebe zum Detail', text: 'Jedes Pixel, jede H1-Überschrift und jede Zeile Code behandeln wir als wichtigen Teil des Geschäfts. Die Summe sauber ausgeführter Details macht den Unterschied.' },
  { titel: 'Fokus auf Ihren Umsatz', text: 'Wir optimieren nicht für schöne Diagramme. Unser Ziel ist immer das messbare Wachstum Ihres Umsatzes.' },
];
