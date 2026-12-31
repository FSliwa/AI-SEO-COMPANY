'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/*
 * Drobna typografia po stronie przegladarki (7.11.2026, QA wygladu):
 *
 * 1. Sierotki: jednoliterowe "i, w, z, a, o, u" nie zostaja na koncu wiersza -
 *    spacje po nich zamieniamy w wezlach tekstowych na twarda spacje. Tekst
 *    w HTML z serwera sie nie zmienia (robot i strazink fraz widza to samo),
 *    zmienia sie tylko lamanie wierszy na ekranie.
 *    Tak samo kwoty i liczby: "1 900 zł", "24 h", "590 €" nie łamią się w środku (wszystkie języki).
 *    W nagłówkach słowo z łącznikiem („full-service”, „Keyword-Recherche”) nie dzieli się na dwa wiersze: po łączniku dochodzi
 *    niewidoczny znak U+2060. Gdy słowo nie mieści się w szerokości nagłówka, zostaje po staremu. Liczone od nowa po zmianie
 *    szerokości okna i dopiero po wczytaniu kroju pisma.
 *    Ostatnie dwa słowa nagłówka i akapitu trzymają się razem, żeby w ostatnim wierszu nie stało jedno słowo (nagrania 1 i 32).
 * 2. Kropka akcentu (::after w app/wyglad.css) nie jest doklejana do
 *    naglowkow, ktore koncza sie juz znakiem interpunkcyjnym ("?", "!", ".").
 *
 * React nie nadpisuje zmienionych wezlow, bo przy kolejnych renderach porownuje
 * wlasne wartosci, nie DOM - a teksty sie nie zmieniaja.
 */
const POMIN = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'SVG', 'NOSCRIPT']);
const SIEROTKA = /(^|[\s(„"])([aiouwzAIOUWZ]) +/g;
// Zakres liczb („ocena 1-100”, „3-5 dni”) nie dzieli się po łączniku.
const ZAKRES = /(\d)-(?=\d)/g;
// „TOP 3” to jedno słowo.
const TOP = /\bTOP (?=\d)/g;
const KWOTA = /(\d) (?=\d{3}(?!\d)|(?:zł|PLN|EUR|€|h|tys)(?![\p{L}\d]))/gu;

// Na pierwszym ekranie zmiana zostaje tylko wtedy, gdy blok ma tyle samo wierszy: dodatkowy wiersz przesuwałby treść w oczach.
const pierwszyEkran = (el) => { const r = el.getBoundingClientRect(); return r.top + window.scrollY < window.innerHeight && r.height > 0; };
function bezSkoku(wezel, nowy) {
  let blok = wezel.parentElement;
  while (blok && !blok.clientHeight && blok.parentElement) blok = blok.parentElement;
  const stary = wezel.nodeValue;
  const pilnuj = blok && pierwszyEkran(blok);
  const h = pilnuj ? blok.offsetHeight : 0;
  wezel.nodeValue = nowy;
  if (pilnuj && blok.offsetHeight !== h) { wezel.nodeValue = stary; return false; }
  return true;
}

function sierotki(korzen, polski) {
  const chodzik = document.createTreeWalker(korzen, NodeFilter.SHOW_TEXT, {
    acceptNode(w) {
      for (let r = w.parentElement; r && r !== korzen; r = r.parentElement) {
        if (POMIN.has(r.tagName.toUpperCase())) return NodeFilter.FILTER_REJECT;
        if (r.classList && r.classList.contains('hero')) return NodeFilter.FILTER_REJECT;
      }
      return (polski && / [aiouwzAIOUWZ] |^[aiouwzAIOUWZ] /.test(w.nodeValue)) || /\d( (\d|zł|PLN|EUR|€|h|tys)|-\d)|TOP \d/.test(w.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    },
  });
  const wezly = [];
  while (chodzik.nextNode()) wezly.push(chodzik.currentNode);
  for (const w of wezly) {
    const bezSierot = !polski ? w.nodeValue : w.nodeValue.replace(SIEROTKA, '$1$2 ').replace(SIEROTKA, '$1$2 ');
    const nowy = bezSierot.replace(KWOTA, '$1\u00a0').replace(ZAKRES, '$1-\u2060').replace(TOP, 'TOP\u00a0');
    if (nowy !== w.nodeValue) bezSkoku(w, nowy);
  }
}

// Zmiana w węźle tekstowym nagłówka zostaje tylko wtedy, gdy sklejony fragment mieści się w jednym wierszu i w szerokości nagłówka.
// Gwiazdka przed łącznikiem: słowo bywa podzielone między węzły („49-<span>Punkte</span>-Rastermessung”).
const LACZNIK = /(?:\S|\uFEFF)*-(?:\S|\uFEFF)+/g;
let cofnij = [];

function wJednymWierszu(wezel, od, doo, h, prawa) {
  const r = document.createRange();
  r.setStart(wezel, od);
  r.setEnd(wezel, doo);
  const p = [...r.getClientRects()].filter((x) => x.width > 0);
  if (!p.length) return true;
  // Prawa krawędź sprzed zmiany: długie sklejone słowo potrafi rozepchnąć kolumnę siatki, a wtedy „mieści się” zawsze.
  return h.getBoundingClientRect().right <= prawa && p.every((x) => Math.abs(x.top - p[0].top) < 6 && x.right <= prawa);
}

function sprobuj(wezel, od, doo, nowyFragment, h) {
  const stary = wezel.nodeValue;
  const prawa = h ? h.getBoundingClientRect().right + 1 : 0;
  const nowy = stary.slice(0, od) + nowyFragment + stary.slice(doo);
  if (h) wezel.nodeValue = nowy; else if (!bezSkoku(wezel, nowy)) return false;
  if (h && !wJednymWierszu(wezel, od, od + nowyFragment.length, h, prawa)) { wezel.nodeValue = stary; return false; }
  cofnij.push(() => { if (wezel.nodeValue.includes(nowyFragment)) wezel.nodeValue = wezel.nodeValue.replace(nowyFragment, stary.slice(od, doo)); });
  return true;
}

const wezlyTekstu = (el) => {
  const chodzik = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const o = [];
  while (chodzik.nextNode()) if (chodzik.currentNode.nodeValue.trim() && !chodzik.currentNode.parentElement.closest('code, pre, .ukryte')) o.push(chodzik.currentNode);
  return o;
};

/* Słowo z łącznikiem w nagłówku stoi w jednym wierszu: znak U+2060 po każdym łączniku. */
function laczniki(h) {
  if (!h.textContent.includes('-')) return;
  for (const w of wezlyTekstu(h)) {
    // Od końca, żeby wcześniejsze pozycje się nie przesuwały.
    for (const m of [...w.nodeValue.matchAll(LACZNIK)].reverse()) {
      const nowe = m[0].replace(/-\u2060*(?=.)/g, '-\u2060');
      if (nowe !== m[0]) sprobuj(w, m.index, m.index + m[0].length, nowe, h);
    }
  }
}

/* Ostatnie dwa słowa razem. W akapicie bez pomiaru, bo krótka para zawsze mieści się w kolumnie. */
function ostatnieSlowa(el, h) {
  const wezly = wezlyTekstu(el);
  let w = wezly.pop();
  // Sama kropka po odnośniku nie jest słowem: para siedzi w węźle przed nią.
  if (w && wezly.length && /^[.,;:!?)\]”"]+$/.test(w.nodeValue.trim())) w = wezly.pop();
  const m = w && w.nodeValue.match(/(\S+) (\S+)\s*$/);
  // Akapit bez pomiaru, więc para musi się zmieścić z zapasem (0,62 stopnia pisma na znak).
  // Napis bywa w węższej kolumnie niż cały element listy, więc liczy się najbliższy rodzic, który ma szerokość.
  let kolumna = w?.parentElement;
  while (kolumna && !kolumna.clientWidth && kolumna !== el) kolumna = kolumna.parentElement;
  if (!m || (!h && (m[0].length > 30 || m[0].length * parseFloat(getComputedStyle(w.parentElement).fontSize) * 0.62 > (kolumna?.clientWidth || el.clientWidth) - 12))) return;
  const para = m[0].replace(' ', '\u00a0');
  // „KI-Antworten sichtbar.”: w krótkiej parze łącznik też nie dzieli, inaczej w ostatnim wierszu stoi pół słowa i słowo.
  sprobuj(w, m.index, m.index + m[0].length, h || para.length > 26 ? para : para.replace(/-\u2060*(?=.)/g, '-\u2060'), h);
}

/* Gdy para nie mieści się w wierszu i w ostatnim zostaje jedno słowo albo słowo się dzieli, nagłówek poza pierwszym
   ekranem bierze mniejszy stopień ze skali. H1 dostaje go z serwera (klasy h-dlugi, h-dlugi-tel), tu tylko najdłuższe. */
function wadaWierszy(h) {
  const r = document.createRange();
  const wiersze = new Map();
  let dzieli = false;
  for (const w of wezlyTekstu(h)) {
    for (const m of w.nodeValue.matchAll(/[^\s\u00a0]+/g)) {
      r.setStart(w, m.index);
      r.setEnd(w, m.index + m[0].length);
      const p = [...r.getClientRects()].filter((x) => x.width > 0);
      if (!p.length) continue;
      if (Math.abs(p[0].top - p[p.length - 1].top) > 6) dzieli = true;
      const y = Math.round(p[0].top / 8);
      wiersze.set(y, (wiersze.get(y) || 0) + 1);
    }
  }
  const l = [...wiersze.values()];
  return dzieli || (l.length > 1 && l[l.length - 1] === 1);
}
function zmniejsz(h) {
  if ((pierwszyEkran(h) && !h.classList.contains('h-dlugi') && !h.classList.contains('h-dlugi-tel')) || !wadaWierszy(h)) return;
  const korzen = getComputedStyle(document.documentElement);
  const px = (z) => { const v = korzen.getPropertyValue(z).trim(); return v.endsWith('rem') ? parseFloat(v) * 16 : parseFloat(v); };
  const teraz = parseFloat(getComputedStyle(h).fontSize);
  const prawa = h.getBoundingClientRect().right + 1;
  const telefon = window.innerWidth < 700;
  // Najwyżej jeden stopień w dół: H1 wielkości tekstu psuje stronę bardziej niż jedno długie słowo w ostatnim wierszu.
  const nizsze = [['--t-h2', telefon ? 30 : 48], ['--t-h3', telefon ? 26 : 32], ['--t-h4', px('--t-h4')], ['--t-wstep', px('--t-wstep')]].filter((x) => x[1] < teraz - 1);
  // Przy każdym stopniu najpierw z dzieleniem słów, potem bez niego: bardzo długie słowo z łącznikiem („49-Punkte-Kartenraster”)
  // przeglądarka dzieliłaby, choć mieści się w wierszu.
  for (const zmienna of [null, ...nizsze.slice(0, 1).map((x) => x[0])]) {
    if (zmienna) h.style.setProperty('font-size', `var(${zmienna})`, 'important');
    for (const dzielenie of [null, 'manual']) {
      if (dzielenie) h.style.setProperty('hyphens', dzielenie, 'important');
      laczniki(h);
      ostatnieSlowa(h, h);
      if (!wadaWierszy(h) && h.getBoundingClientRect().right <= prawa) { cofnij.push(() => { h.style.removeProperty('font-size'); h.style.removeProperty('hyphens'); }); return; }
      h.style.removeProperty('hyphens');
    }
  }
  h.style.removeProperty('font-size');
}

function sklej() {
  cofnij.reverse().forEach((f) => f());
  cofnij = [];
  document.querySelectorAll('main :is(h1, h2, h3, h4)').forEach((h) => {
    if (!h.clientWidth) return;
    laczniki(h);
    if (h.innerText.trim().split(/\s+/).length > 2) ostatnieSlowa(h, h);
    zmniejsz(h);
  });
  document.querySelectorAll('main :is(p, li, dd, figcaption), footer p').forEach((a) => {
    if (a.clientWidth > 200 && a.childElementCount < 6 && a.textContent.length > 40 && !a.querySelector('p, ul, ol, table, div')) ostatnieSlowa(a);
  });
}

function kropki() {
  document.querySelectorAll('.section-header h2, .faq-apple-tytul, .portfolio-title, .w-kropka').forEach((h) => {
    if (/[?!.:…]\s*$/.test(h.textContent || '')) h.classList.add('bez-kropki');
  });
}

export default function Typografia() {
  const sciezka = usePathname();
  useEffect(() => {
    kropki();
    const start = () => {
      // Sierotki to reguła polska (a, i, o, u, w, z) - wyłączona dla EN i DE; kwoty we wszystkich językach.
      const polski = document.documentElement.lang === 'pl';
      document.querySelectorAll('main, footer').forEach((k) => sierotki(k, polski));
      document.fonts.ready.then(sklej);
    };
    const id = 'requestIdleCallback' in window ? window.requestIdleCallback(start, { timeout: 1500 }) : window.setTimeout(start, 300);
    let szer = window.innerWidth;
    let zegar;
    const poZmianie = () => {
      if (window.innerWidth === szer) return;
      szer = window.innerWidth;
      clearTimeout(zegar);
      zegar = setTimeout(sklej, 200);
    };
    window.addEventListener('resize', poZmianie);
    return () => {
      if ('cancelIdleCallback' in window) window.cancelIdleCallback(id); else clearTimeout(id);
      clearTimeout(zegar);
      window.removeEventListener('resize', poZmianie);
      cofnij = [];
    };
  }, [sciezka]);
  return null;
}
