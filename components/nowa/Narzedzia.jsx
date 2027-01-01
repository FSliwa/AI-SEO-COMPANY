import './narzedzia.css';
import NextLink from 'next/link';
import { sekcjaNarzedziDane } from '@/lib/heroNarzedzia';
import { IKONY, PODPISY, POLA } from '@/lib/nowa/narzedzia';
import Tytul from './Tytul';
import Reszta from './Reszta';
import Guzik from './Guzik';
import Ikona from './Ikony';
import NarzedziaHarmonijka from './NarzedziaHarmonijka';
import RysunekNarzedzia from './RysunkiNarzedzi';

// „PDF-Vorlagen” i zakresy liczb („20-90”, „0-100”) nie łamią się po łączniku, a liczba nie zostaje
// sama na końcu wiersza. Słowa bez zmian.
const NIELAMLIWE = /(PDF-Vorlagen|\d+-\u2060?\d+)/;
const razem = (tekst) => String(tekst).replace(/(^| )(\d{1,3}) (?=\p{L})/gu, '$1$2\u00A0').replace(/TOP 3/g, 'TOP\u00A03').split(NIELAMLIWE).map((cz, i) => (i % 2 ? <span className="nn-razem" key={i}>{cz}</span> : cz));

// Dwa pierwsze narzędzia mają gotowe obrazy wyniku, pozostałe rysunek.
const Z_OBRAZEM = ['audyt-seo', 'sprawdzarka-ai'];

// Darmowe narzędzia: sześć wielkich wierszy na czarnym polu, otwarty wiersz jest polem w kolorze.
export default function Narzedzia({ lang = 'pl' }) {
  const dane = sekcjaNarzedziDane(lang);
  if (!dane.narzedzia.length) return null;
  const t = PODPISY[lang];

  return (
    <section className="nn pole-czarne" id={dane.id}>
      <div className="szer nn-gora">
        <Tytul
          wstep={(
            <>
              <Reszta tekst={dane.podtytul} lang={lang} formatuj={razem} />
              <p>
                <NextLink href={dane.hubHref} prefetch={false} className="odnosnik" data-cta="home_tools_top_hub">{t.hubKrotko}</NextLink>
              </p>
            </>
          )}
        >
          {dane.tytul}
        </Tytul>
      </div>

      <NarzedziaHarmonijka>
        {dane.narzedzia.map((n, i) => {
          const pole = POLA[i % POLA.length];
          return (
            <details className={`nn-wiersz nn-wiersz--${pole}`} name="narzedzia" id={`narz-${n.id}`} open={i === 0} key={n.id}>
              <summary>
                <span className="szer nn-glowka">
                  <span className="nn-przedmiot"><Ikona nazwa={IKONY[n.id]} /></span>
                  <span className="nn-nazwa">{n.nazwa}</span>
                  <span className="nn-kat">{n.kategoria}</span>
                  <span className="nn-plus"><Ikona nazwa="plus" /></span>
                </span>
              </summary>
              <div className={`nn-pole pole-${pole}`}>
                <div className="szer nn-srodek">
                  <div className="nn-tekst">
                    <h3>{razem(n.naglowek)}</h3>
                    <p className="nn-opis">{razem(n.opis)}</p>
                    <p className="nn-etykieta">{dane.mozliwosciEtykieta}</p>
                    <ul className="nn-cechy">{n.cechy.map((c) => <li key={c}>{razem(c)}</li>)}</ul>
                    <div className="nn-akcje">
                      <Guzik as={NextLink} href={n.href} prefetch={false} ikona="strzalka" data-cta={`home_tools_${n.id}`}>{n.ctaGlowne}</Guzik>
                      <NextLink href={n.hrefDrugie} prefetch={false} className="odnosnik" data-cta={`home_tools_${n.id}_more`}>{razem(n.ctaDrugie)}</NextLink>
                    </div>
                    <p className="przypis nn-drobne">
                      {[dane.bezRejestracji, ...n.statusWejscia.split(' · ')].map((cz, j, wszystkie) => (
                        <span key={cz}><span className="nn-czlon">{razem(cz)}{j < wszystkie.length - 1 && ' ·'}</span>{' '}</span>
                      ))}
                    </p>
                  </div>
                  <div className="nn-podglad">
                    {Z_OBRAZEM.includes(n.id) && n.obraz ? (
                      <NextLink href={n.href} prefetch={false} className="nn-obraz" aria-label={`${n.nazwa}: ${n.ctaGlowne}`} tabIndex={-1}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- gotowe WebP w 3 rozdzielczościach, bez drugiej kompresji */}
                        <img src={n.obraz.src} srcSet={n.obraz.srcSet} sizes="(min-width: 1921px) 960px, (max-width: 999px) calc(100vw - 40px), 640px" alt={n.obraz.alt} width={n.obraz.width} height={n.obraz.height} loading="lazy" decoding="async" />
                      </NextLink>
                    ) : <RysunekNarzedzia id={n.id} lang={lang} />}
                  </div>
                </div>
              </div>
            </details>
          );
        })}
      </NarzedziaHarmonijka>

      <NextLink href={dane.hubHref} prefetch={false} className="nn-wszystkie" data-cta="home_tools_hub">
        <span className="szer nn-wszystkie-srodek">
          <span>{razem(dane.hubTekst)}</span>
          <span className="nn-kolo"><Ikona nazwa="strzalka" /></span>
        </span>
      </NextLink>
    </section>
  );
}
