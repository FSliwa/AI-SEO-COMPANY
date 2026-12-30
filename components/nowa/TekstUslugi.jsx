import './tekst-uslugi.css';
import { tekstUslugi } from '@/lib/nowa/uslugaPozycjonowanie2';

// Długi tekst o usłudze (tylko PL): po lewej przyklejony nagłówek, po prawej kolumna do czytania.
export default function TekstUslugi({ lang }) {
  const t = tekstUslugi(lang);
  if (!t) return null;
  return (
    <section className="tu pole-brzoskwinia">
      <div className="szer tu-uklad">
        <div className="tu-bok">
          <h2 className="tu-tytul">{t.tytul}</h2>
        </div>
        <div className="tu-tekst tekst-z-linkami">
          {t.bloki.map((b, i) => (
            <div key={b.tytul ?? i} className="tu-blok">
              {b.tytul && <h3>{b.tytul}</h3>}
              {b.akapity.map((html) => <p key={html} dangerouslySetInnerHTML={{ __html: html }} />)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
