import './kafle.css';
import { tekstyHero, scenaHero } from '@/lib/heroNarzedzia';
import Ikona from './Ikony';
import { probkuj, sciezka } from './krzywa';

// Trzy pola pod hero: narzędzia (brzoskwinia), panel klienta (czarne), audyt (pomarańcz). Teksty i adresy: lib/heroNarzedzia.js.
const IKONY = { audyt: 'lupa', ai: 'dymek', boty: 'tarcza', cwv: 'zegar', kalk: 'procent', makieta: 'makieta', llms: 'kod' };
const BARWY = ['c', 'p', 'b', 'b', 'c', 'p'];
// Dane przykładowe: zapytania narastająco przez wrzesień, ostatni punkt to liczba z panelu przykładowego (43).
const WRZESIEN = [0, 2, 3, 6, 9, 11, 15, 16, 21, 24, 28, 31, 33, 37, 40, 43];
const KSZTALT = probkuj(WRZESIEN.map((v) => v / WRZESIEN[WRZESIEN.length - 1]), 15);

export default function Kafle({ lang }) {
  const t = tekstyHero(lang);
  const sc = scenaHero(lang);
  const [ile, ...nazwa] = sc.ekosystem.tytul.split(' ');
  const panel = sc.panel.tytul.replace(' 24/7', '');
  const { audyt } = sc;

  return (
    <section className="kf" aria-label={sc.regionLabel}>
      <div className="kf-narzedzia pole-brzoskwinia">
        <h2>{sc.h2Sr}</h2>
        <div className="kf-srodek">
          <div className="kf-ile">
            <a href={sc.ekosystem.href} className="kf-trzynascie" data-cta="hero_stage_tools">
              <span className="kf-liczba">{ile}</span>{' '}
              <span className="pasek">{nazwa.join(' ')}<Ikona nazwa="strzalka" /></span>
            </a>
            <p className="kf-status">{sc.ekosystem.statusDol}</p>
            <p className="przypis kf-podpis">{t.eyebrow}</p>
          </div>
          <ul className="kf-kafle">
            {sc.ekosystem.kafelki.map((k, i) => (
              <li key={k.id}>
                <a href={k.href} className="kf-kafel" data-cta={`hero_tool_${k.id}`}>
                  <span className={`kf-znak kf-znak--${BARWY[i]}`}><Ikona nazwa={IKONY[k.id]} /></span>
                  <span>{k.nazwa}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="kf-panel pole-czarne">
        <div className="kf-kol">
          <p className="kf-glowa">
            <a href={sc.panel.href} className="pasek kf-na-cale" data-cta="hero_stage_portal">{panel}<Ikona nazwa="strzalka" /></a>{' '}
            <span className="kf-doba">24/7</span>
          </p>
          <ul className="kf-zrodla">
            {sc.panel.chipy.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <a href={t.demo.href} className="odnosnik kf-demo" data-cta="hero_panel_demo">{t.demo.tekst}</a>
        </div>
        <div className="kf-kol">
          <div className="kf-karta">
            <p className="kf-zapytania"><b>{sc.panel.ekranLiczba}</b> {sc.panel.ekranJednostka}</p>
            <div className="kf-krzywa" aria-hidden="true">
              <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false"><path d={sciezka(KSZTALT)} /></svg>
              <span className="kropka kf-od" />
              <span className="kropka kf-do" />
            </div>
            <p className="kf-meta">{sc.panel.ekranMeta.replace(' · ', '\u00a0· ')}</p>
          </div>
          <p className="kf-decyzje"><b>{sc.panel.doAkceptacji}</b> <span>{sc.panel.akceptacjeTekst}</span></p>
        </div>
      </div>

      <a href={audyt.href} className="kf-audyt pole-pomarancz" data-cta="hero_stage_audit">
        <span className="kf-wynik">
          <span className="pasek">{audyt.tytul}<Ikona nazwa="strzalka" /></span>{' '}
          <span className="kf-nota">{audyt.meta}</span>{' '}
          <span className="kf-domena">{audyt.domena}</span>
        </span>
        <span className="kf-wiersze">
          {audyt.wiersze.map((w) => (
            <span className={`kf-wiersz kf-wiersz--${w.stan}`} key={w.tekst}>
              <Ikona nazwa={w.stan === 'ok' ? 'ptaszek' : 'strzalka'} />
              <span>{w.tekst}</span>{' '}
              <b>{w.wynik.replace(' →', '')}</b>
            </span>
          ))}
        </span>
      </a>
    </section>
  );
}
