// Dane startowe liczb klientów na stronie głównej (kafle pod hero, „Dlaczego my”, „Wybrane realizacje”).
// Uruchomienie: node scripts/start-gsc.mjs. Źródło: publiczne API strony, czyli te same dane GSC, które
// przeglądarka dociąga na żywo. Osobny plik, bo lib/realizacjeGsc.js zasila też artykuły i strony branżowe
// z datami wpisanymi w tekst i nie może się zmieniać razem ze stroną główną.
import fs from 'node:fs';

const KLIENCI = ['staniax', 'madamethai', 'tql', 'ase-bot', 'stefbud'];
const d = await (await fetch('https://www.ai-seo-company.pl/api/realizacje-gsc')).json();
if (!d.ok || d.zrodlo !== 'gsc-na-zywo') throw new Error(`API oddało ${d.zrodlo}, a nie dane na żywo`);
const wybierz = (o) => Object.fromEntries(KLIENCI.map((k) => [k, o[k]]));
for (const k of KLIENCI) {
  const suma = d.serie[k].reduce((a, t) => a + t[2], 0);
  if (suma !== d.metryki[k].totalClicks) throw new Error(`${k}: suma tygodni ${suma}, razem ${d.metryki[k].totalClicks}`);
}
const dane = { wygenerowano: d.wygenerowano, serie: wybierz(d.serie), metryki: wybierz(d.metryki) };
fs.writeFileSync('lib/startGsc.js', `// Generuje scripts/start-gsc.mjs (Google Search Console, stan z ${d.wygenerowano.slice(0, 10)}). Nie edytować ręcznie.\nexport const START_GSC = ${JSON.stringify(dane)};\n`);
console.log(d.wygenerowano, KLIENCI.map((k) => `${k} ${d.metryki[k].totalClicks}`).join(', '));
