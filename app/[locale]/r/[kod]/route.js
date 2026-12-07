import { NextResponse } from 'next/server';
import { PANEL_URL } from '@/lib/narzedziaApi';

// Osobisty link z follow-upu prospektingu (6.12.2026): /r/<kod> -> darmowy audyt SEO z wpisaną domeną firmy.
// Kod i domenę zna panel (repo panelu: lib/linki.ts). Ta trasa niczego nie zapisuje: wizytę zgłasza dopiero skrypt
// na stronie audytu (lib/narzedzia/linkOsobisty.js, parametr r), więc skanery poczty, które tylko pobierają adres,
// nie liczą się jako wizyty. Nieznany kod albo awaria panelu: audyt bez wpisanej domeny (r zostaje, panel go odrzuci).
// NIE USUWAĆ tej trasy: linki z kodami są w mailach już wysłanych (strażnik: scripts/trwale/trasa-r.mjs w npm run build).
// Wyłącznik bez psucia linków: zmienna środowiskowa LINKI_OSOBISTE=wylaczone na Vercelu (i ponowne wdrożenie): trasa
// przekierowuje wtedy na audyt bez kodu i bez domeny, nie pyta panelu, a skrypt strony nie ma czego zgłosić.
export const dynamic = 'force-dynamic';

const KOD = /^[a-z0-9]{6,12}$/;
const AUDYT = '/narzedzia/audyt-seo';
// Referrer-Policy ustawia next.config.mjs dla całej strony (strict-origin-when-cross-origin), nagłówek trasy by go nie zmienił.
const NAGLOWKI = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' };

async function domena(kod) {
  const ctrl = new AbortController();
  const zegar = setTimeout(() => ctrl.abort(), 2500);
  try {
    const res = await fetch(`${PANEL_URL}/api/linki/${kod}`, { cache: 'no-store', signal: ctrl.signal });
    if (!res.ok) return null;
    const dane = await res.json().catch(() => null);
    return typeof dane?.domena === 'string' ? dane.domena : null;
  } catch {
    return null;
  } finally {
    clearTimeout(zegar);
  }
}

export async function GET(request, { params }) {
  const { kod: surowy } = await params;
  const kod = String(surowy || '').toLowerCase();
  const cel = new URL(AUDYT, request.url);
  const wylaczone = process.env.LINKI_OSOBISTE === 'wylaczone';
  if (KOD.test(kod) && !wylaczone) {
    const d = await domena(kod);
    if (d) cel.searchParams.set('url', d);
    cel.searchParams.set('r', kod);
  }
  const odp = NextResponse.redirect(cel, 307);
  for (const [k, v] of Object.entries(NAGLOWKI)) odp.headers.set(k, v);
  return odp;
}
