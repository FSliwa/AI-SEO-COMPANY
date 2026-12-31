// Ostatnie wezwanie: zdanie po lewej, karta „połączenie” z numerem i przyciskiem po prawej (runda 12).
import './r12.css';

export default function R12Koniec({ children, href, cta, przycisk, lang }) {
  return (
    <section className="um-koniec r12-koniec" lang={lang}>
      <div className="um-srodek r12-koniec-uklad">
        <p>{children}</p>
        <div className="r12-dzwoni" data-w-oknie="" data-bez-wejscia="">
          <a href="tel:+48518815055" className="r12-numer" data-cta="service_bottom_tel">
            <span className="r12-sluchawka" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1Z" /></svg>
            </span>
            <span>+48 518 815 055</span>
          </a>
          <a href={href} className="btn btn-primary" data-cta={cta} data-plan="standard">{przycisk}</a>
        </div>
      </div>
    </section>
  );
}
