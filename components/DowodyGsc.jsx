'use client';

// Pas dowodów pod hero stron usług (runda 8, układ z rundy 9: bez pudełek, słupek = tydzień): te same dane i to samo okno co kafle na stronie głównej
// (lib/useRealizacjeGsc.js), żeby wynik klienta był widoczny przed cennikiem bez opuszczania strony.

import { useLocale } from 'next-intl';
import { dokladnie, okresGsc, odmianaPl } from '@/lib/formatGsc';
import { dzien } from '@/lib/nowa/portfolio';
import { useRealizacjeGsc } from '@/lib/useRealizacjeGsc';
import './DowodyGsc.css';

const KLIENCI = [
  { id: 'madamethai', nazwa: 'Madame Thai' },
  { id: 'stefbud', nazwa: 'Stef-Bud' },
  { id: 'staniax', nazwa: 'Staniax' },
];

export default function DowodyGsc() {
  const en = useLocale() === 'en';
  const { metryki, serie } = useRealizacjeGsc();
  const tytul = en ? 'Client results in Google' : 'Wyniki klientów w Google';
  return (
    <div className="dowody-gsc" role="region" aria-label={tytul}>
      <div className="container">
        <ul className="dowody-gsc-lista">
          {KLIENCI.map(({ id, nazwa }) => {
            const m = metryki[id];
            const tygodnie = serie[id];
            const max = Math.max(...tygodnie.map((t) => t[2]), 1);
            const n = tygodnie.length;
            // Podpisane są dwa słupki: ostatni i najwyższy (gdy nie stoi tuż obok). Resztę pokazuje dymek pod kursorem.
            const szczyt = tygodnie.findIndex((t) => t[2] === max);
            const opisane = szczyt >= 0 && n - 1 - szczyt > 1 ? [szczyt, n - 1] : [n - 1];
            return (
              <li key={id} className="dowody-gsc-karta" data-w-oknie="">
                <div className="dowody-gsc-slupki" aria-hidden="true">
                  {tygodnie.map((t, i) => <span key={t[0]} style={{ '--h': `${Math.max(3, Math.round((t[2] / max) * 100))}%`, '--i': i }} data-w={`${dzien(t[0], en ? 'en' : 'pl')}-${dzien(t[1], en ? 'en' : 'pl')}: ${dokladnie(t[2], en ? 'en' : 'pl')}`} />)}
                  {opisane.map((i) => <b key={i} style={{ '--h': `${Math.max(3, Math.round((tygodnie[i][2] / max) * 100))}%`, '--x': `${((i + 0.5) / n) * 100}%` }}>{dokladnie(tygodnie[i][2], en ? 'en' : 'pl')}</b>)}
                </div>
                <p className="dowody-gsc-os" aria-hidden="true"><span>{dzien(tygodnie[0][0], en ? 'en' : 'pl')}</span><span>{dzien(tygodnie[n - 1][1], en ? 'en' : 'pl')}</span></p>
                <span className="dowody-gsc-nazwa">{nazwa}</span>{' '}
                <strong className="dowody-gsc-liczba">{dokladnie(m.totalClicks, en ? 'en' : 'pl')}</strong>{' '}
                <span className="dowody-gsc-opis">
                  {en ? 'clicks from Google' : `${odmianaPl(m.totalClicks, 'kliknięcie', 'kliknięcia', 'kliknięć')} z Google`}
                </span>{' '}
                <span className="dowody-gsc-okres">{okresGsc(m.startDate, m.endDate, en ? 'en' : 'pl')}</span>
              </li>
            );
          })}
        </ul>
        <p className="dowody-gsc-zrodlo">
          {tytul}. {en ? 'Each bar is one week. Source: Google Search Console, total clicks in the dates shown.' : 'Słupek to jeden tydzień. Źródło: Google Search Console, suma kliknięć w podanych dniach.'}
        </p>
      </div>
    </div>
  );
}
