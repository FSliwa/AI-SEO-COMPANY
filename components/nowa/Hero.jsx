import './hero.css';
import { hash } from '@/lib/anchors';
import { tekstyHero } from '@/lib/heroNarzedzia';
import Guzik from './Guzik';
import KrzywaHero from './KrzywaHero';
import Glebia from './r13-Glebia';

export default function Hero({ lang }) {
  const t = tekstyHero(lang);
  return (
    <section className="nh pole-czarne" id="hero">
      <div className="nh-tresc szer">
        {/* Jedno H1, słowa i kolejność bez zmian (frazy). Spacja między spanami dla robotów. */}
        <h1>
          <span className="nh-glowny">{t.display}</span>{' '}
          <span className="nh-pod">{t.sub}</span>
        </h1>
        <p className="nh-lead">{t.lead}</p>
        <div className="nh-akcje">
          <Guzik href={hash('kontakt', lang)} jasny data-cta="hero">{t.ctaPrimary}</Guzik>
          <a href="#portfolio" className="odnosnik" data-cta="hero_portfolio">{t.ctaSecondary}</a>
        </div>
        {t.mikro && <p className="przypis nh-mikro">{t.mikro}</p>}
        <p className="nh-dla-kogo"><span>{t.dlaKogo[0]}</span><span className="nh-przerwa"> · </span><span>{t.dlaKogo[1].replaceAll(' ', '\u00a0')}</span></p>
      </div>
      <KrzywaHero lang={lang} />
      <Glebia cel="hero" />
    </section>
  );
}
