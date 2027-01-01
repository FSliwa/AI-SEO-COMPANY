/*
 * Wejścia sekcji (30.12.2026, runda 11). Jeden system dla wszystkich 309 adresów, bez bibliotek.
 *
 * Każdy element wchodzi raz, a ruch zależy od jego roli (style w app/wejscia.css):
 *   tytul  - nagłówek sekcji odsłania się od góry,
 *   lead   - zdanie pod nagłówkiem dochodzi chwilę później,
 *   karta  - karty, wiersze i pozycje list wchodzą jedna po drugiej (70 ms),
 *   obraz  - zdjęcie, rysunek i okno panelu odsłaniają się od lewej.
 *
 * Bezpieczeństwo treści:
 *   - nic nie jest ukrywane, dopóki użytkownik nie zacznie przewijać, więc roboty, wydruk i pierwszy ekran
 *     widzą pełną stronę,
 *   - nagłówek i zdanie pod nim ruszają, gdy tylko wejdą w okno, więc tekst nigdy nie stoi bez nagłówka (1.01.2027),
 *   - gdy przewijanie stanie, wszystko, co jest w oknie, wchodzi od razu: dół ekranu nie zostaje pusty,
 *   - element jest chowany dopiero tuż przed wejściem w okno (pół ekranu wcześniej), nigdy po tym, jak już
 *     był widoczny; po skoku do sekcji (#kontakt) treść jest od razu gotowa,
 *   - przy „ogranicz ruch” i bez IntersectionObserver funkcja nic nie robi.
 */
const POMIN = '[data-bez-wejscia], dialog, [hidden], [aria-hidden="true"], [role="dialog"], footer, form, noscript, script, style, template';
const LISTY = new Set(['LI', 'ARTICLE', 'DETAILS', 'DIV', 'A', 'FIGURE', 'SECTION']);
const KROK_MAKS = 5;

const klasa = (el) => (typeof el.className === 'string' ? el.className : '').trim().split(/\s+/)[0] || '';

export function wlaczWejscia(main) {
  if (!main || typeof IntersectionObserver === 'undefined') return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const okno = window.innerWidth;
  const wys = window.innerHeight;
  const role = new Map();

  // Element nadaje się do wejścia, gdy nie ma już własnej animacji. Karta i obraz dodatkowo: nie są polem na całą
  // szerokość (tło sekcji ma stać), nie są przyklejone i mieszczą się na ekranie (wyższy blok wchodzi częściami).
  const nadaje = (el, rola) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    if (r.height < 12 || r.width < 12 || s.animationName !== 'none' || s.position === 'fixed' || s.position === 'absolute' || s.display === 'contents') return false;
    if (rola === 'tytul' || rola === 'lead') return true;
    if (r.left >= okno || r.right <= 0) return false; // rząd przesuwany w bok: to, co jest poza ekranem, ma być gotowe
    return r.width <= okno * 0.965 && r.height <= wys * 0.95 && s.position !== 'sticky';
  };
  const dodaj = (el, rola) => { if (!nadaje(el, rola)) return false; role.set(el, rola); return true; };

  const idz = (el, glebia) => {
    const dzieci = [...el.children].filter((d) => !d.matches(POMIN) && (d.getClientRects().length > 0 || getComputedStyle(d).display === 'contents'));
    if (!dzieci.length || glebia > 9) return;

    // Tekst do czytania: ruszają się tylko nagłówki, obrazy i tabele. Akapity stoją.
    const proza = dzieci.filter((d) => d.tagName === 'P').length >= 3;

    const pierwszy = dzieci[0];
    const grupa = !proza && dzieci.length > 1 && LISTY.has(pierwszy.tagName)
      && dzieci.every((d) => d.tagName === pierwszy.tagName && klasa(d) === klasa(pierwszy));
    if (grupa && dzieci.every((d) => nadaje(d, 'karta'))) { dzieci.forEach((d) => dodaj(d, 'karta')); return; }

    dzieci.forEach((d, i) => {
      const t = d.tagName;
      if (t === 'H2') { dodaj(d, 'tytul'); return; }
      if (t === 'FIGURE' || t === 'IMG' || t === 'PICTURE' || (t === 'svg' && d.getBoundingClientRect().width > 160)) { if (dodaj(d, 'obraz') || t !== 'FIGURE') return; }
      if (t === 'TABLE' || (typeof d.className === 'string' && d.className.includes('tabela'))) { if (dodaj(d, 'karta') || t === 'TABLE') return; }
      if ((t === 'HEADER' || t === 'NAV') && /sticky|fixed/.test(getComputedStyle(d).position)) return;
      if (proza) return;
      if (t === 'P') { if (i > 0 && /^H[1-3]$/.test(dzieci[i - 1].tagName)) dodaj(d, 'lead'); return; }
      if (!/^H[1-6]$/.test(t)) idz(d, glebia + 1);
    });
  };
  idz(main, 0);

  // Wejście: grupa elementów z tego samego rodzica rusza po kolei.
  const czekaja = new Set();
  const wpusc = (elementy) => {
    const kolejka = new Map();
    for (const el of elementy) {
      if (!czekaja.delete(el)) continue;
      naglowki.unobserve(el);
      reszta.unobserve(el);
      const n = kolejka.get(el.parentElement) || 0;
      kolejka.set(el.parentElement, n + 1);
      el.style.setProperty('--wej-i', String(Math.min(n, KROK_MAKS)));
      el.dataset.wej = `${role.get(el)}`;
    }
  };
  const wOknie = (wpisy) => wpusc(wpisy.filter((w) => w.isIntersecting).map((w) => w.target));
  // Zapas u góry: to, co skok minął po drodze, też staje się gotowe.
  const naglowki = new IntersectionObserver(wOknie, { rootMargin: '10000% 0px -4% 0px' });
  const reszta = new IntersectionObserver(wOknie, { rootMargin: '10000% 0px -12% 0px' });
  const naglowek = (el) => role.get(el) === 'tytul' || role.get(el) === 'lead';

  // Przewijanie stanęło: reszta widocznych elementów nie czeka na następny ruch.
  let postoj = 0;
  const naPostoju = () => wpusc([...czekaja].filter((el) => el.getBoundingClientRect().top < window.innerHeight));
  const naPrzewijaniu = () => { clearTimeout(postoj); postoj = setTimeout(naPostoju, 220); };

  // Przygotowanie: pół ekranu przed oknem element chowa się i czeka. Jeśli już go widać, zostaje bez zmian.
  const przygotowanie = new IntersectionObserver((wpisy) => {
    for (const w of wpisy) {
      if (!w.isIntersecting) continue;
      przygotowanie.unobserve(w.target);
      if (w.target.getBoundingClientRect().top < window.innerHeight) continue;
      w.target.dataset.wej = 'czeka';
      czekaja.add(w.target);
      (naglowek(w.target) ? naglowki : reszta).observe(w.target);
    }
  }, { rootMargin: '0px 0px 50% 0px' });

  const koniec = (e) => {
    const el = e.target;
    if (!(el instanceof HTMLElement || el instanceof SVGElement) || !el.dataset.wej || !e.animationName.startsWith('wej-')) return;
    delete el.dataset.wej;
    el.style.removeProperty('--wej-i');
  };
  const start = () => role.forEach((_, el) => przygotowanie.observe(el));

  main.addEventListener('animationend', koniec);
  window.addEventListener('scroll', start, { passive: true, once: true });
  window.addEventListener('scroll', naPrzewijaniu, { passive: true });

  return () => {
    window.removeEventListener('scroll', start);
    window.removeEventListener('scroll', naPrzewijaniu);
    clearTimeout(postoj);
    main.removeEventListener('animationend', koniec);
    przygotowanie.disconnect();
    naglowki.disconnect();
    reszta.disconnect();
    role.forEach((_, el) => { delete el.dataset.wej; el.style.removeProperty('--wej-i'); });
  };
}
