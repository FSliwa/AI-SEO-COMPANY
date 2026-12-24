// Strony „/bledy-seo/<slug>” (24.12.2026, rozszerzenia airSlate, partia 2): jeden błąd z darmowego audytu = jedna strona.
// Treść: czesc1.js i czesc2.js; dane z próby: statystyki.js. Tylko PL (frazy z wolumenem w seo/frazy-pl.csv).
import { CZESC_1 } from './czesc1.js';
import { CZESC_2 } from './czesc2.js';

export const BLEDY_SEO = [...CZESC_1, ...CZESC_2];

export const bladBySlug = (slug) => BLEDY_SEO.find((b) => b.slug === slug) || null;

// Reguła audytu -> strona o błędzie (linki z raportu błędów i ze strony audytu).
export const BLAD_DLA_REGULY = {
  obrazy_bez_wymiarow: 'obrazy-bez-wymiarow-cls',
  cls: 'obrazy-bez-wymiarow-cls',
  tytul_dlugi: 'meta-title-i-naglowek-h1',
  tytul_krotki: 'meta-title-i-naglowek-h1',
  tytul_duplikat: 'meta-title-i-naglowek-h1',
  brak_tytulu: 'meta-title-i-naglowek-h1',
  brak_h1: 'meta-title-i-naglowek-h1',
  wiele_h1: 'meta-title-i-naglowek-h1',
  brak_opisu: 'meta-description',
  opis_dlugi: 'meta-description',
  opis_duplikat: 'meta-description',
  obrazy_bez_alt: 'tekst-alternatywny-alt',
  wolna_odpowiedz: 'ttfb-wolna-odpowiedz-serwera',
  brak_og: 'open-graph',
  noindex: 'noindex',
  noindex_glowna: 'noindex',
  brak_mapy: 'sitemap-xml',
  mapa_bledne_adresy: 'sitemap-xml',
  kod_bledu: 'blad-404-i-zepsute-linki',
  soft_404: 'blad-404-i-zepsute-linki',
  zepsute_linki: 'blad-404-i-zepsute-linki',
  zepsute_linki_zewnetrzne: 'blad-404-i-zepsute-linki',
  lancuch_przekierowan: 'przekierowanie-301',
  http_bez_przekierowania: 'przekierowanie-301',
  wariant_hosta: 'przekierowanie-301',
};
