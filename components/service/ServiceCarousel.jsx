'use client';

// Filary usługi (30.12.2026, runda 9). Do tej pory karuzela białych pudełek uciętych na krawędzi ekranu.
// Teraz: jeden otwarty panel z rysunkiem, reszta złożona do grzbietów. Najechanie, kliknięcie albo Tab otwiera
// następny, a sąsiednie robią mu miejsce (nagranie 29, „Accordion”). Panele mają stałą szerokość: zmienia się
// tylko translate i clip-path, więc układ nie jest przeliczany. Na telefonie i tablecie panele stoją jeden pod
// drugim z całą treścią. Tekst jest zawsze w HTML. Nazwa pliku została, żeby nie ruszać importów czterech stron.
import { useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import Figura from '@/components/Figura';
import './Filary.css';

const MOTYWY = ['noc', 'pomarancz', 'brzoskwinia', 'noc'];
// Zakres liczb nie łamie się na łączniku.
const razem = (t) => t.split(/(\d+-\d+)/).map((cz, i) => (i % 2 ? <span key={i} style={{ whiteSpace: 'nowrap' }}>{cz}</span> : cz));
const DOMYSLNE = ['wzrost', 'podium', 'klaster', 'linki'];

export default function ServiceCarousel({ tag, title, subtitle, items }) {
  const jezyk = useLocale();
  const pl = jezyk === 'pl';
  const [otwarty, setOtwarty] = useState(0);
  const zegar = useRef(0);
  const w = (item, pole) => (pl ? item[pole] : (item[`${pole}En`] || item[pole]));

  // Krótka zwłoka: przejazd myszą przez panele nie otwiera każdego po drodze.
  const zamiar = (i) => (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(zegar.current);
    zegar.current = setTimeout(() => setOtwarty(i), 90);
  };

  return (
    <section className="filary">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{tag}</div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <div className="filary-rzad" style={{ '--ile': items.length }} onPointerLeave={() => clearTimeout(zegar.current)}>
          {items.map((item, i) => (
            <article
              key={w(item, 'title')}
              className="filar"
              data-motyw={item.motyw || MOTYWY[i % MOTYWY.length]}
              data-otwarty={otwarty === i ? '' : undefined}
              data-grzbiet={w(item, 'metric')}
              style={{ '--nr': i, '--za': i > otwarty ? 1 : 0 }}
              onPointerEnter={zamiar(i)}
            >
              <div className="filar-tresc">
                {item.number && <p className="filar-etykieta">{w(item, 'number')}</p>}
                <div className="filar-metryka">{w(item, 'metric')}</div>
                <h3>{w(item, 'title')}</h3>
                <p>{razem(w(item, 'description'))}</p>
              </div>
              <div className="filar-figura"><Figura nazwa={item.figura || DOMYSLNE[i % DOMYSLNE.length]} /></div>
              <button
                type="button"
                className="filar-przycisk"
                aria-expanded={otwarty === i}
                aria-label={`${{ pl: 'Pokaż', de: 'Anzeigen' }[jezyk] || 'Show'}: ${w(item, 'title')}`}
                onClick={() => setOtwarty(i)}
                onFocus={() => setOtwarty(i)}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
