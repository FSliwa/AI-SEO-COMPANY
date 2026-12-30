// Strony porównania naprzeciw siebie (runda 9): dwa albo trzy pola w barwach marki, rozdzielone skosem.
// Po najechaniu na pole skos się przesuwa i to pole zyskuje miejsce (tylko clip-path i translate).
// Treść pochodzi z tabeli porównania: nazwy kolumn i jeden jej wiersz. Nic nowego nie jest dopisywane.

const goly = (v) => typeof v === 'string' && !/[<>]/.test(v) && v.length <= 260;

// „Ahrefs Domain Rating (DR)” -> ['Ahrefs Domain Rating', '(DR)']
const rozbij = (nazwa) => {
  const m = /^(.*?)\s*(\(.+\))$/.exec(String(nazwa));
  return m ? [m[1], m[2]] : [String(nazwa), ''];
};

export default function Naprzeciw({ porownanie: p, bezWiersza = false }) {
  const [pierwsza, ...strony] = p.columns || [];
  if (!pierwsza || strony.length < 2 || strony.length > 3) return null;
  const wiersz = bezWiersza ? null : (p.rows || []).find((r) => goly(r[pierwsza.key]) && strony.every((c) => goly(r[c.key])));
  return (
    <div className={`naprzeciw naprzeciw--${strony.length}`}>
      <div className="naprzeciw-pola">
        {strony.map((c, i) => {
          const [nazwa, dopisek] = rozbij(c.label);
          return (
            <div key={c.key} className={`naprzeciw-pole naprzeciw-pole--${i + 1}`}>
              <div className="naprzeciw-tresc">
                <p className="naprzeciw-nazwa">{nazwa}{dopisek && <> <span className="naprzeciw-dopisek">{dopisek}</span></>}</p>
                {wiersz && (
                  <>
                    <p className="naprzeciw-kryterium">{wiersz[pierwsza.key]}</p>
                    <p className="naprzeciw-wartosc">{wiersz[c.key]}</p>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
