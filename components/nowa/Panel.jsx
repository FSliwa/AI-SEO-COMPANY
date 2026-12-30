// Panel klienta: brzoskwiniowe pole, nagłówek z demem, ogromne okno ucięte prawą krawędzią ekranu
// i trzy wiersze z opisami. Teksty z lib/panelShowcaseDane.js, bez zmian.
import './panel.css';
import { Link } from './Lacze';
import { panelDemoUrl } from '@/lib/panel';
import { PANEL_WARSTWY } from '@/lib/panelShowcaseDane';
import Tytul from './Tytul';
import Guzik from './Guzik';
import PanelOkno from './PanelOkno';

export default function Panel({ lang: jezyk }) {
  const lang = jezyk === 'de' ? 'de' : jezyk === 'en' ? 'en' : 'pl';
  const t = PANEL_WARSTWY[lang];
  return (
    <section className="np pole-brzoskwinia" id={t.idSekcji}>
      <div className="szer">
        <Tytul
          nad={<>{t.tag} <span aria-hidden="true" data-lastmod="pomin">{t.tagSufiks}</span></>}
          wstep={(
            <>
              <p>{t.lead}</p>
              <div className="np-akcje">
                <Guzik href={panelDemoUrl(lang)} ikona="strzalka" data-cta="home_panel_demo">{t.ctaDemo}</Guzik>
                <Link href="/panel-klienta" className="odnosnik" data-cta="home_panel_page">{t.ctaStrona}</Link>
              </div>
              <p className="przypis np-zaufanie">{t.zaufanie}</p>
            </>
          )}
        >
          {t.h2}
        </Tytul>
      </div>

      <PanelOkno lang={lang} widoki={t.widoki} items={t.items} aria={t.ariaStos} />

      <ul className="szer np-wiersze">
        {t.items.map((it) => (
          <li key={it.nr}>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
