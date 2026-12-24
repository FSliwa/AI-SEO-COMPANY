// Edytowalne wersje szablonów (24.12.2026, rozszerzenia airSlate): Excel i Word obok PDF.
// Pliki generuje scripts/szablony/arkusze.py; podmiana treści = ponowne uruchomienie skryptu.
// Pobranie jest bezpośrednie (bez e-maila). Pliki XLSX otwierają się też w Google Sheets, a DOCX w Google Docs.
// Klucz = id szablonu z ChecklistForm (dane.plik).
const xlsx = (href, tekst) => ({ href, tekst, format: 'XLSX' });
const docx = (href, tekst) => ({ href, tekst, format: 'DOCX' });
const pdf = (href, tekst) => ({ href, tekst, format: 'PDF' });

export const PLIKI_FORMATY = {
  'content-plan': {
    pl: {
      tytul: 'Wersja do edycji, bez e-maila',
      opis: 'Arkusz ma formuły: wynik tematu, terminy pomiaru po 30 i 90 dniach oraz CTR liczą się same. Otworzysz go w Excelu i w Arkuszach Google (Plik, Importuj).',
      pliki: [xlsx('/pliki/content-plan-szablon.xlsx', 'Pobierz content plan w Excelu')],
    },
    en: {
      tytul: 'Editable version, no email needed',
      opis: 'The spreadsheet has formulas: topic scores, 30-day and 90-day check dates and CTR fill in automatically. It opens in Excel and in Google Sheets (File, Import).',
      pliki: [xlsx('/pliki/content-calendar-template.xlsx', 'Download the content calendar template for Excel and Google Sheets')],
    },
    de: {
      tytul: 'Bearbeitbare Version, ohne E-Mail',
      opis: 'Die Tabelle enthält Formeln: Punkte, Prüftermine nach 30 und 90 Tagen und CTR werden automatisch berechnet. Sie öffnet sich in Excel und in Google Sheets (Datei, Importieren).',
      pliki: [xlsx('/pliki/de/redaktionsplan-vorlage.xlsx', 'Redaktionsplan Vorlage für Excel herunterladen')],
    },
  },
  'raport-seo': {
    pl: {
      tytul: 'Wersje do edycji, bez e-maila',
      opis: 'Excel liczy zmianę rok do roku i ma osobne arkusze na metryki, dziennik prac i linki. Word nadaje się do raportu z komentarzem. Oba pliki otworzysz też w Arkuszach i Dokumentach Google.',
      pliki: [xlsx('/pliki/wzor-raportu-seo.xlsx', 'Pobierz wzór raportu SEO w Excelu'), docx('/pliki/wzor-raportu-seo.docx', 'Pobierz wzór raportu SEO w Wordzie')],
    },
    en: {
      tytul: 'Editable versions, no email needed',
      opis: 'The Excel file calculates year-over-year change and has separate sheets for metrics, the work log and links. The Word file suits a report with commentary. Both also open in Google Sheets and Google Docs.',
      pliki: [xlsx('/pliki/seo-report-template.xlsx', 'Download the SEO report template for Excel and Google Sheets'), docx('/pliki/seo-report-template.docx', 'Download the SEO report template for Word')],
    },
    de: {
      tytul: 'Bearbeitbare Versionen, ohne E-Mail',
      opis: 'Excel und Word sind kürzer aufgebaut als das PDF: fünf Abschnitte (Ergebnis, Ursachen, Arbeiten, Plan, Risiken) und eine Kennzahlentabelle. Die Excel-Datei berechnet die Veränderung zum Vorjahr. Beide öffnen sich auch in Google Sheets und Google Docs.',
      pliki: [xlsx('/pliki/de/seo-report-vorlage.xlsx', 'SEO Report Vorlage für Excel herunterladen'), docx('/pliki/de/seo-report-vorlage.docx', 'SEO Report Vorlage für Word herunterladen')],
    },
  },
  'raport-z-audytu': {
    en: {
      tytul: 'Free download, no email needed',
      opis: 'The Excel file lists all 49 checks with a pass or fail status and counts the results by category and severity. The Word and PDF files follow the report format above. Excel and Word files also open in Google Sheets and Google Docs.',
      pliki: [xlsx('/pliki/seo-audit-report-template.xlsx', 'SEO audit report template for Excel'), docx('/pliki/seo-audit-report-template.docx', 'SEO audit report template for Word'), pdf('/pliki/seo-audit-report-template.pdf', 'SEO audit report template as PDF')],
    },
  },
};

export const formatySzablonu = (id, locale) => PLIKI_FORMATY[id]?.[locale] ?? null;
