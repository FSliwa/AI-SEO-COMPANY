// Migawka statystyk błędów z darmowego audytu (panel /api/narzedzia/statystyki-audytow), odczyt 24.12.2026.
// Jedna domena = jeden najnowszy audyt. Te same dane na żywo pokazuje /raport-bledow-seo-w-polsce, dlatego
// strony /bledy-seo/* podają datę odczytu. Odświeżenie: podmienić ten plik i datę ODCZYT.
export const PROBA = { domen: 156, od: '2026-11-12', do: '2026-12-17', odczyt: '2026-12-24' };

export const REGULY = {
  obrazy_bez_wymiarow: { odsetek: 82.7, domen: 129, tytul: "Obrazy bez wymiarów (width i height)" },
  tytul_dlugi: { odsetek: 65.4, domen: 102, tytul: "Długi tytuł (ponad 60 znaków, praktyczna granica widoczności)" },
  brak_llms: { odsetek: 58.3, domen: 91, tytul: "Brak pliku llms.txt" },
  wolna_odpowiedz: { odsetek: 58.3, domen: 91, tytul: "Serwer odpowiada wolniej niż próg audytu (0,5 s do pierwszego bajtu, pomiar z Frankfurtu)" },
  brak_opisu: { odsetek: 44.9, domen: 70, tytul: "Brak opisu meta (meta description)" },
  opis_dlugi: { odsetek: 44.2, domen: 69, tytul: "Długi opis meta (ponad 160 znaków, praktyczna granica widoczności)" },
  brak_h1: { odsetek: 42.9, domen: 67, tytul: "Brak nagłówka H1" },
  obrazy_bez_alt: { odsetek: 38.5, domen: 60, tytul: "Obrazy bez tekstu alternatywnego (alt)" },
  brak_danych_organizacji: { odsetek: 34.6, domen: 54, tytul: "Brak danych strukturalnych firmy (Organization / LocalBusiness)" },
  ciezki_html: { odsetek: 32.7, domen: 51, tytul: "Duży dokument HTML (ponad 500 KB)" },
  tytul_krotki: { odsetek: 29.5, domen: 46, tytul: "Za krótki tytuł (poniżej 20 znaków)" },
  brak_canonical: { odsetek: 28.8, domen: 45, tytul: "Brak adresu kanonicznego" },
  brak_og: { odsetek: 25.6, domen: 40, tytul: "Brak znaczników Open Graph" },
  noindex: { odsetek: 17.9, domen: 28, tytul: "Podstrony wyłączone z indeksu (noindex)" },
  wiele_h1: { odsetek: 16, domen: 25, tytul: "Kilka nagłówków H1 na stronie" },
  lancuch_przekierowan: { odsetek: 14.7, domen: 23, tytul: "Łańcuchy przekierowań" },
  mapa_bledne_adresy: { odsetek: 14.1, domen: 22, tytul: "Mapa strony zawiera adresy, które nie powinny być indeksowane" },
  brak_mapy: { odsetek: 13.5, domen: 21, tytul: "Brak mapy strony (sitemap.xml)" },
  malo_tresci: { odsetek: 12.8, domen: 20, tytul: "Mało tekstu w kodzie HTML (poniżej 250 słów)" },
  tytul_duplikat: { odsetek: 12.2, domen: 19, tytul: "Powtórzone tytuły na kilku podstronach" },
  opis_duplikat: { odsetek: 10.9, domen: 17, tytul: "Powtórzone opisy meta" },
  brak_hreflang_podstrony: { odsetek: 9.6, domen: 15, tytul: "Podstrony bez hreflang w witrynie wielojęzycznej" },
  brak_hreflang: { odsetek: 7.7, domen: 12, tytul: "Wersje językowe bez znaczników hreflang" },
  soft_404: { odsetek: 7.1, domen: 11, tytul: "Nieistniejące adresy zwracają stronę z kodem 200 (soft 404)" },
  hreflang_bledy: { odsetek: 6.4, domen: 10, tytul: "Błędy w znacznikach hreflang" },
  wariant_hosta: { odsetek: 6.4, domen: 10, tytul: "Wersje z www i bez www nie prowadzą do jednego adresu" },
  bledny_json_ld: { odsetek: 5.8, domen: 9, tytul: "Błędne dane strukturalne (JSON-LD)" },
  brak_lang: { odsetek: 5.8, domen: 9, tytul: "Brak atrybutu lang w <html>" },
  tresc_tylko_js: { odsetek: 5.1, domen: 8, tytul: "Treść niewidoczna bez JavaScriptu (poniżej 50 słów w HTML)" },
  kod_bledu: { odsetek: 4.5, domen: 7, tytul: "Podstrony zwracają błąd (4xx/5xx)" },
  llms_bez_linkow: { odsetek: 4.5, domen: 7, tytul: "Plik llms.txt bez linków do podstron" },
  obrazy_niezoptymalizowane: { odsetek: 4.5, domen: 7, tytul: "Obrazy do optymalizacji (ponad 150 KB do oszczędzenia)" },
  brak_viewport: { odsetek: 3.8, domen: 6, tytul: "Strona nie jest przystosowana do telefonów (brak meta viewport)" },
  brak_robots: { odsetek: 3.2, domen: 5, tytul: "Brak pliku robots.txt" },
  http_bez_przekierowania: { odsetek: 3.2, domen: 5, tytul: "Wersja http:// nie przekierowuje na https://" },
  zepsute_linki: { odsetek: 3.2, domen: 5, tytul: "Zepsute linki wewnętrzne" },
  brak_tytulu: { odsetek: 2.6, domen: 4, tytul: "Brak tytułu strony (title)" },
  zepsute_linki_zewnetrzne: { odsetek: 2.6, domen: 4, tytul: "Niedziałające linki zewnętrzne" },
  mieszana_tresc: { odsetek: 1.9, domen: 3, tytul: "Zasoby ładowane przez http:// na stronie https://" },
  waga_strony: { odsetek: 1.9, domen: 3, tytul: "Strona główna jest ciężka (ponad 3 MB)" },
  boty_ai_zablokowane: { odsetek: 1.3, domen: 2, tytul: "robots.txt blokuje boty wyszukiwania AI" },
  cls: { odsetek: 1.3, domen: 2, tytul: "Układ przeskakuje albo wolno reaguje (CLS ponad 0,1 lub INP ponad 200 ms)" },
  psi_slaba: { odsetek: 1.3, domen: 2, tytul: "Niska wydajność na telefonie (PageSpeed poniżej 50)" },
  psi_srednia: { odsetek: 1.3, domen: 2, tytul: "Wydajność na telefonie do poprawy (PageSpeed 50-89)" },
  waga_strony_krytyczna: { odsetek: 1.3, domen: 2, tytul: "Strona główna jest bardzo ciężka (ponad 5 MB)" },
  brak_https: { odsetek: 0.6, domen: 1, tytul: "Strona nie działa na HTTPS" },
  lcp: { odsetek: 0, domen: 0, tytul: "Największy element ładuje się za długo (LCP ponad 2,5 s)" },
  noindex_glowna: { odsetek: 0, domen: 0, tytul: "Strona główna wyłączona z indeksu (noindex)" },
  robots_blokuje_wszystko: { odsetek: 0, domen: 0, tytul: "robots.txt blokuje Googlebota (albo wszystkie boty) na całej stronie" },
};

/** '82,7%' */
export const procent = (id) => `${String(REGULY[id].odsetek.toFixed(1)).replace('.', ',')}%`;
/** '129 ze 156 domen' */
export const zDomen = (id) => `${REGULY[id].domen} ze ${PROBA.domen} domen`;
