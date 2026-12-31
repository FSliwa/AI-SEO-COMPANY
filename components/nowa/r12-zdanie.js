// Pierwsze zdanie akapitu w HTML dostaje własny <span>, żeby mogło być większe. Słowa bez zmian.
const KONIEC = /[.!?](?=\s+[A-ZĄĆĘŁŃÓŚŹŻÄÖÜ])(?![^<>]*>)/g;

export default function zZdaniem(html) {
  for (const m of html.matchAll(KONIEC)) {
    const przed = html.slice(0, m.index + 1);
    // Cięcie tylko poza znacznikami, żeby nie rozerwać <a> ani <strong>.
    if ((przed.match(/<(a|strong)\b/g) ?? []).length === (przed.match(/<\/(a|strong)>/g) ?? []).length) {
      return `<span class="r12-zdanie">${przed}</span>${html.slice(m.index + 1)}`;
    }
  }
  return `<span class="r12-zdanie">${html}</span>`;
}
