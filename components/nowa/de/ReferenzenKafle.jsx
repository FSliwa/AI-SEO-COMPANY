'use client';

// Liczby i teksty jak w components/de/ReferenzenLiveDe.jsx, dane z lib/useRealizacjeGsc.js.
// Krzywa: kliknięcia (ASE-BOT: wyświetlenia) klienta, tydzień po tygodniu narastająco.
import Image from 'next/image';
import { REFERENZEN } from '@/lib/de/referenzen';
import { useRealizacjeGsc } from '@/lib/useRealizacjeGsc';
import { sciezka } from '../krzywa';

const KOLA = {
  staniax: '/images/klienci/kolo-staniax.webp',
  madamethai: '/images/klienci/kolo-madame-thai.webp',
  tql: '/images/klienci/kolo-tql.webp',
};

const liczba = (n, miejsca) => new Intl.NumberFormat('de-DE', miejsca === undefined ? {} : { minimumFractionDigits: miejsca, maximumFractionDigits: miejsca }).format(miejsca === undefined ? Math.round(n) : n);
const wTys = (n) => (n >= 1000 ? `${liczba(n / 1000, n >= 10000 ? 1 : 2)} Tsd.` : liczba(n));
const dzien = (iso, rok) => { const [r, m, d] = iso.split('-'); return `${d}.${m}.${rok ? r : ''}`; };

function dane(r, m) {
  const impr = r.modus === 'impr';
  const tage = m.days || 92;
  const pos = m.position > 0 ? liczba(m.position, 1) : null;
  const [wert, tsd] = (impr ? wTys(m.totalImpr) : liczba(m.totalClicks)).split(' ');
  return {
    wert,
    tsd,
    einheit: impr ? 'Impressionen' : 'Klicks',
    text: impr
      ? `${liczba(m.totalClicks)} Klicks innerhalb von ${tage} Tagen in einer stark umkämpften internationalen Fintech-Nische.`
      : `${wTys(m.totalImpr)} Impressionen${pos ? ` bei durchschnittlicher Position ${pos}` : ''} in Google innerhalb von ${tage} Tagen.`,
    zeitraum: `${dzien(m.startDate)}-${dzien(m.endDate, true)}`,
  };
}

function ksztalt(seria, kolumna) {
  const suma = seria.reduce((a, w) => [...a, a[a.length - 1] + w[kolumna]], [0]);
  const max = suma[suma.length - 1] || 1;
  return suma.map((v) => v / max);
}

export default function ReferenzenKafle({ klienci }) {
  const gsc = useRealizacjeGsc();
  const lista = klienci ? klienci.map((id) => REFERENZEN.find((r) => r.id === id)).filter(Boolean) : REFERENZEN;
  return (
    <ul className="d-re-kafle">
      {lista.map((r, i) => {
        const d = dane(r, gsc.metryki[r.gscKey]);
        return (
          <li key={r.id} className={`d-re-kafel d-re-kafel--${i % 4}`}>
            <div className="d-re-gora">
              <p className="d-re-art">{r.art}</p>
              <p className="d-re-liczba">
                <span>{d.wert}</span>
                {d.tsd && <> <small>{d.tsd}</small></>}
              </p>
              <div className="d-re-fala">
                <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <path d={sciezka(ksztalt(gsc.serie[r.gscKey], r.modus === 'impr' ? 3 : 2))} />
                </svg>
                <span className="d-re-szczyt" aria-hidden="true" />
                <span className="kropka d-re-start" aria-hidden="true" />
                <span className={`d-re-logo${KOLA[r.id] ? '' : ' d-re-logo--napis'}`}>
                  {KOLA[r.id]
                    ? <Image unoptimized src={KOLA[r.id]} alt={r.name} width={120} height={120} />
                    : <Image unoptimized src={r.logo} alt={r.name} width={r.logoW} height={r.logoH} />}
                </span>
              </div>
            </div>
            <div className="d-re-dol">
              <p className="pasek d-re-pasek">{d.einheit} in Google</p>
              <p className="d-re-tekst">{d.text}</p>
              <p className="d-re-zrodlo">Zeitraum: {d.zeitraum}. Quelle: {r.quelle} <span>(GSC API)</span></p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
