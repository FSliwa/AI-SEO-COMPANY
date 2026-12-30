// Pomocnicze funkcje zajawek bloga na nowej stronie (przeniesione z components/Blog.jsx).

// Polska odmiana po liczebniku: 1 wpis, 2-4 wpisy, 5+ wpisów (nastki też „wpisów”).
function wpisy(n) {
  if (n === 1) return 'wpis';
  const d = n % 100;
  const j = n % 10;
  return j >= 2 && j <= 4 && !(d >= 12 && d <= 14) ? 'wpisy' : 'wpisów';
}

export const wszystkieWpisy = (lang, n) => (lang === 'pl'
  ? `Zobacz wszystkie ${n} ${wpisy(n)}`
  : `See all ${n} article${n === 1 ? '' : 's'}`);

// „18 listopada 2026” albo „November 18, 2026” -> duży dzień i osobno miesiąc z rokiem.
export function rozbijDate(data) {
  const en = /^(\S+) (\d+), (\d{4})$/.exec(data);
  if (en) return { dzien: en[2], reszta: `${en[1]} ${en[3]}` };
  const [dzien, ...reszta] = data.split(' ');
  return { dzien, reszta: reszta.join(' ') };
}
