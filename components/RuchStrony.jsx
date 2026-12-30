'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/*
 * Ruch, którym steruje użytkownik (30.12.2026, runda 9). Jeden komponent na całą stronę, bez bibliotek:
 * 1. data-w-oknie: element poza ekranem dostaje „czeka”, a po wejściu w okno „tak” (raz). Stan początkowy
 *    w CSS zależy od „czeka”, więc bez JS, dla robotów i na pierwszym ekranie treść jest od razu gotowa.
 * 2. data-wskaznik: położenie myszy nad elementem jako --wx i --wy (od -1 do 1), wygładzone. CSS przesuwa
 *    nimi warstwy (transform). Tylko mysz, nigdy dotyk.
 * Przy „ogranicz ruch” nie robi nic.
 */
export default function RuchStrony() {
  const sciezka = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver((wpisy) => {
      for (const w of wpisy) {
        if (!w.isIntersecting) continue;
        w.target.setAttribute('data-w-oknie', 'tak');
        obs.unobserve(w.target);
      }
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
    const widziane = new WeakSet();
    const szukaj = () => {
      const wys = window.innerHeight;
      document.querySelectorAll('[data-w-oknie=""]').forEach((el) => {
        if (widziane.has(el)) return;
        widziane.add(el);
        // To, co już widać, zostaje bez zmian: treść nie znika po to, żeby się pojawić.
        if (el.getBoundingClientRect().top < wys) { el.setAttribute('data-w-oknie', 'tak'); return; }
        el.setAttribute('data-w-oknie', 'czeka');
        obs.observe(el);
      });
    };
    szukaj();
    let zegar = 0;
    const zmiany = new MutationObserver(() => { if (!zegar) zegar = setTimeout(() => { zegar = 0; szukaj(); }, 200); });
    zmiany.observe(document.body, { childList: true, subtree: true });
    return () => { clearTimeout(zegar); zmiany.disconnect(); obs.disconnect(); };
  }, [sciezka]);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return undefined;
    let el = null; let cel = [0, 0]; let jest = [0, 0]; let ramka = 0;
    const krok = () => {
      ramka = 0;
      if (!el) return;
      jest = jest.map((v, i) => v + (cel[i] - v) * 0.12);
      const koniec = Math.abs(cel[0] - jest[0]) + Math.abs(cel[1] - jest[1]) < 0.004;
      if (koniec) jest = [...cel];
      el.style.setProperty('--wx', jest[0].toFixed(3));
      el.style.setProperty('--wy', jest[1].toFixed(3));
      if (!koniec) ramka = requestAnimationFrame(krok);
    };
    const ruch = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const nowy = e.target instanceof Element ? e.target.closest('[data-wskaznik]') : null;
      if (nowy && nowy !== el) {
        if (el) { el.style.setProperty('--wx', '0'); el.style.setProperty('--wy', '0'); }
        el = nowy; jest = [0, 0];
      }
      if (!el) return;
      if (nowy) {
        const r = el.getBoundingClientRect();
        cel = [((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1];
      } else cel = [0, 0];
      if (!ramka) ramka = requestAnimationFrame(krok);
    };
    window.addEventListener('pointermove', ruch, { passive: true });
    return () => { window.removeEventListener('pointermove', ruch); cancelAnimationFrame(ramka); };
  }, [sciezka]);

  return null;
}
