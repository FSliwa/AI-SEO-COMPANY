'use client';

import { useEffect, useRef, useState } from 'react';
import Figura from './Figura';
import { Link } from '@/i18n/routing';
import '@/app/r13/tresc.css';

// Spis treści bloga: miesiące z daty wpisu i jeden duży podgląd wskazanego wpisu.
// Wszystkie linki są w HTML; filtr tylko chowa wiersze.
export default function Spis({ wpisy, kategorie, wybrana, onWybierz, en }) {
  const [wskazany, setWskazany] = useState(null);
  const ref = useRef(null);
  const pasujace = wpisy.filter((w) => wybrana === 'all' || w.kat === wybrana);
  const kat = pasujace.length ? wybrana : 'all';
  const widoczny = (w) => kat === 'all' || w.kat === kat;
  const lista = wpisy.filter(widoczny);
  const w = lista.find((x) => x.slug === wskazany) || lista[0];
  const max = Math.max(...wpisy.map((x) => x.minuty || 0));

  const miesiace = [];
  wpisy.forEach((x) => {
    if (miesiace.at(-1)?.klucz !== x.miesiacKlucz) miesiace.push({ klucz: x.miesiacKlucz, nazwa: x.miesiac, rok: x.rok, wpisy: [] });
    miesiace.at(-1).wpisy.push(x);
  });

  // Bez myszy podgląd idzie za wierszem, który stoi w środku okna.
  useEffect(() => {
    if (window.matchMedia('(hover: hover)').matches || !('IntersectionObserver' in window)) return undefined;
    const o = new IntersectionObserver((e) => e.forEach((x) => { if (x.isIntersecting) setWskazany(x.target.dataset.slug); }), { rootMargin: '-48% 0px -48% 0px' });
    ref.current.querySelectorAll('[data-slug]').forEach((el) => o.observe(el));
    return () => o.disconnect();
  }, []);

  return (
    <div className="rt-spis" data-bez-wejscia="" ref={ref}>
      <div className="rt-filtr" role="group" aria-label={en ? 'Filter the index by topic' : 'Filtruj spis według tematu'}>
        {kategorie.filter((k) => k.id === 'all' || wpisy.some((x) => x.kat === k.id)).map((k) => (
          <button type="button" key={k.id} aria-pressed={kat === k.id} onClick={() => onWybierz(k.id)}>{k.etykieta}</button>
        ))}
      </div>

      {w && (
        <div className="rt-podglad-tor" aria-hidden="true">
          <div className="rt-podglad" data-motyw={w.motyw}>
            <p className="rt-podglad-meta"><span>{w.temat}</span><span>{w.data}</span></p>
            <div className="rt-podglad-zmiana" key={w.slug}>
              <span className="rt-podglad-rys"><Figura nazwa={w.figura} /></span>
              <p className="rt-podglad-tytul">{w.tytul}</p>
            </div>
            {w.minuty ? (
              <div className="rt-czas">
                <b>{w.minuty}<small> min</small></b>
                <span className="rt-czas-pas">{Array.from({ length: max }, (_, i) => <i key={i} data-wl={i < w.minuty ? '' : undefined} style={{ '--i': i }} />)}</span>
              </div>
            ) : null}
          </div>
        </div>
      )}

      <div className="rt-miesiace" key={kat} data-filtr={kat === 'all' ? undefined : ''}>
        {miesiace.map((m) => (
          <div className="rt-miesiac" key={m.klucz} hidden={!m.wpisy.some(widoczny) || undefined}>
            <p className="rt-miesiac-nazwa">{m.nazwa} <span>{m.rok}</span></p>
            <ul>
              {m.wpisy.map((x) => (
                <li
                  key={x.slug} data-slug={x.slug} data-motyw={x.motyw} hidden={!widoczny(x) || undefined}
                  data-teraz={x.slug === w?.slug ? '' : undefined}
                  data-pierwszy={x.slug === m.wpisy.find(widoczny)?.slug ? '' : undefined}
                  style={{ '--i': Math.min(lista.indexOf(x), 5) }}
                  onPointerEnter={(e) => { if (e.pointerType === 'mouse') setWskazany(x.slug); }}
                  onFocus={() => setWskazany(x.slug)}
                >
                  <span className="rt-rys" data-motyw={x.motyw} aria-hidden="true"><Figura nazwa={x.figura} /></span>
                  <p className="rt-tytul"><Link href={x.slug}>{x.tytul}</Link></p>
                  <span className="rt-temat">{x.temat}</span>
                  <span className="rt-dzien">{x.data}</span>
                  <span className="rt-min">{x.minuty ? `${x.minuty} min` : null}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
