// Pozycje katalogu na hubie (runda 9, 30.12.2026), wspólne dla PL, EN i DE: dwa narzędzia na duży kadr,
// reszta w wierszach, w których podgląd wyniku odsłania się po najechaniu; szablony z okładką pierwszej strony PDF.
// Komponenty serwerowe, teksty przychodzą z huba.
import NextLink from 'next/link';
import Rozwin from './Rozwin';
import PodgladPdf from './PodgladPdf';
import h from './hub.module.css';

const ROZMIARY = { duze: '(max-width: 899px) calc(100vw - 64px), 640px', wiersz: '(max-width: 699px) 120px, 320px' };

export function HubNarzedzie({ duze, ciemne, Naglowek, href, cta, nazwa, opis, obraz, etykieta, children }) {
  const wariant = duze ? 'duze' : 'wiersz';
  return (
    <article className={duze ? `${h.duze}${ciemne ? ` ${h.ciemne}` : ''}` : h.wiersz} data-w-oknie={duze ? '' : undefined}>
      {obraz ? (
        <figure className={h.kadr}>
          {/* eslint-disable-next-line @next/next/no-img-element -- pliki WebP w trzech szerokościach (srcSet), bez optymalizatora */}
          <img src={obraz.src} srcSet={obraz.srcSet} sizes={ROZMIARY[wariant]} alt={obraz.alt} width={obraz.width} height={obraz.height} loading="lazy" decoding="async" />
          <figcaption>{obraz.podpis}</figcaption>
        </figure>
      ) : null}
      <Naglowek className={h.nazwa}>
        {href ? <NextLink href={href} data-cta={cta} className={h.link}>{nazwa}</NextLink> : nazwa}
      </Naglowek>
      <div className={h.opis}>
        <p>{opis}</p>
        {children ? <Rozwin wariant={duze ? 'telefon' : 'zawsze'} etykieta={etykieta} className={h.coDostajesz}>{children}</Rozwin> : null}
      </div>
      {href ? <span className={h.strzalka} aria-hidden="true">{'\u2192'}</span> : null}
    </article>
  );
}

export function HubSzablon({ Naglowek = 'h3', href, cta, nazwa, opis, slug, jezyk }) {
  return (
    <article className={h.szablon}>
      <PodgladPdf slug={slug} jezyk={jezyk} />
      <div>
        <Naglowek className={h.szablonNazwa}>
          {href ? <NextLink href={href} data-cta={cta} className={h.link}>{nazwa}</NextLink> : nazwa}
        </Naglowek>
        <p>{opis}</p>
      </div>
    </article>
  );
}
