// Figura (components/Figura.jsx) dobrana do tematu artykułu po adresie. Pierwsze trafienie wygrywa.
const TEMATY = [
  [/landing|webflow|wordpress|stron/, 'okno'],
  [/ai-mode|chatgpt|geo|llm|-ai-|ai-overviews/, 'rozmowa'],
  [/cennik|koszt|kosztuje|umow|cena|price|cost/, 'umowa'],
  [/ads|agencja|agency|konkurenc/, 'cel'],
  [/audyt|audit|checklist|bledy/, 'lista'],
  [/web-vitals|szybko|lcp|inp/, 'predkosc'],
  [/opini|review|lokaln|local|mapy|wizytow/, 'mapa'],
  [/link/, 'linki'],
  [/wynik|results|jak-dlugo|how-long/, 'wzrost'],
  [/gtm|ga4|lead|zapytan/, 'zapytania'],
  [/slow|fraz|keyword|tag|canonical|indeks/, 'lupa'],
];

export const figuraWpisu = (slug) => (TEMATY.find(([r]) => r.test(slug)) || [0, 'tekst'])[1];
