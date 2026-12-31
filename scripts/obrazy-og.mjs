// Obrazy podglądu linku (og:image) 1200 x 630: strona główna, panel klienta i darmowy audyt, w PL, EN i DE.
// Uruchomienie: node scripts/obrazy-og.mjs (wymaga fontu Montserrat w systemie). Wynik: public/og/*.png.
// Po zmianie tekstu albo grafiki podbij WERSJA w lib/obrazyOg.js: LinkedIn pamięta obraz po adresie.
import { readFileSync } from 'node:fs';
import sharp from 'sharp';
import { WERSJA } from '../lib/obrazyOg.js';

const P = '#E1532C';
const J = '#FBE6DD';
const C = '#111111';
const S = '#5B5B5B';

// Logo z pełną nazwą (brandbook 1.0, str. 6: pierwszy kontakt), gotowy plik osadzony bez zmian.
const LOGO = readFileSync('public/marka/logo-pelna-nazwa-na-jasne.svg', 'utf8').replace(/<svg [^>]*>/, '<svg x="560" y="520" width="392" height="47.94" viewBox="0 0 6542 800">');

const TEKSTY = {
  strona: {
    pl: ['Klient nie chce SEO.', ['Klient chce,', 'żeby dzwonił', 'telefon.'], 78],
    en: ['Clients don’t want SEO.', ['Clients want', 'the phone', 'to ring.'], 78],
    de: ['Kunden wollen kein SEO.', ['Kunden wollen,', 'dass das Telefon', 'klingelt.'], 66],
  },
  panel: {
    pl: ['Panel klienta, demo na żywo', ['Zobacz,', 'za co płacisz.'], 78],
    en: ['Client portal, live demo', ['See what', 'you pay for.'], 78],
    de: ['Kundenportal, Live-Demo', ['Sehen Sie,', 'wofür Sie zahlen.'], 64],
  },
  audyt: {
    pl: ['Darmowy audyt SEO', ['3 najważniejsze', 'poprawki SEO', 'Twojej strony.'], 68],
    en: ['Free SEO audit', ['Your top 3', 'SEO fixes.'], 78],
    de: ['Kostenloses SEO-Audit', ['Ihre 3 wichtigsten', 'SEO-Korrekturen.'], 62],
  },
};

// Napisy w telefonie jak w demo panelu. Interfejs panelu jest po polsku i angielsku, więc DE ma wersję EN.
const TELEFON = {
  pl: ['2 sprawy czekają', 'na Twoją decyzję', 'Nowy artykuł', 'Gotowy do publikacji', 'Akceptuję', 'Zdjęcia', 'Potrzebne 10'],
  en: ['2 items waiting', 'for your sign-off', 'New article', 'Ready to publish', 'Approve', 'Photos', '10 needed'],
};

const t = (x, y, size, weight, fill, tekst, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${tekst}</text>`;

function grafika(rodzaj, jezyk) {
  if (rodzaj === 'strona') {
    return `<g transform="translate(190 400)"><circle r="330" fill="${P}"/><circle r="262" fill="${J}"/><circle r="194" fill="${P}"/><circle r="122" fill="${C}"/><path fill="#fff" transform="translate(-60 -60) scale(5)" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.2 1z"/></g>`;
  }
  if (rodzaj === 'panel') {
    const u = TELEFON[jezyk] || TELEFON.en;
    return `<rect width="480" height="630" fill="${P}"/><rect x="100" y="78" width="324" height="640" rx="46" fill="${C}"/><rect x="112" y="90" width="300" height="620" rx="36" fill="#fff"/><rect x="212" y="104" width="100" height="24" rx="12" fill="${C}"/>`
      + t(136, 196, 25, 800, C, u[0], 'letter-spacing="-.8"') + t(136, 226, 25, 800, C, u[1], 'letter-spacing="-.8"')
      + `<rect x="130" y="256" width="264" height="170" rx="20" fill="${J}"/>` + t(152, 298, 23, 800, C, u[2]) + t(152, 330, 19, 600, S, u[3])
      + `<rect x="152" y="354" width="220" height="50" rx="25" fill="${P}"/>` + t(262, 387, 21, 800, C, u[4], 'text-anchor="middle"')
      + `<rect x="131" y="446" width="262" height="230" rx="20" fill="none" stroke="#E2E2E2" stroke-width="2"/>` + t(152, 490, 23, 800, C, u[5]) + t(152, 522, 19, 600, S, u[6]);
  }
  const wiersz = (nr, y, a, b) => `<g transform="translate(70 ${y})"><rect width="340" height="122" rx="26" fill="${nr === 2 ? J : '#fff'}"/><circle cx="66" cy="61" r="34" fill="${C}"/>${t(66, 74, 36, 800, '#fff', nr, 'text-anchor="middle"')}<rect x="122" y="42" width="${a}" height="14" rx="7" fill="${C}"/><rect x="122" y="70" width="${b}" height="12" rx="6" fill="#CAC6C3"/></g>`;
  return `<rect width="480" height="630" fill="${P}"/>${wiersz(1, 108, 176, 126)}${wiersz(2, 254, 150, 100)}${wiersz(3, 400, 164, 114)}`;
}

for (const [rodzaj, jezyki] of Object.entries(TEKSTY)) {
  for (const [jezyk, [maly, wiersze, rozmiar]] of Object.entries(jezyki)) {
    const odstep = Math.round(rozmiar * 1.08);
    const duze = wiersze.map((w, i) => t(560, 172 + Math.round(rozmiar) + i * odstep, rozmiar, 800, C, w, `letter-spacing="${(-rozmiar * 0.044).toFixed(2)}"`)).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Montserrat"><rect width="1200" height="630" fill="#fff"/>${grafika(rodzaj, jezyk)}${t(562, 150, 32, 700, S, maly)}${duze}${LOGO}</svg>`;
    const plik = `public/og/${rodzaj}-${jezyk}-v${WERSJA}.png`;
    const { size } = await sharp(Buffer.from(svg)).png({ palette: true, quality: 95 }).toFile(plik);
    console.log(plik, Math.round(size / 1024), 'KB');
  }
}
