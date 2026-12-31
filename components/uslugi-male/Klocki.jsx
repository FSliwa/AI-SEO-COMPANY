// Wspólne klocki stron z grupy „mniejsze usługi” (runda 9): wizytówka, copywriting, link building, zmiana agencji.
// PL, EN i DE. Bez hooków, więc działają też w komponentach serwerowych (DE).
import './um.css';
import { klasaH1 } from '@/lib/klasaH1';

export function UmStrona({ children, className = '', ...reszta }) {
  return <div className={`um ${className}`.trim()} {...reszta}>{children}</div>;
}

/** Hero: tekst po lewej, jeden duży obiekt po prawej (na telefonie pod przyciskami). */
export function UmHero({ tag, h1, lead, przyciski, stopka, scena, tlo = 'brzoskwinia', lang }) {
  return (
    <section className="um-hero">
      <div className="um-srodek um-hero-siatka">
        <div className="um-hero-tekst">
          {tag && <div className="section-tag">{tag}</div>}
          <h1 className={klasaH1(h1)} lang={lang}>{h1}</h1>
          <p className="um-hero-wstep" lang={lang}>{lead}</p>
          <div className="um-hero-przyciski">{przyciski}</div>
          {stopka}
        </div>
        <div className={`um-hero-scena um-hero-scena--${tlo}`} data-wskaznik="">{scena}</div>
      </div>
    </section>
  );
}

/** Nagłówek sekcji: tytuł po lewej, wstęp po prawej. */
export function UmGlowa({ tag, h2, id, children, lang, poziom: Poziom = 'h2' }) {
  const kropka = typeof h2 === 'string' && !/[?.!]$/.test(h2);
  return (
    <div className="um-glowa">
      <div>
        {tag && <div className="section-tag">{tag}</div>}
        <Poziom id={id} lang={lang} className={kropka ? 'um-h2 um-h2--kropka' : 'um-h2'}>{h2}</Poziom>
      </div>
      {children && <div className="um-glowa-obok">{children}</div>}
    </div>
  );
}

/** Kroki w prawdziwej kolejności: pionowa linia rysuje się z przewijaniem, numery dokłada CSS. */
export function UmKroki({ kroki, className = '', lang }) {
  return (
    <ol className={`um-kroki ${className}`.trim()} lang={lang}>
      {kroki.map(([tytul, tresc], i) => (
        <li key={i} data-w-oknie="">
          <span className="um-kroki-tytul">{tytul}</span>{' '}
          <span className="um-kroki-tresc">{tresc}</span>
        </li>
      ))}
    </ol>
  );
}
