'use client';

import { useEffect } from 'react';

// Płaska głębia w hero: karta „połączenie przychodzące” odsuwa się o kilkanaście pikseli od kursora (hero.css, --gx i --gy).
// Tylko mysz, bez 3D; przy „ogranicz ruch” nic się nie dzieje.
export default function Glebia({ cel }) {
  useEffect(() => {
    const el = document.getElementById(cel);
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return undefined;
    let id = 0;
    const ruch = (e) => {
      cancelAnimationFrame(id);
      id = requestAnimationFrame(() => {
        el.style.setProperty('--gx', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        el.style.setProperty('--gy', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    };
    el.addEventListener('pointermove', ruch, { passive: true });
    return () => { el.removeEventListener('pointermove', ruch); cancelAnimationFrame(id); };
  }, [cel]);
  return null;
}
