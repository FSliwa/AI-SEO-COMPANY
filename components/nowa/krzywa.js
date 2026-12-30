// Wspólna matematyka krzywych: próbkowanie serii i gładka ścieżka SVG bez przestrzeleń (Fritsch-Carlson).
// Domyślnie co ok. dwa tygodnie: kształt zostaje, znikają drobne ząbki. Dokładne wartości pokazuje dymek przy kropce.
export function probkuj(seria, n = 16) {
  const k = seria.length - 1;
  return Array.from({ length: n + 1 }, (_, i) => {
    const p = (i * k) / n;
    const a = Math.floor(p);
    const b = Math.min(k, a + 1);
    return seria[a] + (seria[b] - seria[a]) * (p - a);
  });
}

const r = (v) => Math.round(v * 10) / 10;

/** wartosci 0..1 (mogą lekko przekroczyć 1) -> ścieżka w polu szer × wys; pole = true zamyka kształt do dołu. */
export function sciezka(wartosci, szer = 1000, wys = 1000, pole = true) {
  const n = wartosci.length;
  const x = wartosci.map((_, i) => (szer * i) / (n - 1));
  const y = wartosci.map((v) => wys * (1 - v));
  const d = x.slice(1).map((_, i) => (y[i + 1] - y[i]) / (x[i + 1] - x[i]));
  const m = y.map((_, i) => {
    if (i === 0) return d[0];
    if (i === n - 1) return d[n - 2];
    return d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]);
  });
  let s = `M0 ${r(y[0])}`;
  for (let i = 0; i < n - 1; i += 1) {
    const h = (x[i + 1] - x[i]) / 3;
    s += `C${r(x[i] + h)} ${r(y[i] + m[i] * h)} ${r(x[i + 1] - h)} ${r(y[i + 1] - m[i + 1] * h)} ${r(x[i + 1])} ${r(y[i + 1])}`;
  }
  return pole ? `${s}V${wys + 4}H0Z` : s;
}

function styczne(y) {
  const n = y.length;
  const d = y.slice(1).map((v, i) => v - y[i]);
  return y.map((_, i) => {
    if (i === 0) return d[0];
    if (i === n - 1) return d[n - 2];
    return d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]);
  });
}

/** Wysokość gładkiej krzywej w punkcie t (0..1): ta sama interpolacja co w sciezka(), więc kropka leży na linii. */
export function naKrzywej(w, t) {
  const p = t * (w.length - 1);
  const a = Math.min(w.length - 2, Math.floor(p));
  const s = p - a;
  const m = styczne(w);
  const s2 = s * s; const s3 = s2 * s;
  return (2 * s3 - 3 * s2 + 1) * w[a] + (s3 - 2 * s2 + s) * m[a] + (3 * s2 - 2 * s3) * w[a + 1] + (s3 - s2) * m[a + 1];
}
