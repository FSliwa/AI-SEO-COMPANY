// Filary usługi (runda 12, 30.12.2026). Koniec grzbietów z obróconym napisem: wszystkie filary widać naraz,
// w siatce 7/5 i 5/7, każdy z metryką, tekstem i przedmiotem „przed i po” z jego własnej treści
// (R12Przedmiot). Nazwa pliku została, żeby nie ruszać importów.
import { useLocale } from 'next-intl';
import { klasaH2 } from '@/lib/klasaH1';
import Figura from '@/components/Figura';
import R12Przedmiot from './R12Przedmiot';
import { rodzajPrzedmiotu } from './R12Rodzaj';
import './Filary.css';

const MOTYWY = ['noc', 'pomarancz', 'brzoskwinia', 'noc'];
// Zakres liczb nie łamie się na łączniku.
const razem = (t) => t.split(/(\d+-\d+)/).map((cz, i) => (i % 2 ? <span key={i} style={{ whiteSpace: 'nowrap' }}>{cz}</span> : cz));
const DOMYSLNE = ['wzrost', 'podium', 'klaster', 'linki'];

export default function ServiceCarousel({ tag, title, subtitle, items }) {
  const pl = useLocale() === 'pl';
  const w = (item, pole) => (pl ? item[pole] : (item[`${pole}En`] || item[pole]));

  return (
    <section className="filary">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{tag}</div>
          <h2 className={klasaH2(title)}>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <div className="fl" data-ile={items.length}>
          {items.map((item, i) => {
            const rodzaj = rodzajPrzedmiotu(`${w(item, 'title')} ${w(item, 'metric')}`);
            return (
              <article key={w(item, 'title')} className="fl-pole" data-motyw={item.motyw || MOTYWY[i % MOTYWY.length]}>
                <div className="fl-tresc">
                  {item.number && <p className="fl-etykieta">{w(item, 'number')}</p>}
                  <div className="fl-metryka">{w(item, 'metric')}</div>
                  <h3>{w(item, 'title')}</h3>
                  <p className="fl-opis">{razem(w(item, 'description'))}</p>
                </div>
                <div className="fl-przedmiot">
                  {rodzaj ? <R12Przedmiot rodzaj={rodzaj} /> : <Figura nazwa={item.figura || DOMYSLNE[i % DOMYSLNE.length]} />}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
