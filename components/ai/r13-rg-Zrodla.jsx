'use client';
// Runda 13: cztery źródła, z których model składa odpowiedź. Wskazane źródło zapala swój fragment
// przykładowej odpowiedzi (firma wymyślona). `children` to nagłówek sekcji.
import { useState } from 'react';
import useWejscie from '@/components/nowa/r13-useWejscie';
import '@/app/r13/ai.css';

const T = {
  pl: {
    model: 'Odpowiedź asystenta', nota: 'przykład',
    fragmenty: ['Na Woli sprawdź firmę Stolarnia Demo.', 'Robi kuchnie i szafy na wymiar.', 'Adres i telefon są wszędzie takie same.', 'Ma wizytówkę w Mapach Google z opiniami.'],
    grube: [3, 3, 3, 2],
    zrodla: ['katalogi i media', 'treści', 'dane firmy', 'strona i wizytówka'],
  },
  en: {
    model: 'Assistant answer', nota: 'example',
    fragmenty: ['In Wola, take a look at Stolarnia Demo.', 'They make made-to-measure kitchens and wardrobes.', 'Their address and phone match everywhere.', 'They have a Google Maps profile with reviews.'],
    grube: [4, 4, 3, 3],
    zrodla: ['directories and media', 'content', 'business data', 'website and profile'],
  },
  de: {
    model: 'Antwort des Assistenten', nota: 'Beispiel',
    fragmenty: ['In Wola lohnt sich ein Blick auf Stolarnia Demo.', 'Der Betrieb baut Küchen und Schränke nach Maß.', 'Adresse und Telefon sind überall gleich.', 'Er hat ein Google-Profil mit Bewertungen.'],
    grube: [3, 3, 2, 3],
    zrodla: ['Verzeichnisse und Medien', 'Inhalte', 'Firmendaten', 'Website und Profil'],
  },
};

export default function ZrodlaOdpowiedzi({ punkty, lang = 'pl', children }) {
  const t = T[lang] || T.pl;
  const [w, ustaw] = useState(0);
  const ref = useWejscie(0.35);
  return (
    <div className="rg-zr">
      <div className="rg-zr-lewa">
        {children}
        <figure className="rg-zr-odp" ref={ref} data-bez-wejscia="">
          <figcaption>{t.model} <span>{t.nota}</span></figcaption>
          <p>{t.fragmenty.map((f, i) => <span key={f} data-on={w === i ? '' : undefined} style={{ '--i': i }}>{f} </span>)}</p>
        </figure>
      </div>
      <ul className="rg-zr-lista">
        {punkty.map((d, i) => {
          const slowa = d.split(' ');
          const n = t.grube[i] ?? 2;
          return (
            <li key={d} data-on={w === i ? '' : undefined}>
              <button type="button" aria-pressed={w === i} onClick={() => ustaw(i)} onFocus={() => ustaw(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && ustaw(i)}>
                <span className="rg-zr-txt"><b>{slowa.slice(0, n).join(' ')}</b> {slowa.slice(n).join(' ')}</span>
                <span className="rg-zr-skad">{t.zrodla[i]}</span>
                <span className="rg-zr-kopia" aria-hidden="true">{t.fragmenty[i]}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
