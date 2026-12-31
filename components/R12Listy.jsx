'use client';

// Listy w artykułach: rozpoznaje punkty zaczynające się od pogrubionego hasła (układ „hasło | opis”)
// i raz rysuje oś kroków, gdy punkt wchodzi w okno. Słów nie zmienia; bez JavaScriptu listy są zwykłe.
import { useEffect } from 'react';

const POZA = '.toc, .blog-powiazane, .zrodla-sekcja, .strefa-nowa, .de-dalej, .r12-metryki';

export default function R12Listy() {
  useEffect(() => {
    const listy = [...document.querySelectorAll('main .article-content :is(ul, ol)')].filter((l) => !l.closest(POZA));
    for (const lista of listy) {
      const hasla = [...lista.children].map((li) => {
        const pierwszy = [...li.childNodes].find((n) => n.nodeType !== 3 || n.textContent.trim());
        if (pierwszy?.nodeName !== 'STRONG') return false;
        const dalej = pierwszy.nextSibling;
        const tekst = dalej?.nodeType === 3 ? dalej.textContent : '';
        const znak = tekst.match(/^\s*[:\u2013-]\s*/);
        if (!/[:.?!]$/.test(pierwszy.textContent.trim()) && !znak) return false;
        // Dwukropek za pogrubieniem zostaje w tekście, ale nie zaczyna opisu.
        if (znak && !li.querySelector(':scope > .r12-poza')) {
          dalej.splitText(znak[0].length);
          const s = document.createElement('span');
          s.className = 'r12-poza';
          dalej.replaceWith(s);
          s.append(dalej);
        }
        li.dataset.haslo = '';
        return true;
      });
      if (hasla.length && hasla.every(Boolean)) lista.dataset.lista = 'hasla';
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const obs = new IntersectionObserver((wpisy) => {
      for (const w of wpisy) {
        if (!w.isIntersecting) continue;
        w.target.dataset.rys = 'tak';
        obs.unobserve(w.target);
      }
    }, { rootMargin: '0px 0px -12% 0px' });
    const punkty = listy.filter((l) => l.tagName === 'OL').flatMap((l) => [...l.children]);
    for (const li of punkty) {
      if (li.getBoundingClientRect().top < window.innerHeight) continue;
      li.dataset.rys = 'czeka';
      obs.observe(li);
    }
    return () => { obs.disconnect(); punkty.forEach((li) => delete li.dataset.rys); };
  }, []);
  return null;
}
