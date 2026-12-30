// Zapisuje rysunki z components/Figura.jsx do public/images/figury/<nazwa>-<motyw>.svg (scenariusze na stronach usług używają
// ich jako <img> z opisem alt). Uruchomienie po zmianie Figura.jsx: node scripts/figury-svg.mjs
// JSX tłumaczy kompilator SWC z Next.js, więc nie trzeba nowej biblioteki.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';

const wymagaj = createRequire(import.meta.url);
const BARWY = {
  brzoskwinia: { f1: '#111111', f2: '#E1532C', f3: '#FFFFFF', f4: '#FFFFFF', f5: '#FBE6DD', fna: '#111111' },
  noc: { f1: '#FFFFFF', f2: '#E1532C', f3: '#3D3D3D', f4: '#111111', f5: '#CAC6C3', fna: '#111111' },
  pomarancz: { f1: '#111111', f2: '#FFFFFF', f3: '#F06A45', f4: '#FFFFFF', f5: '#F06A45', fna: '#111111' },
};
const { transform, loadBindings } = wymagaj('next/dist/build/swc');
await loadBindings();
const zrodlo = fs.readFileSync('components/Figura.jsx', 'utf8').replace(/import '\.\/Figura\.css';/, '').replace(/^const F = /m, 'export const F = ');
const { code } = await transform(zrodlo, { jsc: { parser: { syntax: 'ecmascript', jsx: true }, transform: { react: { runtime: 'automatic' } }, target: 'es2022' }, module: { type: 'commonjs' } });
const modul = { exports: {} };
new Function('module', 'exports', 'require', code)(modul, modul.exports, wymagaj);
fs.mkdirSync('public/images/figury', { recursive: true });
let n = 0;
for (const nazwa of Object.keys(modul.exports.F)) {
  for (const [motyw, barwy] of Object.entries(BARWY)) {
    let svg = renderToStaticMarkup(createElement(modul.exports.default, { nazwa }))
      .replace(/ (class|style|data-w-oknie|aria-hidden|focusable)="([^"]*)"/g, (m, a, v) => (a === 'class' && /fg-liczba/.test(v) ? ` font-family="Montserrat, Arial, sans-serif" font-weight="700" text-anchor="middle" letter-spacing="-1.500" font-size="${/fg-liczba--d/.test(v) ? 56 : 36}"` : ''))
      .replace(/var\(--(f\w+)\)/g, (m, k) => barwy[k])
      .replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240"');
    fs.writeFileSync(`public/images/figury/${nazwa}-${motyw}.svg`, svg);
    n += 1;
  }
}
console.log('zapisane pliki:', n);
