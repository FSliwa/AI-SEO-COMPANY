'use client';

// Tabele w artykułach na telefonie. Artykuły mają zwykłe <table> bez podpisów kolumn, więc
// po załadowaniu dopisujemy to, czego potrzebuje wzorzec kart (.tabela-karty w app/wyglad.css):
// klasę, nazwę kolumny przy odpowiedzi i role ARIA (display: grid odbiera tabeli semantykę).
// Treść komórek się nie zmienia. Bez JavaScriptu tabela przewija się w swoim kontenerze.
// - od 4 do 6 kolumn: karty (obok siebie słowa łamały się po 2-3 litery),
// - 3 kolumny: karty tylko przy długich odpowiedziach,
// - od 7 kolumn: zostaje przewijanie z przyklejoną pierwszą kolumną.

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { naCalaSzerokosc } from '@/lib/tekstWezla';

const tekst = (el) => el.textContent.trim();

function przygotuj(tabela) {
  if (tabela.classList.contains('tabela-karty') || tabela.closest('.tabela-karty')) return;
  const naglowki = tabela.tHead?.rows.length === 1 ? [...tabela.tHead.rows[0].cells] : null;
  if (!naglowki || naglowki.length < 3 || tabela.querySelector('[colspan], [rowspan]')) return;
  const wiersze = [...tabela.tBodies].flatMap((b) => [...b.rows]);
  if (!wiersze.length || wiersze.some((w) => w.cells.length !== naglowki.length)) return;

  if (naglowki.length > 6) { tabela.classList.add('tabela-szeroka'); return; }
  const najdluzsza = Math.max(...wiersze.flatMap((w) => [...w.cells].slice(1).map((k) => tekst(k).length)));
  // Do 420 px trzy kolumny łamią słowa w środku („Pierw-sze”), więc tabela też staje się kartami.
      const prog = window.matchMedia('(max-width: 26.25em)').matches ? 24 : 80;
      if (naglowki.length === 3 && najdluzsza <= prog) return;

  tabela.setAttribute('role', 'table');
  [tabela.tHead, ...tabela.tBodies].forEach((g) => g.setAttribute('role', 'rowgroup'));
  tabela.tHead.rows[0].setAttribute('role', 'row');
  naglowki.forEach((n) => n.setAttribute('role', 'columnheader'));
  wiersze.forEach((w) => {
    w.setAttribute('role', 'row');
    const cale = naCalaSzerokosc([...w.cells].slice(1).map((k) => tekst(k).length));
    [...w.cells].forEach((k, i) => {
      k.setAttribute('role', i ? 'cell' : 'rowheader');
      if (!i) { k.classList.add('karta-tytul'); return; }
      k.dataset.kolumna = tekst(naglowki[i]);
      if (cale[i - 1]) k.dataset.dlugie = '';
      if (/[<>{}]/.test(tekst(k))) k.classList.add('komorka-kod');
    });
  });
  if (tabela.caption && getComputedStyle(tabela.caption).captionSide === 'bottom') tabela.classList.add('podpis-na-dole');
  tabela.classList.add('tabela-karty');
}

export default function TabeleArtykulu() {
  const sciezka = usePathname();
  useEffect(() => {
    document.querySelectorAll('.article-content table').forEach(przygotuj);
  }, [sciezka]);
  return null;
}
