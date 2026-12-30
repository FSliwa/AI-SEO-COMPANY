'use client';

// Drobne elementy darmowych narzędzi: wskaźnik oceny 0-100, postęp oczekiwania, pasek trybu demo.

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { DEMO } from '@/lib/narzedziaApi';
import { tekstPotwierdzenia } from '@/lib/narzedziaPotwierdzenie';
import Zwin from './Zwin';
import KrokZnak from './KrokZnak';
import st from './narzedzia.module.css';

export function kolorOceny(w) {
  if (w >= 80) return 'dobra';
  if (w >= 50) return 'srednia';
  return 'slaba';
}

/** Pierścień z oceną 0-100 (SVG, bez biblioteki). */
export function Ocena({ wynik, podpis, maly = false }) {
  const en = useLocale() === 'en';
  const r = 52;
  const obwod = 2 * Math.PI * r;
  const w = Math.max(0, Math.min(100, Number(wynik) || 0));
  return (
    <div className={`narz-ocena narz-ocena--${kolorOceny(w)}${maly ? ' narz-ocena--mala' : ''}`} role="img" aria-label={`${podpis ? `${podpis}: ` : ''}${w} ${en ? 'out of' : 'na'} 100`}>
      <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
        <circle cx="60" cy="60" r={r} className="narz-ocena-tlo" />
        <circle cx="60" cy="60" r={r} className="narz-ocena-luk" strokeDasharray={obwod} strokeDashoffset={obwod * (1 - w / 100)} />
      </svg>
      <span className="narz-ocena-liczba" aria-hidden="true" style={{ '--cel': w }}>{w}</span>
      {podpis && <span className="narz-ocena-podpis" aria-hidden="true">{podpis}</span>}
    </div>
  );
}

/** Kroki oczekiwania: przełączają się co `co` ms (czas orientacyjny), ostatni czeka na wynik.
 *  18.11.2026 (anim-system): blok rozwija się (Zwin, 400 ms), więc formularz nie skacze o 260-400 px. */
export function Postep({ kroki, co = 6000 }) {
  const en = useLocale() === 'en';
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => Math.min(x + 1, kroki.length - 1)), co);
    return () => clearInterval(t);
  }, [kroki.length, co]);
  return (
    <Zwin otwarte className={st.postepOkno}>
    <div className={st.postepBlok}>
      <div className={st.pasek} style={{ '--p': (i + 0.5) / kroki.length }} aria-hidden="true"><i /></div>
      <ol className="narz-postep narz-postep--znaki" style={{ '--krok-czas': `${co}ms` }}>
        {kroki.map((k, n) => (
          <li key={k} className={n < i ? 'zrobione' : n === i ? 'teraz' : ''} aria-current={n === i ? 'step' : undefined}>
            <KrokZnak />
            {k}
          </li>
        ))}
      </ol>
      <p className="sr-only" aria-live="polite">{en ? `Step ${i + 1} of ${kroki.length}: ${kroki[i]}` : `Krok ${i + 1} z ${kroki.length}: ${kroki[i]}`}</p>
      {/* Szkielet wyniku: tylko kształty, rezerwuje miejsce i uspokaja czekanie (aria-hidden, shimmer w CSS). */}
      <div className={st.szkielet} aria-hidden="true">
        <span className={st.szkPierscien} />
        <span className={st.szkLinie}><i /><i /><i /></span>
      </div>
    </div>
    </Zwin>
  );
}

export function PasekDemo() {
  const en = useLocale() === 'en';
  if (!DEMO) return null;
  return <p className="narz-demo" role="note">{en ? 'Demo mode: sample data, no connection to the panel.' : 'Tryb demo: przykładowe dane, bez połączenia z panelem.'}</p>;
}

/** Potwierdzenie po bramce, widoczne nad pełnym wynikiem (bramka znika razem z atrapą).
 *  tylkoRaport (12.11.2026, Z-K5, autorytet): wynik był widoczny bez e-maila, bramka tylko wysłała raport. */
export function Odblokowano({ newsletter, tylkoRaport = false, mailOk, demo = false }) {
  const en = useLocale() === 'en';
  // Przykład DEMO: nikt nie podał adresu i nic nie wyszło, więc bez „wysłaliśmy e-mailem”.
  if (demo) {
    return (
      <div className="narz-bramka narz-bramka--gotowe r-stan" role="status">
        <p className="narz-bramka-tytul">{en ? 'Example (DEMO): sample data, not a result for your website.' : 'Przykład (DEMO): dane pokazowe, to nie jest wynik Twojej strony.'}</p>
      </div>
    );
  }
  const potw = tekstPotwierdzenia({ lang: en ? 'en' : 'pl', tylkoRaport, mailOk }); // mailOk === false: raport nie wyszedł
  return (
    <div className="narz-bramka narz-bramka--gotowe r-stan" role="status">
      <p className="narz-bramka-tytul">{potw.tytul}</p>
      {newsletter === 'pending' && <p className="narz-bramka-opis">{en ? 'Check your inbox and confirm your newsletter signup. Without confirmation we will not send any issue.' : 'Sprawdź skrzynkę i potwierdź zapis do newslettera. Bez potwierdzenia nie wyślemy żadnego wydania.'}</p>}
    </div>
  );
}
