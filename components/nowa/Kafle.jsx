import './kafle.css';
import { tekstyHero, scenaHero } from '@/lib/heroNarzedzia';
import Ikona from './Ikony';

// Niski pasek w rozdziale o narzędziach: narzędzia, panel klienta i audyt. Teksty i adresy: lib/heroNarzedzia.js.
const IKONY = { audyt: 'lupa', ai: 'dymek', boty: 'tarcza', cwv: 'zegar', kalk: 'procent', makieta: 'makieta', llms: 'kod' };
const BARWY = ['c', 'p', 'b', 'b', 'c', 'p'];
export default function Kafle({ lang }) {
  const t = tekstyHero(lang);
  const sc = scenaHero(lang);
  const [ile, ...nazwa] = sc.ekosystem.tytul.split(' ');
  const panel = sc.panel.tytul.replace(' 24/7', '');
  const { audyt } = sc;

  return (
    <section className="kf" aria-label={sc.regionLabel}>
      <div className="kf-narzedzia pole-brzoskwinia">
        <a href={sc.ekosystem.href} className="kf-glowa" data-cta="hero_stage_tools">
          <b>{ile}</b> <span>{nazwa.join(' ')}</span><Ikona nazwa="strzalka" />
        </a>
        <h2>{sc.h2Sr}</h2>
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
        <p className="przypis">{sc.ekosystem.statusDol} {t.eyebrow}</p>
      </div>

      <div className="kf-panel pole-biale">
        <a href={sc.panel.href} className="kf-glowa kf-na-cale" data-cta="hero_stage_portal"><b>24/7</b> <span>{panel}</span><Ikona nazwa="strzalka" /></a>
        <p className="kf-zapytania"><b>{sc.panel.ekranLiczba} {sc.panel.ekranJednostka}</b> <span>{sc.panel.doAkceptacji} {sc.panel.akceptacjeTekst}</span></p>
        <p className="przypis">{sc.panel.ekranMeta.replace(' · ', '\u00a0· ')}</p>
        <ul className="kf-zrodla przypis">{sc.panel.chipy.map((c) => <li key={c}>{c}</li>)}</ul>
        <a href={t.demo.href} className="odnosnik kf-demo" data-cta="hero_panel_demo">{t.demo.tekst}</a>
      </div>

      <a href={audyt.href} className="kf-audyt pole-brzoskwinia" data-cta="hero_stage_audit">
        <span className="kf-glowa"><b>{audyt.meta}</b> <span>{audyt.tytul}</span><Ikona nazwa="strzalka" /></span>{' '}
        <span className="przypis">{audyt.domena}</span>
        <span className="kf-wiersze">
          {audyt.wiersze.map((w) => (
            <span className="kf-wiersz" key={w.tekst}><span>{w.tekst}</span>{' '}<b>{w.wynik.replace(' →', '')}</b></span>
          ))}
        </span>
      </a>
    </section>
  );
}
