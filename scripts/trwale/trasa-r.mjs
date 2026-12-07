// Strażnik trasy /r/<kod> (osobiste linki z follow-upów prospektingu, 6-7.12.2026).
// Linki https://ai-seo-company.pl/r/<kod> są w mailach już wysłanych do firm, więc trasy nie wolno usunąć ani
// zepsuć: bez niej jedyny link w mailu prowadzi na 404. Build (npm run build) uruchamia ten skrypt przed `next build`
// i po nim (--po-buildzie). Błąd zatrzymuje build, a Vercel zostawia wtedy poprzednie, działające wdrożenie.
// Wyłączenie śledzenia bez psucia linków: zmienna LINKI_OSOBISTE=wylaczone (trasa przekierowuje na audyt bez kodu
// i bez pytania panelu), nigdy usunięcie trasy.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const TRASA = 'app/[locale]/r/[kod]/route.js';
const NARZEDZIA = 'app/[locale]/narzedzia/[slug]/page.js';
const bledy = [];
const czytaj = (p) => (existsSync(path.join(ROOT, p)) ? readFileSync(path.join(ROOT, p), 'utf8') : null);

const trasa = czytaj(TRASA);
if (trasa === null) bledy.push(`brak pliku ${TRASA}`);
else {
  if (!/export\s+async\s+function\s+GET\b/.test(trasa)) bledy.push(`${TRASA} nie eksportuje GET`);
  if (!trasa.includes("'/narzedzia/audyt-seo'")) bledy.push(`${TRASA} nie przekierowuje na /narzedzia/audyt-seo`);
  if (!trasa.includes('LINKI_OSOBISTE')) bledy.push(`${TRASA} nie ma wyłącznika LINKI_OSOBISTE`);
}
const narzedzia = czytaj(NARZEDZIA);
if (narzedzia === null || !narzedzia.includes("'audyt-seo': AudytSeoStrona,")) bledy.push(`brak strony docelowej audyt-seo w ${NARZEDZIA}`);
const robots = czytaj('app/robots.js') ?? '';
if (!robots.includes("'/r/'")) bledy.push('app/robots.js nie blokuje /r/ (adresy z kodami nie mogą trafić do indeksu)');

if (process.argv.includes('--po-buildzie')) {
  const manifest = czytaj('.next/server/app-paths-manifest.json');
  if (manifest === null) bledy.push('brak .next/server/app-paths-manifest.json po buildzie');
  else if (!manifest.includes('"/[locale]/r/[kod]/route"')) bledy.push('build nie zawiera trasy /[locale]/r/[kod]/route');
}

if (bledy.length) {
  console.error('\nSTOP: trasa /r/<kod> z osobistych linków w wysłanych mailach jest uszkodzona:');
  for (const b of bledy) console.error(`  - ${b}`);
  console.error('Tej trasy nie wolno usuwać. Śledzenie wyłącza zmienna LINKI_OSOBISTE=wylaczone.\n');
  process.exit(1);
}
console.log(`trasa /r/<kod>: OK${process.argv.includes('--po-buildzie') ? ' (po buildzie)' : ''}`);
