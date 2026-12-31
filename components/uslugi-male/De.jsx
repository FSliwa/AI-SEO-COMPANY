// Niemieckie odpowiedniki układów z tej grupy. Komponenty serwerowe.
import { UmHero, UmGlowa } from './Klocki';
import { angebot } from '@/components/de/UslugiBausteine';
import Wiersze from '@/components/Wiersze';
import { fest } from '@/components/de/UslugiBausteine';
import { KONTAKT } from '@/lib/de/uslugiGemeinsam';

export function DeHero({ kicker, h1, lead, cta, scena, tlo, byline }) {
  return (
    <UmHero
      lang="de"
      tlo={tlo}
      scena={scena}
      tag={kicker}
      h1={h1}
      lead={lead}
      stopka={byline}
      przyciski={(
        <>
          <a href="#kontakt" className="hero-btn-primary" data-cta="de_hero">{angebot(cta)}{' '}<span aria-hidden="true">→</span></a>
          <a href={KONTAKT.telHref} className="hero-btn-secondary" data-cta="de_hero_tel">Anrufen: {KONTAKT.tel}</a>
        </>
      )}
    />
  );
}

export function DeSek({ id, klasa = '', children }) {
  return (
    <section id={id} className={`um-sek ${klasa}`.trim()} lang="de">
      <div className="um-srodek">{children}</div>
    </section>
  );
}

/** Sekcja „tytuł stoi, treść płynie obok”. */
export function DeBoki({ id, klasa, tag, titel, poziom, children }) {
  return (
    <section id={id} className={`um-sek ${klasa || ''}`.trim()} lang="de">
      <div className="um-srodek um-boki">
        <UmGlowa tag={tag} h2={titel} poziom={poziom} />
        <div>{children}</div>
      </div>
    </section>
  );
}

/** Cztery filary jako duże wiersze z figurą (zamiast siatki kart). */
export function DeFilary({ id, klasa, tag, titel, untertitel, items, figury }) {
  return (
    <DeSek id={id} klasa={klasa}>
      <UmGlowa tag={tag} h2={titel}><p>{fest(untertitel)}</p></UmGlowa>
      <Wiersze pozycje={items.map((k, i) => ({
        figura: figury[i],
        tytul: fest(k.titel),
        tresc: (
          <>
            <p className="um-kicker">{k.kicker}</p>
            <p>{fest(k.text)}</p>
            <ul className="um-dostawa">{k.lieferung.map((l) => <li key={l}>{l}</li>)}</ul>
          </>
        ),
      }))} />
    </DeSek>
  );
}
