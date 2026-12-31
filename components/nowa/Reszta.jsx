import Zwin from './Zwin';

const WIECEJ = { pl: 'Więcej', en: 'More', de: 'Mehr' };

// Długi opis: pierwsze zdanie widoczne, reszta w <details>. Cały tekst jest w HTML z serwera.
// zawsze: zwinięte także na komputerze; bez tego komputer pokazuje całość, a zwija tylko telefon.
export default function Reszta({ tekst, lang, zawsze = false, className, formatuj = (x) => x }) {
  const [, pierwsze, reszta] = tekst.match(/^(.+?[.!?])\s+(?=\p{Lu})(.+)$/su) ?? [null, tekst, ''];
  if (!reszta) return <p className={className}>{formatuj(tekst)}</p>;
  const srodek = <><summary>{WIECEJ[lang]}</summary><p>{formatuj(reszta)}</p></>;
  return (
    <div className={className}>
      <p>{formatuj(pierwsze)}</p>
      {zawsze ? <details className="reszta">{srodek}</details> : <Zwin className="reszta reszta--telefon">{srodek}</Zwin>}
    </div>
  );
}
