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

export const WERTE = [
  { titel: 'Transparenz', text: 'Keine versteckten Kosten, keine vagen Berichte. Unsere Kunden erhalten vollen Einblick in das, was wir tun, wie wir es tun und warum.' },
  { titel: 'Liebe zum Detail', text: 'Jedes Pixel, jede H1-Überschrift und jede Zeile Code behandeln wir als wichtigen Teil des Geschäfts. Die Summe sauber ausgeführter Details macht den Unterschied.' },
  { titel: 'Fokus auf Ihren Umsatz', text: 'Wir optimieren nicht für schöne Diagramme. Unser Ziel ist immer das messbare Wachstum Ihres Umsatzes.' },
];
