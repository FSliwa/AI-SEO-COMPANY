#!/usr/bin/env python3
"""Szablony w Excelu i Wordzie (24.12.2026, rozszerzenia airSlate). Pliki trafiają do public/pliki/ i otwierają się
także w Google Sheets i Google Docs. Treść zgodna z PDF-ami z scripts/szablony/pdf/*.html: zmiana tam = zmiana tutaj.

  python3 scripts/szablony/arkusze.py          # wszystkie pliki
Wymaga: openpyxl, python-docx. PDF wzoru raportu z audytu robi LibreOffice (soffice) z pliku DOCX.
"""
import json, pathlib, re, subprocess
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter as L
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from docx import Document
from docx.enum.section import WD_ORIENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / 'public' / 'pliki'
POM, INK, LINE, SOFT, EX = 'D85A30', '1D1D1F', 'E3DDD6', 'FBF3EC', '6E6E73'
bok = Side(style='thin', color=LINE)
RAMKA = Border(left=bok, right=bok, top=bok, bottom=bok)


def tytul(ws, t, opis, kol):
    ws.sheet_view.showGridLines = False
    ws['A1'] = t; ws['A1'].font = Font(name='Arial', size=16, bold=True, color=INK)
    ws['A2'] = opis; ws['A2'].font = Font(name='Arial', size=10, color=EX)
    ws['A2'].alignment = Alignment(wrap_text=True, vertical='top')
    ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=kol)
    ws.row_dimensions[1].height = 26; ws.row_dimensions[2].height = 44


def naglowek(ws, r, kol, szer=None):
    for i, k in enumerate(kol, 1):
        c = ws.cell(r, i, k); c.font = Font(name='Arial', size=10, bold=True, color='FFFFFF')
        c.fill = PatternFill('solid', fgColor=INK); c.border = RAMKA
        c.alignment = Alignment(wrap_text=True, vertical='center')
        if szer: ws.column_dimensions[L(i)].width = szer[i - 1]
    ws.row_dimensions[r].height = 32


def wiersz(ws, r, dane, przyklad=False, auto=()):
    for i, v in enumerate(dane, 1):
        c = ws.cell(r, i, v); c.border = RAMKA
        c.font = Font(name='Arial', size=10, italic=przyklad, color=EX if przyklad else INK)
        c.alignment = Alignment(wrap_text=True, vertical='top')
        if i in auto: c.fill = PatternFill('solid', fgColor=SOFT)


def lista(ws, zakres, opcje):
    dv = DataValidation(type='list', formula1='"' + ','.join(opcje) + '"', allow_blank=True)
    dv.showErrorMessage = False
    ws.add_data_validation(dv); dv.add(zakres)


def druk(ws, r):
    ws.page_setup.orientation = 'landscape'; ws.page_setup.paperSize = 9
    ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.print_title_rows = f'{r}:{r}'


def instrukcja(wb, nazwa, t, kroki, stopka):
    ws = wb.create_sheet(nazwa, 0); ws.sheet_view.showGridLines = False
    ws.column_dimensions['A'].width = 5; ws.column_dimensions['B'].width = 104
    ws['A1'] = t; ws['A1'].font = Font(name='Arial', size=16, bold=True, color=INK)
    for i, k in enumerate(kroki, 1):
        a = ws.cell(i + 2, 1, i); a.font = Font(name='Arial', size=11, bold=True, color=POM); a.alignment = Alignment(vertical='top')
        b = ws.cell(i + 2, 2, k); b.font = Font(name='Arial', size=11, color=INK); b.alignment = Alignment(wrap_text=True, vertical='top')
        ws.row_dimensions[i + 2].height = 17 * (len(k) // 98 + 1) + 4
    c = ws.cell(len(kroki) + 4, 2, stopka); c.font = Font(name='Arial', size=10, color=EX); c.alignment = Alignment(wrap_text=True)
    ws.row_dimensions[len(kroki) + 4].height = 32
    ws.page_setup.orientation = 'landscape'; ws.page_setup.paperSize = 9
    ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0; ws.sheet_properties.pageSetUpPr.fitToPage = True


# --- Kalendarz treści -------------------------------------------------------------------------
KAL = {
 'en': dict(plik='content-calendar-template.xlsx', ark=['How to use', 'Backlog', 'Calendar', 'Results'], tyt='Content calendar template',
  kroki=['Start in Backlog: one topic per row, with one primary keyword. Rate impact, confidence and ease from 1 to 10. The score (ICE) calculates itself.',
         'Search each keyword on Google and check which pages rank in the top ten. That tells you the intent and the format.',
         'Move the topics with the highest score to Calendar. Month 1: service pages and FAQs. Month 2: articles and comparisons. Month 3: case studies and updates.',
         'Enter the publish date. The 30-day and 90-day check dates fill in automatically.',
         'On the check dates, open the Performance report in Search Console, filter by page and copy clicks, impressions and position into Results. CTR calculates itself.',
         'Shaded cells contain formulas: do not type over them. Delete the example rows when you are ready.'],
  stopka='Free template by AI SEO COMPANY. Guide, examples and the PDF version: www.ai-seo-company.pl/en/tools/content-calendar-template',
  bo='Topics waiting for a slot. Score = impact x confidence x ease, maximum 1,000. 10 for ease means very easy.',
  bk=['#', 'Topic', 'Primary keyword', 'Intent', 'Idea source', 'Impact (1-10)', 'Confidence (1-10)', 'Ease (1-10)', 'Score', 'Month'],
  bp=['e.g.', 'How much does heat pump installation cost?', 'heat pump installation cost', 'commercial', 'customer questions', 8, 7, 6, None, 2],
  ko='One row is one piece of content: one primary keyword and one target URL.',
  kk=['Month', 'Week / planned date', 'Topic', 'Primary keyword', 'Intent', 'Format', 'Target URL', 'Internal links', 'Owner', 'Status', 'Publish date', 'Check: 30 days', 'Check: 90 days'],
  kp=[1, 1, 'Heat pump installation in [city]', 'heat pump installation [city]', 'local', 'service page', '/heat-pump-installation', 'from: home page', 'Anna', 'brief'],
  tydz=['1', '2', '3', '4', 'update'], ro='Data from the Search Console Performance report (filter: page) and GA4 key events.',
  rk=['Target URL', 'Publish date', 'Primary keyword', 'Clicks, 30 days', 'Impressions, 30 days', 'CTR, 30 days', 'Clicks, 90 days', 'Impressions, 90 days', 'CTR, 90 days', 'Avg. position, 90 days', 'Inquiries, 90 days', 'Decision'],
  int=['informational', 'commercial', 'transactional', 'local'], fmt=['article', 'service page', 'FAQ', 'case study', 'comparison', 'update'],
  st=['idea', 'brief', 'writing', 'editing', 'ready', 'published', 'needs update'], dec=['keep', 'expand', 'rewrite title', 'add links', 'merge', 'remove or redirect'], df='yyyy-mm-dd'),
 'pl': dict(plik='content-plan-szablon.xlsx', ark=['Jak korzystać', 'Backlog', 'Kalendarz', 'Wyniki'], tyt='Content plan: szablon kalendarza treści',
  kroki=['Zacznij od arkusza Backlog: jeden temat to jeden wiersz z jedną frazą główną. Oceń wpływ, pewność i łatwość w skali 1-10. Wynik (ICE) liczy się sam.',
         'Wpisz każdą frazę w Google i sprawdź, jakie strony są w pierwszej dziesiątce. To podpowie intencję i format.',
         'Tematy z najwyższym wynikiem przenieś do arkusza Kalendarz. Miesiąc 1: strony usług i FAQ. Miesiąc 2: artykuły i porównania. Miesiąc 3: case study i aktualizacje.',
         'Wpisz datę publikacji. Terminy pomiaru po 30 i 90 dniach uzupełnią się same.',
         'W terminie pomiaru otwórz raport Skuteczność w Search Console, ustaw filtr strony i przepisz kliknięcia, wyświetlenia i pozycję do arkusza Wyniki. CTR liczy się sam.',
         'Komórki z tłem zawierają formuły: nie wpisuj w nich danych. Wiersze z przykładem usuń, gdy zaczniesz.'],
  stopka='Darmowy szablon AI SEO COMPANY. Instrukcja, przykłady i wersja PDF: www.ai-seo-company.pl/narzedzia/content-plan',
  bo='Tematy czekające na termin. Wynik = wpływ x pewność x łatwość, maksymalnie 1000. Łatwość 10 oznacza bardzo łatwo.',
  bk=['Lp.', 'Temat', 'Fraza główna', 'Intencja', 'Źródło pomysłu', 'Wpływ (1-10)', 'Pewność (1-10)', 'Łatwość (1-10)', 'Wynik', 'Miesiąc'],
  bp=['np.', 'Ile kosztuje pompa ciepła z montażem', 'pompa ciepła cena z montażem', 'komercyjna', 'pytania klientów', 8, 7, 6, None, 2],
  ko='Jeden wiersz to jedna publikacja: jedna fraza główna i jeden adres docelowy.',
  kk=['Miesiąc', 'Tydzień / data planowana', 'Temat', 'Fraza główna', 'Intencja', 'Format', 'Adres docelowy', 'Linki wewnętrzne', 'Właściciel', 'Status', 'Data publikacji', 'Pomiar: 30 dni', 'Pomiar: 90 dni'],
  kp=[1, 1, 'Montaż pomp ciepła w [miasto]', 'montaż pomp ciepła [miasto]', 'lokalna', 'strona usługi', '/montaz-pomp-ciepla', 'z: strona główna', 'Anna', 'brief'],
  tydz=['1', '2', '3', '4', 'aktualizacja'], ro='Dane z raportu Skuteczność w Search Console (filtr: strona) i ze zdarzeń kluczowych GA4.',
  rk=['Adres docelowy', 'Data publikacji', 'Fraza główna', 'Kliknięcia, 30 dni', 'Wyświetlenia, 30 dni', 'CTR, 30 dni', 'Kliknięcia, 90 dni', 'Wyświetlenia, 90 dni', 'CTR, 90 dni', 'Śr. pozycja, 90 dni', 'Zapytania, 90 dni', 'Decyzja'],
  int=['informacyjna', 'komercyjna', 'transakcyjna', 'lokalna'], fmt=['artykuł', 'strona usługi', 'FAQ', 'case study', 'porównanie', 'aktualizacja'],
  st=['pomysł', 'brief', 'pisanie', 'redakcja', 'gotowe', 'opublikowane', 'do aktualizacji'], dec=['zostaw', 'rozbuduj', 'zmień tytuł', 'dodaj linki', 'połącz', 'usuń lub przekieruj'], df='dd.mm.yyyy'),
 'de': dict(plik='de/redaktionsplan-vorlage.xlsx', ark=['Anleitung', 'Themenspeicher', 'Redaktionskalender', 'Ergebnisse'], tyt='Redaktionsplan Vorlage',
  kroki=['Beginnen Sie im Themenspeicher: ein Thema pro Zeile mit einem Haupt-Keyword. Bewerten Sie Wirkung, Sicherheit und Einfachheit von 1 bis 10. Die Punkte (ICE) werden automatisch berechnet.',
         'Suchen Sie jedes Keyword bei Google und prüfen Sie, welche Seiten in den Top 10 stehen. Das zeigt Ihnen Suchintention und Format.',
         'Übertragen Sie die Themen mit den meisten Punkten in den Redaktionskalender. Monat 1: Leistungsseiten und FAQ. Monat 2: Artikel und Vergleiche. Monat 3: Fallstudien und Aktualisierungen.',
         'Tragen Sie das Datum der Veröffentlichung ein. Die Prüftermine nach 30 und 90 Tagen werden automatisch ergänzt.',
         'Öffnen Sie zum Prüftermin den Leistungsbericht der Search Console, filtern Sie nach der Seite und übertragen Sie Klicks, Impressionen und Position. Die CTR wird berechnet.',
         'Hinterlegte Zellen enthalten Formeln und bleiben unverändert. Löschen Sie die Beispielzeilen, sobald Sie beginnen.'],
  stopka='Kostenlose Vorlage von AI SEO COMPANY. Anleitung, Beispiele und PDF: www.ai-seo-company.pl/de/tools/redaktionsplan-vorlage',
  bo='Themen, die auf einen Termin warten. Punkte = Wirkung x Sicherheit x Einfachheit, höchstens 1.000. Einfachheit 10 bedeutet sehr einfach.',
  bk=['Nr.', 'Thema', 'Haupt-Keyword', 'Intention', 'Quelle der Idee', 'Wirkung (1-10)', 'Sicherheit (1-10)', 'Einfachheit (1-10)', 'Punkte', 'Monat'],
  bp=['z. B.', 'Was kostet eine Wärmepumpe mit Einbau?', 'wärmepumpe kosten mit einbau', 'kommerziell', 'Kundenfragen', 8, 7, 6, None, 2],
  ko='Eine Zeile ist ein Beitrag: ein Haupt-Keyword und eine Ziel-URL.',
  kk=['Monat', 'Woche / geplantes Datum', 'Thema', 'Haupt-Keyword', 'Intention', 'Format', 'Ziel-URL', 'Interne Links', 'Verantwortlich', 'Status', 'Veröffentlichung', 'Prüfung: 30 Tage', 'Prüfung: 90 Tage'],
  kp=[1, 1, 'Wärmepumpe einbauen in [Stadt]', 'wärmepumpe einbau [stadt]', 'lokal', 'Leistungsseite', '/waermepumpe-einbau', 'von: Startseite', 'Anna', 'Briefing'],
  tydz=['1', '2', '3', '4', 'Aktualisierung'], ro='Daten aus dem Leistungsbericht der Search Console (Filter: Seite) und den Schlüsselereignissen in GA4.',
  rk=['Ziel-URL', 'Veröffentlichung', 'Haupt-Keyword', 'Klicks, 30 Tage', 'Impressionen, 30 Tage', 'CTR, 30 Tage', 'Klicks, 90 Tage', 'Impressionen, 90 Tage', 'CTR, 90 Tage', 'Ø Position, 90 Tage', 'Anfragen, 90 Tage', 'Entscheidung'],
  int=['informativ', 'kommerziell', 'transaktional', 'lokal'], fmt=['Artikel', 'Leistungsseite', 'FAQ', 'Fallstudie', 'Vergleich', 'Aktualisierung'],
  st=['Idee', 'Briefing', 'Schreiben', 'Lektorat', 'fertig', 'veröffentlicht', 'Aktualisierung nötig'], dec=['belassen', 'erweitern', 'Titel ändern', 'Links ergänzen', 'zusammenlegen', 'entfernen oder weiterleiten'], df='dd.mm.yyyy'),
}


def kalendarz(j):
    d = KAL[j]; wb = Workbook(); wb.remove(wb.active)
    b = wb.create_sheet(d['ark'][1]); tytul(b, d['ark'][1], d['bo'], 10)
    naglowek(b, 4, d['bk'], [6, 40, 32, 16, 22, 11, 13, 11, 10, 10])
    for i in range(41):
        r = 5 + i; dane = list(d['bp']) if i == 0 else [i] + [None] * 9
        dane[8] = f'=IF(COUNT(F{r}:H{r})=3,F{r}*G{r}*H{r},"")'; wiersz(b, r, dane, i == 0, (9,))
    lista(b, 'D5:D45', d['int']); b.freeze_panes = 'C5'; b.auto_filter.ref = 'A4:J45'; druk(b, 4)
    k = wb.create_sheet(d['ark'][2]); tytul(k, d['ark'][2], d['ko'], 13)
    naglowek(k, 4, d['kk'], [9, 20, 38, 30, 15, 15, 28, 24, 14, 17, 14, 14, 14]); r = 5
    for m in (1, 2, 3):
        for t in d['tydz']:
            for pr in ((True, False) if (m, t) == (1, '1') else (False,)):
                dane = (d['kp'] if pr else [m, int(t) if t.isdigit() else t] + [None] * 8) + [None]
                dane += [f'=IF(ISNUMBER(K{r}),K{r}+30,"")', f'=IF(ISNUMBER(K{r}),K{r}+90,"")']
                wiersz(k, r, dane, pr, (12, 13))
                for c in 'KLM': k[f'{c}{r}'].number_format = d['df']
                r += 1
    for _ in range(14):
        wiersz(k, r, [None] * 11 + [f'=IF(ISNUMBER(K{r}),K{r}+30,"")', f'=IF(ISNUMBER(K{r}),K{r}+90,"")'], auto=(12, 13))
        for c in 'KLM': k[f'{c}{r}'].number_format = d['df']
        r += 1
    lista(k, f'E5:E{r-1}', d['int']); lista(k, f'F5:F{r-1}', d['fmt']); lista(k, f'J5:J{r-1}', d['st'])
    k.conditional_formatting.add(f'J5:J{r-1}', CellIsRule(operator='equal', formula=[f'"{d["st"][5]}"'], fill=PatternFill('solid', bgColor='D9EFE0')))
    k.conditional_formatting.add(f'J5:J{r-1}', CellIsRule(operator='equal', formula=[f'"{d["st"][6]}"'], fill=PatternFill('solid', bgColor='FBE3D8')))
    k.freeze_panes = 'D5'; k.auto_filter.ref = f'A4:M{r-1}'; druk(k, 4)
    w = wb.create_sheet(d['ark'][3]); tytul(w, d['ark'][3], d['ro'], 12)
    naglowek(w, 4, d['rk'], [34, 14, 30, 12, 14, 10, 12, 14, 10, 13, 12, 20])
    for r in range(5, 35):
        dane = [None] * 12; dane[5] = f'=IF(N(E{r})>0,D{r}/E{r},"")'; dane[8] = f'=IF(N(H{r})>0,G{r}/H{r},"")'
        wiersz(w, r, dane, auto=(6, 9)); w[f'B{r}'].number_format = d['df']
        for c in 'FI': w[f'{c}{r}'].number_format = '0.0%'
    lista(w, 'L5:L34', d['dec']); w.freeze_panes = 'B5'; druk(w, 4)
    instrukcja(wb, d['ark'][0], d['tyt'], d['kroki'], d['stopka']); wb.properties.creator = 'AI SEO COMPANY'; wb.properties.title = d['tyt']
    wb.save(OUT / d['plik'])


# --- Raport SEO -------------------------------------------------------------------------------
RAP = {
 'en': dict(x='seo-report-template.xlsx', w='seo-report-template.docx', tyt='Monthly SEO report template', ark=['How to use', 'Summary', 'Metrics', 'Work log', 'Links'],
  kroki=['Fill in Metrics first: one column per month, from GA4, Search Console and your Business Profile. The change against last year calculates itself.',
         'Then write Summary on one page: the result against the goal, 3-5 causes with evidence, three tasks for next month and the risks.',
         'Log every task with a date and a page URL in Work log. A name such as "on-page optimization" is not enough.',
         'In Links, enter the linking page, the date and whether the link is still live.', 'Shaded cells contain formulas: do not type over them.'],
  dz='See the Work log sheet.', stopka='Free template by AI SEO COMPANY. Guide, example and the PDF version: www.ai-seo-company.pl/en/tools/seo-report-template',
  dane=['Company and website', 'Report month', 'Prepared by', 'Date delivered'], s1='1. Result against the goal', k1=['Metric', 'This month', 'Goal', 'Same month last year', 'YoY change'],
  m1=['Customer inquiries from Google (form + phone + email)', 'Cost per inquiry', 'Other main result (e.g. revenue, calls)'], z1='The result in three sentences:',
  s2='2. What influenced the result: 3-5 causes with evidence', k2=['#', 'What changed', 'When', 'Pages', 'Evidence'], s3='3. Work done and its effect',
  k3=['Date', 'Type', 'What exactly changed', 'Page (URL)', 'Hours', 'Effect'], s4='4. Plan for next month: the 3 most important tasks', k4=['#', 'Task and what it covers', 'Expected effect', 'How you will know'],
  s5='5. Risks and needs', k5=['Risk or need', 'What is needed and from whom', 'By when'], mo='Count clicks and impressions without brand queries. Replace Month 1-3 with month names.',
  km=['Metric', 'Source', 'Month 1', 'Month 2', 'Month 3', 'Month 3 last year', 'Change YoY'],
  m=[('Customer inquiries from Google, total', 'GA4: key events'), ('of which: form', 'GA4'), ('of which: phone', 'GA4'), ('of which: email', 'GA4'), ('Inquiries that actually arrived', 'inbox, CRM'), ('Cost per inquiry', 'invoices, inbox or CRM'), ('Clicks excluding brand queries', 'Search Console'), ('Impressions excluding brand queries', 'Search Console'), ('Agreed keywords in the top 3 (%)', 'Search Console or a rank tracker'), ('Agreed keywords in the top 10 (%)', 'Search Console or a rank tracker'), ('Business Profile: calls', 'Business Profile: Performance'), ('Business Profile: direction requests', 'Business Profile: Performance'), ('AI answers that name the company (%)', 'fixed set of questions, weekly'), ('Visits from AI chats', 'GA4: session source'), ('New referring domains', 'link list'), ('Key pages not indexed', 'Search Console: Page indexing'), ('LCP on mobile (s)', 'Search Console: Core Web Vitals'), ('INP on mobile (ms)', 'Search Console: Core Web Vitals'), ('CLS on mobile', 'Search Console: Core Web Vitals')],
  typ=['content', 'technical', 'link', 'Business Profile'], ef=['visible', 'not yet'], kl=['Linking page URL', 'Date', 'Target page', 'New domain', 'Link still live'], tn=['yes', 'no'], wo='A dated list of work. For each item name the page and say whether the effect is visible yet.', lo='What counts is quality and the number of new domains linking to key pages.', df='yyyy-mm-dd'),
 'pl': dict(x='wzor-raportu-seo.xlsx', w='wzor-raportu-seo.docx', tyt='Wzór miesięcznego raportu SEO', ark=['Jak korzystać', 'Synteza', 'Metryki', 'Dziennik prac', 'Linki'],
  kroki=['Zacznij od arkusza Metryki: jedna kolumna to jeden miesiąc, dane z GA4, Search Console i Profilu Firmy. Zmiana rok do roku liczy się sama.',
         'Potem wypełnij Syntezę na jednej stronie: wynik względem celu, 3-5 przyczyn z dowodem, trzy zadania na kolejny miesiąc i ryzyka.',
         'W Dzienniku prac wpisz każdą pracę z datą i adresem podstrony. Sama nazwa „optymalizacja on-page” nie wystarczy.',
         'W arkuszu Linki podaj stronę z linkiem, datę i to, czy link nadal działa.', 'Komórki z tłem zawierają formuły: nie wpisuj w nich danych.'],
  dz='Patrz arkusz Dziennik prac.', stopka='Darmowy wzór AI SEO COMPANY. Instrukcja, przykład i wersja PDF: www.ai-seo-company.pl/narzedzia/raport-seo',
  dane=['Firma i adres strony', 'Miesiąc raportu', 'Kto przygotował raport', 'Data przekazania'], s1='1. Wynik względem celu', k1=['Wskaźnik', 'Ten miesiąc', 'Cel', 'Ten sam miesiąc rok temu', 'Zmiana r/r'],
  m1=['Zapytania od klientów z Google (formularz + telefon + e-mail)', 'Koszt jednego zapytania', 'Inny główny wynik (np. przychód, połączenia)'], z1='Wynik w trzech zdaniach:',
  s2='2. Co wpłynęło na wynik: 3-5 przyczyn z dowodem', k2=['Lp.', 'Co się zmieniło', 'Kiedy', 'Podstrony', 'Dowód'], s3='3. Wykonane prace i ich efekt',
  k3=['Data', 'Rodzaj', 'Co dokładnie zmieniono', 'Podstrona (adres)', 'Godziny', 'Efekt'], s4='4. Plan na kolejny miesiąc: 3 najważniejsze zadania', k4=['Lp.', 'Zadanie i czego dotyczy', 'Jaki efekt ma dać', 'Po czym go poznasz'],
  s5='5. Ryzyka i potrzeby', k5=['Ryzyko albo potrzeba', 'Co jest potrzebne i od kogo', 'Do kiedy'], mo='Kliknięcia i wyświetlenia licz bez zapytań o markę. Zamiast „Miesiąc 1-3” wpisz nazwy miesięcy.',
  km=['Metryka', 'Źródło', 'Miesiąc 1', 'Miesiąc 2', 'Miesiąc 3', 'Miesiąc 3 rok temu', 'Zmiana r/r'],
  m=[('Zapytania od klientów z Google, razem', 'GA4: zdarzenia kluczowe'), ('w tym formularz', 'GA4'), ('w tym telefon', 'GA4'), ('w tym e-mail', 'GA4'), ('Zapytania, które naprawdę przyszły', 'skrzynka, CRM'), ('Koszt jednego zapytania', 'faktury, skrzynka lub CRM'), ('Kliknięcia bez zapytań o markę', 'Search Console'), ('Wyświetlenia bez zapytań o markę', 'Search Console'), ('Frazy z listy w TOP 3 (%)', 'Search Console albo tracker pozycji'), ('Frazy z listy w TOP 10 (%)', 'Search Console albo tracker pozycji'), ('Wizytówka: połączenia', 'Profil Firmy: Skuteczność'), ('Wizytówka: wskazówki dojazdu', 'Profil Firmy: Skuteczność'), ('Odpowiedzi AI z nazwą firmy (%)', 'stały zestaw pytań, co tydzień'), ('Wejścia z czatów AI', 'GA4: źródło sesji'), ('Nowe domeny linkujące', 'lista linków'), ('Ważne podstrony poza indeksem', 'Search Console: Indeksowanie stron'), ('LCP na telefonie (s)', 'Search Console: Core Web Vitals'), ('INP na telefonie (ms)', 'Search Console: Core Web Vitals'), ('CLS na telefonie', 'Search Console: Core Web Vitals')],
  typ=['treść', 'technika', 'link', 'wizytówka'], ef=['widać', 'jeszcze nie'], kl=['Adres strony z linkiem', 'Data', 'Podstrona docelowa', 'Nowa domena', 'Link nadal na stronie'], tn=['tak', 'nie'], wo='Lista prac z datami. Przy każdej podaj podstronę i to, czy widać już efekt.', lo='Liczy się jakość i liczba nowych domen linkujących do ważnych podstron.', df='dd.mm.yyyy'),
 'de': dict(x='de/seo-report-vorlage.xlsx', w='de/seo-report-vorlage.docx', tyt='SEO Report Vorlage: Monatsbericht', ark=['Anleitung', 'Zusammenfassung', 'Kennzahlen', 'Arbeitsprotokoll', 'Links'],
  kroki=['Beginnen Sie mit den Kennzahlen: eine Spalte pro Monat, Daten aus GA4, Search Console und Unternehmensprofil. Die Veränderung zum Vorjahr wird berechnet.',
         'Schreiben Sie danach die Zusammenfassung auf einer Seite: Ergebnis zum Ziel, 3-5 Ursachen mit Beleg, drei Aufgaben für den nächsten Monat und Risiken.',
         'Tragen Sie jede Arbeit mit Datum und URL in das Arbeitsprotokoll ein. „On-Page-Optimierung“ allein reicht nicht.',
         'Notieren Sie unter Links die verlinkende Seite, das Datum und ob der Link noch besteht.', 'Hinterlegte Zellen enthalten Formeln und bleiben unverändert.'],
  dz='Siehe Blatt Arbeitsprotokoll.', stopka='Kostenlose Vorlage von AI SEO COMPANY. Anleitung, Beispiel und PDF: www.ai-seo-company.pl/de/tools/seo-report-vorlage',
  dane=['Unternehmen und Website', 'Berichtsmonat', 'Erstellt von', 'Übergabedatum'], s1='1. Ergebnis im Vergleich zum Ziel', k1=['Kennzahl', 'Dieser Monat', 'Ziel', 'Vorjahresmonat', 'Veränderung zum Vorjahr'],
  m1=['Anfragen über Google (Formular + Telefon + E-Mail)', 'Kosten pro Anfrage', 'Weiteres Hauptergebnis (z. B. Umsatz, Anrufe)'], z1='Das Ergebnis in drei Sätzen:',
  s2='2. Was das Ergebnis beeinflusst hat: 3-5 Ursachen mit Beleg', k2=['Nr.', 'Was sich geändert hat', 'Wann', 'Seiten', 'Beleg'], s3='3. Erledigte Arbeiten und Wirkung',
  k3=['Datum', 'Art', 'Was genau geändert wurde', 'Seite (URL)', 'Stunden', 'Wirkung'], s4='4. Plan für den nächsten Monat: die 3 wichtigsten Aufgaben', k4=['Nr.', 'Aufgabe und Umfang', 'Erwartete Wirkung', 'Woran Sie sie erkennen'],
  s5='5. Risiken und Bedarf', k5=['Risiko oder Bedarf', 'Was wird von wem gebraucht', 'Bis wann'], mo='Zählen Sie Klicks und Impressionen ohne Markenanfragen. Ersetzen Sie „Monat 1-3“ durch Monatsnamen.',
  km=['Kennzahl', 'Quelle', 'Monat 1', 'Monat 2', 'Monat 3', 'Monat 3 im Vorjahr', 'Veränderung zum Vorjahr'],
  m=[('Anfragen über Google, gesamt', 'GA4: Schlüsselereignisse'), ('davon Formular', 'GA4'), ('davon Telefon', 'GA4'), ('davon E-Mail', 'GA4'), ('Tatsächlich eingegangene Anfragen', 'Postfach, CRM'), ('Kosten pro Anfrage', 'Rechnungen, Postfach oder CRM'), ('Klicks ohne Markenanfragen', 'Search Console'), ('Impressionen ohne Markenanfragen', 'Search Console'), ('Vereinbarte Keywords in den Top 3 (%)', 'Search Console oder Rank-Tracker'), ('Vereinbarte Keywords in den Top 10 (%)', 'Search Console oder Rank-Tracker'), ('Unternehmensprofil: Anrufe', 'Unternehmensprofil: Leistung'), ('Unternehmensprofil: Routenanfragen', 'Unternehmensprofil: Leistung'), ('KI-Antworten mit Firmennamen (%)', 'fester Fragenkatalog, wöchentlich'), ('Besuche aus KI-Chats', 'GA4: Sitzungsquelle'), ('Neue verweisende Domains', 'Linkliste'), ('Wichtige Seiten nicht im Index', 'Search Console: Seitenindexierung'), ('LCP mobil (s)', 'Search Console: Core Web Vitals'), ('INP mobil (ms)', 'Search Console: Core Web Vitals'), ('CLS mobil', 'Search Console: Core Web Vitals')],
  typ=['Inhalt', 'Technik', 'Link', 'Unternehmensprofil'], ef=['sichtbar', 'noch nicht'], kl=['URL der verlinkenden Seite', 'Datum', 'Zielseite', 'Neue Domain', 'Link noch aktiv'], tn=['ja', 'nein'], wo='Datierte Liste der Arbeiten. Nennen Sie jeweils die Seite und ob die Wirkung schon sichtbar ist.', lo='Entscheidend sind Qualität und die Zahl neuer Domains, die auf wichtige Seiten verlinken.', df='dd.mm.yyyy'),
}


def raport_xlsx(j):
    d = RAP[j]; wb = Workbook(); wb.remove(wb.active)
    s = wb.create_sheet(d['ark'][1]); s.sheet_view.showGridLines = False
    s['A1'] = d['tyt']; s['A1'].font = Font(name='Arial', size=16, bold=True, color=INK)
    for i, w in enumerate([44, 26, 26, 28, 24, 16], 1): s.column_dimensions[L(i)].width = w
    r = 3
    for x in d['dane']: wiersz(s, r, [x, None]); s.merge_cells(start_row=r, start_column=2, end_row=r, end_column=4); r += 1
    def sekcja(t):
        nonlocal r
        r += 1; s.cell(r, 1, t).font = Font(name='Arial', size=13, bold=True, color=POM); r += 1
    sekcja(d['s1']); naglowek(s, r, d['k1']); r += 1
    for x in d['m1']:
        wiersz(s, r, [x, None, None, None, f'=IF(AND(ISNUMBER(B{r}),N(D{r})>0),B{r}/D{r}-1,"")'], auto=(5,)); s[f'E{r}'].number_format = '+0%;-0%;0%'; r += 1
    wiersz(s, r, [d['z1'], None]); s.merge_cells(start_row=r, start_column=2, end_row=r, end_column=5); s.row_dimensions[r].height = 60; r += 1
    for t, k, n in ((d['s2'], d['k2'], 5), (d['s3'], None, 0), (d['s4'], d['k4'], 3), (d['s5'], d['k5'], 4)):
        if k is None:
            sekcja(t); wiersz(s, r, [d['dz']]); s.merge_cells(start_row=r, start_column=1, end_row=r, end_column=4); r += 1; continue
        # Kolumna numeru zostaje tylko w Wordzie: w arkuszu pierwsza kolumna jest szeroka, a wiersze i tak mają numery.
        k = k[1:] if k[0] in ('#', 'Lp.', 'Nr.') else k
        sekcja(t); naglowek(s, r, k); r += 1
        for i in range(n): wiersz(s, r, [None] * len(k)); s.row_dimensions[r].height = 30; r += 1
    s.page_setup.orientation = 'landscape'; s.page_setup.paperSize = 9; s.page_setup.fitToWidth = 1; s.page_setup.fitToHeight = 0; s.sheet_properties.pageSetUpPr.fitToPage = True
    m = wb.create_sheet(d['ark'][2]); tytul(m, d['ark'][2], d['mo'], 7); naglowek(m, 4, d['km'], [44, 36, 14, 14, 14, 18, 16])
    for i, (a, b) in enumerate(d['m']):
        r = 5 + i; wiersz(m, r, [a, b, None, None, None, None, f'=IF(AND(ISNUMBER(E{r}),N(F{r})>0),E{r}/F{r}-1,"")'], auto=(7,)); m[f'G{r}'].number_format = '+0%;-0%;0%'
    m.freeze_panes = 'C5'; druk(m, 4)
    p = wb.create_sheet(d['ark'][3]); tytul(p, d['ark'][3], d['wo'], 6); naglowek(p, 4, d['k3'], [13, 18, 56, 40, 10, 24])
    for r in range(5, 35): wiersz(p, r, [None] * 6); p[f'A{r}'].number_format = d['df']
    lista(p, 'B5:B34', d['typ']); lista(p, 'F5:F34', d['ef']); p.freeze_panes = 'A5'; druk(p, 4)
    l = wb.create_sheet(d['ark'][4]); tytul(l, d['ark'][4], d['lo'], 5); naglowek(l, 4, d['kl'], [52, 14, 40, 14, 18])
    for r in range(5, 35): wiersz(l, r, [None] * 5); l[f'B{r}'].number_format = d['df']
    lista(l, 'D5:E34', d['tn']); l.freeze_panes = 'A5'; druk(l, 4)
    instrukcja(wb, d['ark'][0], d['tyt'], d['kroki'], d['stopka']); wb.properties.creator = 'AI SEO COMPANY'; wb.properties.title = d['tyt']
    wb.save(OUT / d['x'])


# --- Word --------------------------------------------------------------------------------------
def dok(tyt, poziomo=False):
    x = Document(); s = x.sections[0]; s.page_width, s.page_height = Cm(21), Cm(29.7)
    if poziomo: s.orientation = WD_ORIENT.LANDSCAPE; s.page_width, s.page_height = Cm(29.7), Cm(21)
    s.left_margin = s.right_margin = Cm(2); s.top_margin = s.bottom_margin = Cm(1.8)
    st = x.styles['Normal']; st.font.name = 'Arial'; st.font.size = Pt(10); st.element.rPr.rFonts.set(qn('w:eastAsia'), 'Arial')
    for n, roz, kol in (('Title', 22, INK), ('Heading 1', 14, POM), ('Heading 2', 11.5, INK)):
        h = x.styles[n]; h.font.name = 'Arial'; h.font.size = Pt(roz); h.font.bold = True; h.font.color.rgb = RGBColor.from_string(kol)
        rf = h.element.rPr.rFonts
        for a in ('w:asciiTheme', 'w:hAnsiTheme', 'w:eastAsiaTheme', 'w:cstheme'):
            if rf.get(qn(a)) is not None: del rf.attrib[qn(a)]
        rf.set(qn('w:ascii'), 'Arial'); rf.set(qn('w:hAnsi'), 'Arial')
    x.core_properties.author = 'AI SEO COMPANY'; x.core_properties.title = tyt
    x.add_heading(tyt, 0)
    ppr = x.styles['Title'].element.pPr; bd = ppr.find(qn('w:pBdr')) if ppr is not None else None
    if bd is not None: ppr.remove(bd)
    return x


def tab(x, kol, wiersze, szer):
    t = x.add_table(rows=1, cols=len(kol)); t.style = 'Table Grid'; t.autofit = False
    def cel(c, v, b=False, biale=False):
        c.text = ''; p = c.paragraphs[0]; p.paragraph_format.space_after = Pt(1); r = p.add_run('' if v is None else str(v)); r.font.size = Pt(9); r.bold = b
        if biale:
            r.font.color.rgb = RGBColor(255, 255, 255); sh = OxmlElement('w:shd'); sh.set(qn('w:val'), 'clear'); sh.set(qn('w:fill'), INK); c._tc.get_or_add_tcPr().append(sh)
    for i, k in enumerate(kol): cel(t.rows[0].cells[i], k, True, True)
    pr = t.rows[0]._tr.get_or_add_trPr(); h = OxmlElement('w:tblHeader'); h.set(qn('w:val'), 'true'); pr.append(h)
    for w in wiersze:
        rz = t.add_row(); cs = OxmlElement('w:cantSplit'); cs.set(qn('w:val'), 'true'); rz._tr.get_or_add_trPr().append(cs)
        for i, v in enumerate(w): cel(rz.cells[i], v)
        if not any(v for v in w[1:]): rz.height = Cm(0.85)
    for rz in t.rows:
        for i, s in enumerate(szer): rz.cells[i].width = Cm(s)
    for i, s in enumerate(szer): t.columns[i].width = Cm(s)
    x.add_paragraph().paragraph_format.space_after = Pt(2); return t


def raport_docx(j):
    d = RAP[j]; x = dok(d['tyt'])
    tab(x, [d['dane'][0], ''], [[k, ''] for k in d['dane'][1:]], [7, 10])
    x.add_heading(d['s1'], 1); tab(x, d['k1'], [[m, '', '', '', ''] for m in d['m1']], [6.2, 2.7, 2.3, 3, 2.8]); x.add_paragraph(d['z1']); x.add_paragraph('_' * 86)
    for t, k, n, s in ((d['s2'], d['k2'], 4, [1.1, 6, 2.4, 3.5, 4]), (d['s3'], d['k3'], 8, [2.1, 2.3, 5.2, 3.6, 1.6, 2.2]), (d['s4'], d['k4'], 3, [1.1, 6.4, 4.7, 4.8]), (d['s5'], d['k5'], 3, [6, 7.6, 3.4])):
        x.add_heading(t, 1); tab(x, k, [([i + 1] if k[0] in ('#', 'Lp.', 'Nr.') else ['']) + [''] * (len(k) - 1) for i in range(n)], s)
    x.add_heading(d['ark'][2], 1); x.add_paragraph(d['mo']); tab(x, d['km'], [[a, b, '', '', '', '', ''] for a, b in d['m']], [4.6, 3.6, 1.6, 1.6, 1.6, 2, 2])
    x.add_heading(d['ark'][4], 1); tab(x, d['kl'], [[''] * 5 for _ in range(6)], [6, 2, 4.4, 2.1, 2.5]); p = x.add_paragraph(d['stopka']); p.runs[0].font.size = Pt(8.5)
    x.save(OUT / d['w'])


# --- Wzór raportu z audytu (EN) ---------------------------------------------------------------
def reguly():
    t = (ROOT / 'lib/audytPrzykladReguly.js').read_text()
    # Lista w lib/ opisuje przebieg z 18.11.2026 (próg 1,5 s); szablon podaje progi obowiązujące dziś w audycie.
    dzis = {'wolna_odpowiedz': 'Slow server response (over 1 s to the first byte; 0.5-1 s is a notice)'}
    return [(i, k, w, p, dzis.get(i, x)) for i, k, w, p, x in re.findall(r'id: "(\w+)", kat: "(\w+)", waga: "(\w+)", pkt: (\d+), t: "((?:[^"\\]|\\.)*)"', t)]


KAT = {'techniczne': 'Technical', 'tresc': 'Content', 'wydajnosc': 'Performance', 'ai': 'AI readiness'}
WAGA = {'blad': 'Error', 'ostrzezenie': 'Warning', 'uwaga': 'Notice'}
AUD_STOPKA = 'Free template by AI SEO COMPANY, based on the 49 rules of our free audit. Finished example: www.ai-seo-company.pl/en/tools/seo-audit-example'


def audyt_xlsx():
    R = reguly(); assert len(R) == 49; wb = Workbook(); wb.remove(wb.active)
    c = wb.create_sheet('Checklist'); tytul(c, 'Audit checklist', '49 checks from our free SEO audit. Set the status, then add the evidence and the affected URLs. Severity follows our tool; change it if your site needs a different order.', 9)
    naglowek(c, 4, ['#', 'Category', 'Check', 'Severity', 'Status', 'Evidence (measured value)', 'Affected URLs', 'Fix', 'Owner'], [5, 14, 50, 11, 11, 32, 36, 40, 14])
    for i, (_, k, w, _p, t) in enumerate(R):
        wiersz(c, 5 + i, [i + 1, KAT[k], t.replace('\\"', '"'), WAGA[w], None, None, None, None, None])
    o = 4 + len(R); lista(c, f'E5:E{o}', ['Pass', 'Fail', 'N/A']); lista(c, f'D5:D{o}', ['Error', 'Warning', 'Notice'])
    c.conditional_formatting.add(f'E5:E{o}', CellIsRule(operator='equal', formula=['"Fail"'], fill=PatternFill('solid', bgColor='FBD9CC')))
    c.conditional_formatting.add(f'E5:E{o}', CellIsRule(operator='equal', formula=['"Pass"'], fill=PatternFill('solid', bgColor='D9EFE0')))
    c.freeze_panes = 'D5'; c.auto_filter.ref = f'A4:I{o}'; druk(c, 4)
    s = wb.create_sheet('Summary', 0); tytul(s, 'SEO audit report: summary', 'Counts come from the Checklist sheet. Write the three key findings in plain words for a reader who was not in the room.', 6)
    for i, w in enumerate([26, 16, 16, 16, 16, 40], 1): s.column_dimensions[L(i)].width = w
    for i, x in enumerate(['Website', 'Audit date', 'Pages checked', 'Tools and data sources', 'Prepared by']): wiersz(s, 4 + i, [x, None]); s.merge_cells(start_row=4 + i, start_column=2, end_row=4 + i, end_column=6)
    naglowek(s, 10, ['Category', 'Checked', 'Passed', 'Failed', 'Pass rate', 'Comment'])
    for i, k in enumerate(list(KAT.values()) + ['Total']):
        r = 11 + i
        if k == 'Total': f = [f'=SUM({x}11:{x}14)' for x in 'BCD']
        else: f = [f'=COUNTIFS(Checklist!$B$5:$B${o},A{r},Checklist!$E$5:$E${o},"Pass")+COUNTIFS(Checklist!$B$5:$B${o},A{r},Checklist!$E$5:$E${o},"Fail")', f'=COUNTIFS(Checklist!$B$5:$B${o},A{r},Checklist!$E$5:$E${o},"Pass")', f'=COUNTIFS(Checklist!$B$5:$B${o},A{r},Checklist!$E$5:$E${o},"Fail")']
        wiersz(s, r, [k] + f + [f'=IF(B{r}>0,C{r}/B{r},"")', None], auto=(2, 3, 4, 5)); s[f'E{r}'].number_format = '0%'
    naglowek(s, 17, ['Failed by severity', 'Count', '', '', '', ''])
    for i, k in enumerate(WAGA.values()): wiersz(s, 18 + i, [k, f'=COUNTIFS(Checklist!$D$5:$D${o},A{18+i},Checklist!$E$5:$E${o},"Fail")', None, None, None, None], auto=(2,))
    for i, x in enumerate(['Key finding 1', 'Key finding 2', 'Key finding 3', 'What this audit did not check']): wiersz(s, 22 + i, [x, None]); s.merge_cells(start_row=22 + i, start_column=2, end_row=22 + i, end_column=6); s.row_dimensions[22 + i].height = 42
    s.page_setup.orientation = 'landscape'; s.page_setup.paperSize = 9; s.page_setup.fitToWidth = 1; s.page_setup.fitToHeight = 0; s.sheet_properties.pageSetUpPr.fitToPage = True
    p = wb.create_sheet('Fix plan'); tytul(p, 'Fix plan', 'Copy failed checks here. Score = impact x confidence x ease (1-10 each). Work from the highest score down.', 10)
    naglowek(p, 4, ['#', 'Issue', 'Pages', 'Impact (1-10)', 'Confidence (1-10)', 'Ease (1-10)', 'Score', 'Owner', 'Due date', 'Status'], [5, 48, 34, 11, 13, 11, 10, 16, 14, 14])
    for i in range(30):
        r = 5 + i; wiersz(p, r, [i + 1] + [None] * 5 + [f'=IF(COUNT(D{r}:F{r})=3,D{r}*E{r}*F{r},"")', None, None, None], auto=(7,)); p[f'I{r}'].number_format = 'yyyy-mm-dd'
    lista(p, 'J5:J34', ['open', 'in progress', 'done', 'verified']); p.freeze_panes = 'C5'; druk(p, 4)
    instrukcja(wb, 'How to use', 'SEO audit report template', ['Fill in Checklist first. Set each check to Pass, Fail or N/A and paste the measured value as evidence.', 'Summary counts passed and failed checks by category and severity. Add three key findings in plain words.', 'Move failed checks to Fix plan, score them and give each one an owner and a date.', 'Run the audit again after the fixes and set the status to verified only when you have checked the live page.', 'Want the checks filled in for you? Our free audit runs all 49 rules on up to 25 pages: www.ai-seo-company.pl/en/tools/free-seo-audit', 'Shaded cells contain formulas: do not type over them.'], AUD_STOPKA)
    wb.properties.creator = 'AI SEO COMPANY'; wb.properties.title = 'SEO audit report template'; wb.save(OUT / 'seo-audit-report-template.xlsx')


def audyt_docx():
    R = reguly(); x = dok('SEO audit report template')
    x.add_paragraph('Replace the text in brackets. Keep the summary on one page: a reader who was not in the room should know what to do next.')
    tab(x, ['Scope and method', ''], [['Website', '[domain]'], ['Audit date', '[date]'], ['Pages checked', '[number and how they were chosen]'], ['Tools and data sources', '[crawler, PageSpeed Insights, Search Console, GA4]'], ['Prepared by', '[name]']], [5.5, 11.5])
    x.add_heading('1. Summary and score', 1); x.add_paragraph('[Overall score or pass rate, the number of errors, warnings and notices, and the three findings that matter most.]')
    tab(x, ['Category', 'Checked', 'Failed', 'Comment'], [[k, '', '', ''] for k in KAT.values()], [4.5, 2.5, 2.5, 7.5])
    x.add_heading('2. Findings by severity', 1); x.add_paragraph('Errors first, then warnings, then notices. One row per finding, with evidence a developer can check.')
    tab(x, ['Severity', 'Finding', 'Evidence', 'Pages (URL)', 'Fix'], [['Error', '', '', '', ''], ['Error', '', '', '', ''], ['Warning', '', '', '', ''], ['Warning', '', '', '', ''], ['Warning', '', '', '', ''], ['Notice', '', '', '', '']], [2, 4.2, 3.4, 3.4, 4])
    x.add_heading('3. Priorities', 1); tab(x, ['#', 'Task', 'Impact', 'Owner', 'Due date'], [[i, '', '', '', ''] for i in range(1, 7)], [1, 7.4, 2.8, 3, 2.8])
    x.add_heading('4. Change since the last audit', 1); tab(x, ['Category', 'Previous', 'Now', 'Change'], [[k, '', '', ''] for k in KAT.values()], [5.5, 3.8, 3.8, 3.9])
    x.add_heading('5. What this audit did not check', 1); x.add_paragraph('[For example: backlinks, content quality, competitors, pages outside the sample.]')
    x.add_heading('Appendix: 49 checks', 1)
    for k, n in KAT.items():
        W = [r for r in R if r[1] == k]; x.add_heading(f'{n} ({len(W)})', 2); tab(x, ['Check', 'Severity', 'Status'], [[r[4].replace('\\"', '"'), WAGA[r[2]], ''] for r in W], [11.5, 2.7, 2.8])
    p = x.add_paragraph(AUD_STOPKA); p.runs[0].font.size = Pt(8.5); x.save(OUT / 'seo-audit-report-template.docx')
    subprocess.run(['soffice', '--headless', '--convert-to', 'pdf', '--outdir', str(OUT), str(OUT / 'seo-audit-report-template.docx')], check=True, capture_output=True, timeout=120)


if __name__ == '__main__':
    for j in KAL: kalendarz(j)
    for j in RAP: raport_xlsx(j); raport_docx(j)
    audyt_xlsx(); audyt_docx()
    for f in sorted([*OUT.glob('*.xlsx'), *OUT.glob('*.docx'), *(OUT / 'de').glob('*.xlsx'), *(OUT / 'de').glob('*.docx')]): print(f.relative_to(ROOT), f.stat().st_size)
