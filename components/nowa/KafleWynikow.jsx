// Cztery kafle wyników w stylu kafelków z LinkedIn: „0 → N”, krzywa z prawdziwych danych (lib/nowa/odZera.js)
// od kropki startu przez drugie pole do logo klienta, biały pasek z podpisem. Krzywa rośnie przy wejściu w okno.
import './kafle-wynikow.css';
import Image from 'next/image';
import { OD_ZERA, OD_ZERA_KONIEC } from '@/lib/nowa/odZera';
import { HERO_NOWE } from '@/lib/nowa/hero';
import { probkuj, sciezka } from './krzywa';
import Ikona from './Ikony';

const KOLEJNOSC = ['madamethai', 'stefbud', 'tql', 'staniax'];
const OPIS = { pl: 'Wyniki klientów w Google', en: 'Client results in Google' };

export default function KafleWynikow({ lang }) {
  const jezyk = lang === 'pl' ? 'pl' : 'en';
  const t = HERO_NOWE[jezyk];
  const koniec = new Date(`${OD_ZERA_KONIEC}T12:00:00Z`);
  const data = (d, zRokiem) => `${d.getUTCDate()} ${t.miesiace[d.getUTCMonth()]}${zRokiem ? ` ${d.getUTCFullYear()}` : ''}`;
  const klienci = KOLEJNOSC.map((id) => OD_ZERA.find((k) => k.id === id));
  const od = new Date(`${klienci.map((k) => k.start).sort()[0]}T12:00:00Z`);
  // To samo zdanie co w hero strony głównej, bez zachęty do przesuwania kropki.
  const zrodlo = `${t.zrodlo(data(od, false), data(koniec, true)).split('Search Console.')[0]}Search Console.`;

  return (
    <section className="kw" aria-label={OPIS[jezyk]}>
      <ul className="kw-pola">
        {klienci.map((k) => {
          const wynik = k.suma28[k.suma28.length - 1];
          const ksztalt = probkuj(k.suma28).map((v) => v / wynik);
          const start = new Date(`${k.start}T12:00:00Z`);
          return (
            <li key={k.id} className={`kw-pole kw-pole--${k.id}`}>
              <div className="kw-napis">
                <p className="kw-klient">{k.nazwa}, {t.miesiace[start.getUTCMonth()]}-{t.miesiace[koniec.getUTCMonth()]} {koniec.getUTCFullYear()}</p>
                <p className="kw-liczba"><span>0</span> <Ikona nazwa="strzalka" /><span className="ukryte">-&gt;</span> <span>{wynik}</span></p>
              </div>
              <div className="kw-dol" aria-hidden="true" />
              <div className="kw-szczyt" aria-hidden="true" />
              <div className="kw-wykres" aria-hidden="true">
                <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false"><path d={sciezka(ksztalt)} /></svg>
                <span className="kropka" />
              </div>
              <span className="kw-logo"><Image unoptimized src={k.logo} alt="" width={120} height={120} /></span>
              <p className="pasek kw-pasek">{t.pasek}</p>
            </li>
          );
        })}
      </ul>
      <p className="szer przypis kw-zrodlo">{zrodlo}</p>
    </section>
  );
}
