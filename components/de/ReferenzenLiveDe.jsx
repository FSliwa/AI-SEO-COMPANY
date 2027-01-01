'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { RevealStagger, RevealItem } from '@/components/ScrollReveal';

function formatIntDe(n) {
  return new Intl.NumberFormat('de-DE').format(Math.round(n));
}

function formatImprDe(n) {
  if (n >= 1000) {
    const tsd = n / 1000;
    const digits = tsd >= 10 ? 1 : 2;
    return `${new Intl.NumberFormat('de-DE', { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(tsd)} Tsd.`;
  }
  return formatIntDe(n);
}

function formatDatumDe(iso, mitJahr = false) {
  if (!iso || typeof iso !== 'string') return '';
  const [y, m, d] = iso.split('-');
  if (!y || !m || !d) return iso;
  return mitJahr ? `${d}.${m}.${y}` : `${d}.${m}.`;
}

function liveKarte(r, m) {
  if (!m) return r;
  const zeitraum = m.startDate && m.endDate ? `${formatDatumDe(m.startDate)}-${formatDatumDe(m.endDate, true)}` : r.zeitraum;
  const pos = typeof m.position === 'number' && m.position > 0
    ? new Intl.NumberFormat('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(m.position)
    : null;
  const tage = m.days || 92;

  if (r.modus === 'impr') {
    return {
      ...r,
      zahl: `${formatImprDe(m.totalImpr)} Impressionen`,
      text: `${formatImprDe(m.totalImpr)} Impressionen und ${formatIntDe(m.totalClicks)} Klicks innerhalb von ${tage} Tagen in einer stark umkämpften internationalen Fintech-Nische.`,
      zeitraum,
    };
  }
  return {
    ...r,
    zahl: `${formatIntDe(m.totalClicks)} Klicks`,
    text: `${formatIntDe(m.totalClicks)} Klicks und ${formatImprDe(m.totalImpr)} Impressionen${pos ? ` bei durchschnittlicher Position ${pos}` : ''} in Google innerhalb von ${tage} Tagen.`,
    zeitraum,
  };
}

// „425 Klicks“ -> ['425', 'Klicks'], „19,6 Tsd. Impressionen“ -> ['19,6', 'Tsd. Impressionen'].
function teileZahl(zahl) {
  const m = /^([\d.,]+)\s+(.+)$/.exec(zahl || '');
  return m ? [m[1], m[2]] : [zahl, ''];
}

// Die große Zahl steht schon über dem Satz; beginnt der Satz mit derselben Angabe, entfällt die Wiederholung
// samt Bindewort („425 Klicks und …“, „233 Klicks, …“). Alle übrigen Wörter bleiben unverändert.
function ohneZahl(text, zahl) {
  if (!text || !zahl || !text.startsWith(zahl)) return text;
  return text.slice(zahl.length).replace(/^(?:[\s,]+|und\s+)+/, '');
}

export default function ReferenzenLiveDe({ liste }) {
  const [metryki, setMetryki] = useState(null);
  const [liveAktiv, setLiveAktiv] = useState(false);

  useEffect(() => {
    let aktiv = true;
    fetch('/api/realizacje-gsc')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!aktiv || !data?.ok || !data?.metryki) return;
        setMetryki(data.metryki);
        setLiveAktiv(data.zrodlo === 'gsc-na-zywo');
      })
      .catch(() => {});
    return () => {
      aktiv = false;
    };
  }, []);

  // Flache Karten (weiß, Rahmen, ohne Glas und Schatten); Layout in app/r7-de.css, .de-ref-*.
  return (
    <RevealStagger className={`de-ref-grid${liste.length === 4 ? ' de-ref-grid--4' : ''}`}>
      {liste.map((basis) => {
        const r = metryki && basis.gscKey ? liveKarte(basis, metryki[basis.gscKey]) : basis;
        const [wert, einheit] = teileZahl(r.zahl);
        return (
          <RevealItem key={r.id} className="de-ref-karte">
            <div className="de-ref-kopf">
              <Image unoptimized src={r.logo} alt={r.name} width={r.logoW} height={r.logoH} style={{ height: 'auto', width: 'auto', maxHeight: '2.125rem', maxWidth: '10rem', objectFit: 'contain' }} />
              <span className="de-ref-quelle">
                <span className="de-ref-punkt" data-live={liveAktiv ? '' : undefined} aria-hidden="true" />
                GSC API
              </span>
            </div>
            <div className="de-ref-art">{r.art}</div>
            <div className="de-ref-zahl">
              <span className="de-ref-wert">{wert}</span>{einheit && <> <span className="de-ref-einheit">{einheit}</span></>}
            </div>
            <p lang="de" className="de-ref-text">{ohneZahl(r.text, r.zahl)}</p>
            <p className="de-ref-fuss">Zeitraum: {r.zeitraum}. Quelle: {r.quelle}</p>
          </RevealItem>
        );
      })}
    </RevealStagger>
  );
}
