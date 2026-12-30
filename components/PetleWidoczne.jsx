'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/*
 * Animacje w petli (chmury, mgla, unoszace sie warstwy panelu, fale anteny,
 * poziomice) graja tylko, gdy ich sekcja jest na ekranie (7.11.2026).
 * Sekcja z atrybutem data-petla dostaje data-petla="w" albo "poza";
 * app/wyglad.css pauzuje animacje w sekcjach "poza". Bez JS atrybut zostaje
 * pusty i animacje po prostu graja (lub nie graja przy ograniczonym ruchu).
 * Od 30.12.2026 warstwy z petla poza oznaczona sekcja dostaja atrybut tutaj,
 * a elementy dodane po zmianie sciezki tez sa obserwowane.
 */
const WARSTWY = '.chmury-dryf, .mgla-dryf, .hero-mgla-chmury, .styk-mgla, .tlo-gory, .panel-showcase, .pricing, .realizacje-pas';
// Te animuja sie same, a pauza dziala na potomkach i pseudoelementach, wiec znacznik idzie na rodzica.
const SAME = '.pricing-featured-badge, .panel-warstwa-plyta';

export default function PetleWidoczne() {
  const sciezka = usePathname();
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const obserwator = new IntersectionObserver((wpisy) => {
      for (const w of wpisy) w.target.setAttribute('data-petla', w.isIntersecting ? 'w' : 'poza');
    }, { rootMargin: '300px 0px' }); // 300 px (18.11.2026): warstwy chmur wystaja do ok. 190 px poza sekcje
    const widziane = new WeakSet();
    const oznacz = (el) => { if (el && !el.closest('[data-petla]')) el.setAttribute('data-petla', ''); };
    const szukaj = () => {
      document.querySelectorAll(WARSTWY).forEach(oznacz);
      document.querySelectorAll(SAME).forEach((el) => oznacz(el.parentElement));
      document.querySelectorAll('[data-petla]').forEach((el) => {
        if (widziane.has(el)) return;
        widziane.add(el);
        obserwator.observe(el);
      });
    };
    szukaj();
    let timer = 0;
    const zmiany = typeof MutationObserver === 'undefined' ? null : new MutationObserver(() => {
      if (!timer) timer = setTimeout(() => { timer = 0; szukaj(); }, 300);
    });
    zmiany?.observe(document.body, { childList: true, subtree: true });
    return () => {
      clearTimeout(timer);
      zmiany?.disconnect();
      obserwator.disconnect();
    };
  }, [sciezka]);
  return null;
}
