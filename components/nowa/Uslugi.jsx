import './uslugi.css';
import { getTranslations } from 'next-intl/server';
import { sectionId } from '@/lib/anchors';
import { Link } from './Lacze';
import { WSTEP_OFERTY } from '@/lib/wstepOferty';
import { USLUGI } from '@/lib/nowa/uslugi';
import Tytul from './Tytul';
import Ikona from './Ikony';
import RysunekUslugi from './RysunkiUslug';
import Filary from './r13-Filary';

const fragmenty = (lista) => lista.map((x, i) => {
  if (typeof x === 'string') return x;
  const [rodzaj, tekst] = x;
  if (rodzaj === 'nw') return <span className="nu-nw" key={i}>{tekst}</span>;
  const Znacznik = rodzaj;
  return <Znacznik key={i}>{tekst}</Znacznik>;
});

// Usługi: czarny wstęp, pełnoekranowe pola nakładające się jak karty (od 1000 × 700 px) i trzy filary z jedną sceną (r13-Filary.jsx).
export default async function Uslugi({ lang }) {
  const jezyk = lang === 'en' ? 'en' : 'pl';
  const t = await getTranslations({ locale: lang, namespace: 'services' });
  const pola = USLUGI[jezyk];
  // Zdania akapitu wstępnego (podział po kropce i spacji) idą parami do filarów: 2 + 2 + reszta.
  const zdania = WSTEP_OFERTY[jezyk].split(/(?<=\.)\s+/);
  const bloki = [zdania.slice(0, 2), zdania.slice(2, 4), zdania.slice(4)];

  return (
    <section className="nu" id={sectionId('uslugi', lang)}>
      <div className="nu-wstep pole-czarne">
        <div className="szer">
          <Tytul nad={t('tag')} wstep={t('subtitle')}>{t('title')}</Tytul>
        </div>
        {/* Zakładki kartoteki: nazwy pól usług w ich kolorach, każda prowadzi do swojej karty niżej. */}
        <nav className="nu-kartoteka" aria-label={t('tag')} style={{ '--n': pola.length }} data-bez-wejscia="">
          {pola.map((p, i) => <a key={p.id} href={`#pole-${p.id}`} className={`nu-zakladka nu-zakladka--${p.pole}`} style={{ '--i': i }}><span>{fragmenty(p.h3)}</span><Ikona nazwa="dol" /></a>)}
        </nav>
      </div>

      <div className="nu-stos">
        {pola.map((p) => (
          <article id={`pole-${p.id}`} className={`nu-pole nu-pole--${p.id} pole-${p.pole}`} key={p.id}>
            <div className="nu-tekst">
              <h3>{fragmenty(p.h3)}</h3>
              <p className="nu-opis">{fragmenty(p.opis)}</p>
              {p.punkty && <ul className="nu-punkty">{p.punkty.map((x) => <li key={x}>{x}</li>)}</ul>}
              {p.link && (
                <Link href={p.link.href} className="odnosnik nu-link">
                  {/* Ostatnie słowo trzyma strzałkę, żeby nie spadła sama do nowego wiersza. */}
                  <span>{p.link.tekst.slice(0, p.link.tekst.lastIndexOf(' ') + 1)}</span>
                  <span className="nu-koniec">{p.link.tekst.slice(p.link.tekst.lastIndexOf(' ') + 1)}<Ikona nazwa="strzalka" /></span>
                </Link>
              )}
            </div>
            <RysunekUslugi id={p.id} lang={jezyk} />
          </article>
        ))}
      </div>

      {/* Ostatnie pole stosu jest białe (PL) albo brzoskwiniowe (EN), więc filary biorą drugi kolor. */}
      <div className={`nu-filary pole-${jezyk === 'pl' ? 'brzoskwinia' : 'biale'}`}>
        <div className="szer">
          <Filary
            lang={jezyk}
            filary={[0, 1, 2].map((i) => ({ nazwa: t(`pillars.${i}.title`), haslo: t(`pillars.${i}.desc`), pierwsze: bloki[i][0], reszta: bloki[i].slice(1).join(' ') }))}
            podpis={jezyk === 'pl' ? 'Madame Thai: kliknięcia z Google, suma z 28 dni. 27.07-22.12.2026, Search Console.' : 'Madame Thai: Google clicks, 28-day total. 27 Jul to 22 Dec 2026, Search Console.'}
          />
        </div>
      </div>
    </section>
  );
}
