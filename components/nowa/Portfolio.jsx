// Portfolio: nagłówek, wykres na całą szerokość (PortfolioWykres) i dwa rzędy zrzutów stron,
// które przesuwają się w przeciwne strony razem z przewijaniem.
import './portfolio.css';
import Image from 'next/image';
import { Link } from './Lacze';
import { teksty, ZRZUTY, RZEDY, NAZWY } from '@/lib/nowa/portfolio';
import Tytul from './Tytul';
import Reszta from './Reszta';
import Ikona from './Ikony';
import PortfolioWykres from './PortfolioWykres';

export default function Portfolio({ lang }) {
  const t = teksty(lang);
  return (
    <section className="pf pole-czarne" id="portfolio">
      <div className="szer">
        <Tytul
          nad={t.nad}
          wstep={(
            <>
              <Reszta tekst={t.wstep.join(' ')} lang={lang} />
              <Link className="odnosnik pf-wiecej" href="/pozycjonowanie-stron-internetowych">
                {t.wiecej}<Ikona nazwa="strzalka" />
              </Link>
            </>
          )}
        >
          {lang === 'pl' ? <>Odkryj <em>nowości</em> naszych klientów</> : <>Explore <em>what’s new</em> for our clients</>}
        </Tytul>
      </div>

      <PortfolioWykres lang={lang} />

      <div className="pf-rzedy" data-bez-wejscia="" role="group" aria-label={t.zrzuty}>
        {RZEDY.map((rzad) => (
          <div className="pf-rzad" key={rzad[0]}>
            <ul className="pf-tor">
              {rzad.map((k) => {
                const z = ZRZUTY[k];
                return (
                  <li key={k} data-nazwa={NAZWY[k]} style={{ '--proporcja': +(z.w / z.h).toFixed(4) }}>
                    <Image unoptimized src={(lang === 'en' && z.srcEn) || z.src} alt={lang === 'pl' ? z.alt : z.altEn} width={z.w} height={z.h} />
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
