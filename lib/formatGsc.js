// Zapis liczb i dat z Google Search Console w trzech językach (kafle pod hero i „Dlaczego my”).
const MIES_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const dokladnie = (n, lang) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'pl' ? '\u00A0' : lang === 'de' ? '.' : ',');

// Te same zaokrąglenia i jednostki co w sekcji realizacji na tej samej stronie (PL „tys.”, EN „K”, DE „Tsd.”).
export function wSkrocie(n, lang) {
  if (n < 1000) return String(n);
  const k = n / 1000;
  const t = (k >= 100 ? String(Math.round(k)) : k >= 10 ? k.toFixed(1) : k.toFixed(2)).replace(/\.0+$/, '').replace(/(\.\d*[1-9])0+$/, '$1');
  return lang === 'en' ? `${t}K` : `${t.replace('.', ',')}\u00A0${lang === 'de' ? 'Tsd.' : 'tys.'}`;
}

export function odmianaPl(n, jeden, kilka, wiele) {
  if (n === 1) return jeden;
  const j = n % 10;
  const d = n % 100;
  return j >= 2 && j <= 4 && (d < 12 || d > 14) ? kilka : wiele;
}

export function okresGsc(od, doo, lang) {
  const a = od.split('-');
  const b = doo.split('-');
  const inneLata = a[0] !== b[0];
  if (lang === 'en') {
    const dzien = (x) => `${Number(x[2])} ${MIES_EN[Number(x[1]) - 1]}`;
    return `${dzien(a)}${inneLata ? ` ${a[0]}` : ''} to ${dzien(b)} ${b[0]}`;
  }
  const kropka = lang === 'de' ? '.' : '';
  return `${a[2]}.${a[1]}${inneLata ? `.${a[0]}` : kropka}-${b[2]}.${b[1]}.${b[0]}`;
}

/** Okres bez roku na kaflu: 24.09-23.12 / 24 Sep - 23 Dec / 24.09.-23.12. */
export const okresKrotko = (od, doo, lang) => [od, doo].map((x) => dzienKrotko(x, lang)).join(lang === 'en' ? ' - ' : '-');

/** Dzień bez roku: 23.12 / 23 Dec / 23.12. */
export function dzienKrotko(iso, lang) {
  const [, m, d] = iso.split('-');
  if (lang === 'en') return `${Number(d)} ${MIES_EN[Number(m) - 1]}`;
  return `${d}.${m}${lang === 'de' ? '.' : ''}`;
}
