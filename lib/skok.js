/*
 * Skok do sekcji na tej samej stronie (1.01.2027). Płynne przewijanie z CSS przelatywało na telefonie ok. 20 ekranów
 * w półtorej sekundy. Cel dalej niż trzy ekrany: strona staje przy nim od razu, bliżej zostaje płynny ruch.
 */
export const daleko = (cel) => Math.abs(cel.getBoundingClientRect().top) > window.innerHeight * 3;

/** Nasłuch kliknięć w kotwice: przy dalekim celu wyłącza płynne przewijanie na czas skoku. Zwraca funkcję sprzątającą. */
export function wlaczSkoki() {
  const html = document.documentElement;
  let zegar = 0;
  const naKlik = (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target instanceof Element ? e.target.closest('a[href*="#"]') : null;
    if (!a || a.target === '_blank') return;
    const u = new URL(a.href, window.location.href);
    if (u.origin !== window.location.origin || u.pathname !== window.location.pathname || u.hash.length < 2) return;
    let id = u.hash.slice(1);
    try { id = decodeURIComponent(id); } catch { /* zostaje zapis z adresu */ }
    const cel = document.getElementById(id);
    if (!cel || !daleko(cel)) return;
    html.style.scrollBehavior = 'auto';
    clearTimeout(zegar);
    zegar = setTimeout(() => { html.style.scrollBehavior = ''; }, 700);
  };
  // Faza przechwytywania: odnośnik Next przewija sam i zatrzymuje domyślne działanie, więc trzeba zdążyć przed nim.
  document.addEventListener('click', naKlik, true);
  return () => { document.removeEventListener('click', naKlik, true); clearTimeout(zegar); html.style.scrollBehavior = ''; };
}

/**
 * Wejście z adresem #sekcja: na telefonie części strony zwijają się dopiero po starcie (Zwin.jsx), więc przeglądarka
 * stawała ok. 300 px za nisko i nagłówek sekcji był schowany. Trzymamy sekcję u góry, aż układ się ustali albo ktoś
 * sam ruszy stronę. Przy „Wstecz” i odświeżeniu decyduje przeglądarka, która pamięta miejsce.
 */
export function dociagnijDoKotwicy() {
  let id = window.location.hash.slice(1);
  try { id = decodeURIComponent(id); } catch { /* zostaje zapis z adresu */ }
  const cel = id ? document.getElementById(id) : null;
  // Płynne przewijanie (CSS: html[data-plynnie]) włącza się dopiero teraz. Safari nie przerywa płynnego ruchu,
  // który samo zaczęło przy wejściu, więc zatrzymywało się w połowie drogi.
  const plynnie = () => { document.documentElement.dataset.plynnie = ''; };
  if (!cel || performance.getEntriesByType('navigation')[0]?.type !== 'navigate') { plynnie(); return () => {}; }
  const ruchy = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  const wyrownaj = () => cel.scrollIntoView({ behavior: 'instant', block: 'start' });
  const obserwator = new ResizeObserver(wyrownaj);
  const stop = () => {
    obserwator.disconnect();
    clearTimeout(zegar);
    ruchy.forEach((r) => window.removeEventListener(r, stop));
    plynnie();
  };
  const zegar = setTimeout(stop, 2000);
  ruchy.forEach((r) => window.addEventListener(r, stop, { passive: true }));
  obserwator.observe(document.body);
  return stop;
}
