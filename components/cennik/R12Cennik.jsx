// Dwa obrazy do prozy cennika (runda 12): stawka za frazę (95 i 50 zł, liczby z akapitu niżej)
// i zakres pakietów przełączany Standard / Premium (te same liczby co w kartach pakietów).
import './Cennik.css';

const STAWKI = {
  pl: [['95 zł', 'za frazę w SEO Standard', 95, 'od 1 900 zł netto, do 20 fraz'], ['50 zł', 'za frazę w SEO Premium', 50, '2 500 zł netto, do 50 fraz']],
  en: [['€22.50', 'per keyword in SEO Standard', 22.5, '€450 net, up to 20 keywords'], ['€11.80', 'per keyword in SEO Premium', 11.8, '€590 net, up to 50 keywords']],
};

export function R12Stawki({ lang }) {
  const s = STAWKI[lang === 'en' ? 'en' : 'pl'];
  return (
    <ul className="r12-stawki" data-w-oknie="" data-bez-wejscia="">
      {s.map(([liczba, opis, v, skad]) => (
        <li key={opis}>
          <strong>{liczba}</strong>
          <span>{opis}</span>
          <i aria-hidden="true" style={{ '--ile': v / s[0][2] }} />
          <small>{skad}</small>
        </li>
      ))}
    </ul>
  );
}

const PAKIETY = {
  pl: {
    nazwa: 'Zakres pakietu', cena: ['od 1 900 zł netto / mies.', '2 500 zł netto / mies.'], do: 'do ',
    wiersze: [['fraz kluczowych', 20, 50], ['treści miesięcznie', 2, 4], ['linki miesięcznie', 2, 4]],
  },
  en: {
    nazwa: 'Package scope', cena: ['from €450 net / month', '€590 net / month'], do: 'up to ',
    wiersze: [['keywords', 20, 50], ['content pieces a month', 2, 4], ['links a month', 2, 4]],
  },
};

export function R12Pakiety({ lang }) {
  const d = PAKIETY[lang === 'en' ? 'en' : 'pl'];
  return (
    <fieldset className="r12-pakiety">
      <legend className="sr-only">{d.nazwa}</legend>
      <div className="r12-pakiety-wybor">
        <label><input type="radio" name="r12-pakiet" value="standard" defaultChecked /><span>SEO Standard</span></label>
        <label><input type="radio" name="r12-pakiet" value="premium" /><span>SEO Premium</span></label>
      </div>
      <ul>
        {d.wiersze.map(([opis, a, b], i) => (
          <li key={opis}>
            <strong>
              <span className="r12-std">{i === 0 && <small>{d.do}</small>}{a}</span>
              <span className="r12-prm">{i === 0 && <small>{d.do}</small>}{b}</span>
            </strong>
            <span>{opis}</span>
            <i aria-hidden="true" style={{ '--a': a / b }} />
          </li>
        ))}
      </ul>
      <p><span className="r12-std">{d.cena[0]}</span><span className="r12-prm">{d.cena[1]}</span></p>
    </fieldset>
  );
}
