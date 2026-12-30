// Buduje app/nowa-most.css: style wspólnych części nowej strony (nagłówek, stopka, kontakt, pytania, cennik, pasek
// telefonu) dla podstron ze starym układem. Źródłem są te same arkusze co w nowym układzie; ten plik jest generowany,
// nie poprawiać go ręcznie. Uruchomienie: node scripts/nowa-most.mjs
// Każda reguła dostaje przedrostek .strefa-nowa.strefa-nowa, więc wygrywa ze starymi arkuszami bez !important,
// a reset nie rusza treści poza strefą.
import fs from 'node:fs';
import postcss from 'postcss';

const PLIKI = ['app/(nowa)/nowa.css', ...['naglowek', 'stopka', 'kontakt', 'pytania', 'cennik'].map((n) => `components/nowa/${n}.css`)];
const S = '.strefa-nowa.strefa-nowa';
const wynik = postcss.root();

function przedrostek(sel, reset) {
  if (/^(html|:root)$/.test(sel)) return null;
  if (/^body$/.test(sel)) return reset ? null : '.strefa-nowa > *';
  const m = sel.match(/^((?:html|body)[^\s]*)\s+(.*)$/);
  if (m) return `${m[1]} ${S} ${m[2]}`;
  if (reset) return `.strefa-nowa ${sel}`;
  return `${S} ${sel}`;
}

for (const plik of PLIKI) {
  const korzen = postcss.parse(fs.readFileSync(plik, 'utf8'));
  korzen.walkAtRules('layer', (w) => { if (!w.nodes) w.remove(); });
  korzen.each(function idz(wezel) {
    if (wezel.type === 'atrule' && wezel.name === 'layer') {
      const reset = wezel.params.trim() === 'reset';
      wezel.walkRules((r) => {
        if (r.parent.type === 'atrule' && /keyframes$/.test(r.parent.name)) return;
        if (r.selectors.every((x) => x.trim() === ':root')) return;
        // Z body bierzemy samo pismo: tło, wysokość i przycięcie należą do starego układu.
        if (r.selector.trim() === 'body') r.walkDecls(/^(background|overflow-x|min-height)$/, (d) => { d.remove(); });
        const nowe = r.selectors.map((x) => przedrostek(x.trim(), reset)).filter(Boolean);
        if (nowe.length) r.selectors = nowe; else r.remove();
      });
      wezel.each((w) => { wynik.append(w.clone()); });
    }
  });
}
wynik.walkComments((c) => { c.remove(); });
wynik.walkAtRules((a) => { if (a.nodes && !a.nodes.length) a.remove(); });
fs.writeFileSync('app/nowa-most.css', `/* PLIK GENEROWANY: node scripts/nowa-most.mjs (z app/(nowa)/nowa.css i components/nowa/*.css). Nie poprawiać ręcznie. */\n${wynik.toString()}\n`);
console.log('app/nowa-most.css', fs.statSync('app/nowa-most.css').size, 'B');
