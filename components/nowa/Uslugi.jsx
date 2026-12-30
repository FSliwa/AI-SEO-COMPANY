import './uslugi.css';
import { getTranslations } from 'next-intl/server';
import { sectionId } from '@/lib/anchors';
import { Link } from './Lacze';
import { WSTEP_OFERTY } from '@/lib/wstepOferty';
import { USLUGI } from '@/lib/nowa/uslugi';
import Tytul from './Tytul';
import Ikona from './Ikony';
import RysunekUslugi from './RysunkiUslug';

const fragmenty = (lista) => lista.map((x, i) => {
  if (typeof x === 'string') return x;
  const [rodzaj, tekst] = x;
  if (rodzaj === 'nw') return <span className="nu-nw" key={i}>{tekst}</span>;
  const Znacznik = rodzaj;
  return <Znacznik key={i}>{tekst}</Znacznik>;
});

// Usługi: czarny wstęp, pełnoekranowe pola nakładające się jak karty (od 1000 × 700 px) i trzy filary wierszami.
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
      </div>

      <div className="nu-stos">
        {pola.map((p) => (
          <article className={`nu-pole nu-pole--${p.id} pole-${p.pole}`} key={p.id}>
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
          {[0, 1, 2].map((i) => (
            <div className="nu-filar" key={i}>
              <p className="nu-nazwa">{t(`pillars.${i}.title`)}</p>
              <div className="nu-filar-tekst">
                <p className="nu-haslo">{t(`pillars.${i}.desc`)}</p>
                <p><span>{bloki[i][0]}</span> {bloki[i].slice(1).join(' ')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
