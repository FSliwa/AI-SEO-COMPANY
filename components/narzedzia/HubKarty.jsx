// Pozycje katalogu na hubie, wspólne dla PL, EN i DE: narzędzia jako spis, szablony z okładką pierwszej strony PDF.
// Komponenty serwerowe, teksty przychodzą z huba.
import NextLink from 'next/link';
import Rozwin from './Rozwin';
import PodgladPdf from './PodgladPdf';
import h from './hub.module.css';

// Runda 13: narzędzie to wiersz spisu; obraz wskazanego pokazuje jeden duży podgląd (r13-rn-Spis.jsx).
export function HubNarzedzie({ Naglowek, href, cta, nazwa, opis, obraz, etykieta, children }) {
  return (
    <article className="rn-w">
      {obraz ? (
        <figure className="rn-w-kadr">
          {/* eslint-disable-next-line @next/next/no-img-element -- pliki WebP w trzech szerokościach (srcSet), bez optymalizatora */}
          <img src={obraz.src} srcSet={obraz.srcSet} sizes="(min-width: 1921px) 1140px, (max-width: 899px) calc(100vw - 40px), 760px" alt={obraz.alt} width={obraz.width} height={obraz.height} loading="lazy" decoding="async" />
          <figcaption>{obraz.podpis}</figcaption>
        </figure>
      ) : null}
      <Naglowek className="rn-w-nazwa">
        {href ? <NextLink href={href} data-cta={cta}>{nazwa}</NextLink> : nazwa}
      </Naglowek>
      <div className="rn-w-opis">
        <div>
          <p>{opis}</p>
          {children ? <Rozwin etykieta={etykieta}>{children}</Rozwin> : null}
        </div>
      </div>
      {href ? <span className="rn-w-strzalka" aria-hidden="true">{'\u2192'}</span> : null}
    </article>
  );
}

const POKAZ_OPIS = { pl: 'Pokaż cały opis', en: 'Show the full description', de: 'Ganze Beschreibung' };

export function HubSzablon({ Naglowek = 'h3', href, cta, nazwa, opis, slug, jezyk }) {
  return (
    <article className={h.teczka}>
      <PodgladPdf slug={slug} jezyk={jezyk} />
      <div>
        <Naglowek className={h.teczkaNazwa}>
          {href ? <NextLink href={href} data-cta={cta} className={h.link}>{nazwa}</NextLink> : nazwa}
        </Naglowek>
        <p>{opis}</p>
        <input type="checkbox" className={h.wiecej} aria-label={`${POKAZ_OPIS[jezyk] ?? POKAZ_OPIS.pl}: ${nazwa}`} />
      </div>
    </article>
  );
}
