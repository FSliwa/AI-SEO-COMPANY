// Dwutonowy nagłówek jak na grafikach z LinkedIn: teza pełnym kolorem, reszta zdania spokojniejszym (24.12.2026, runda 6).
// Tekst się nie zmienia, dochodzi tylko <span>. Podział: przed „ - ”, po dwukropku, przecinku albo pytajniku;
// inny punkt podaje prop `od` (pierwsze słowa drugiej części).
// Złożenie z łącznikiem („KI-Systemen”) nie dzieli się na końcu wiersza.
const razem = (t) => (/KI-\p{L}+/u.test(t)
  ? t.split(/(KI-\p{L}+)/u).map((cz, i) => (i % 2 ? <span key={i} style={{ whiteSpace: 'nowrap' }}>{cz}</span> : cz))
  : t);

export default function Dwuton({ tekst, od }) {
  let i = -1;
  if (od) i = tekst.indexOf(od);
  else {
    const mysl = tekst.indexOf(' - ');
    const znak = /[:?] /.exec(tekst) ?? /, /.exec(tekst);
    i = mysl > 0 ? mysl + 1 : znak ? znak.index + znak[0].length : -1;
  }
  if (i <= 0) return razem(tekst);
  return <>{razem(tekst.slice(0, i))}<span className="ton-2">{razem(tekst.slice(i))}</span></>;
}
