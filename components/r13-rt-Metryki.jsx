'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import '@/app/r13/tresc.css';

// Trzy metryki nad jednym oknem strony, które pokazuje zjawisko. Teksty (children) są listą z serwera.
const ID = ['LCP', 'CLS', 'INP'];

export default function Metryki({ en = false, children }) {
  const [wybor, setWybor] = useState(0);
  const [bieg, setBieg] = useState(0);
  const pas = useRef(null);
  const t = en
    ? { przyklad: 'example', graj: 'Play', znow: 'Play again', grupa: 'Metric', prog: 'limit', send: 'Send form', ad: 'Advertisement', menu: 'Menu', pozycje: ['Services', 'Pricing', 'Contact'], opis: ['The largest element shows up last.', 'The button moves just before the click.', 'The menu opens late after the tap.'], head: 'Spring offer' }
    : { przyklad: 'przykład', graj: 'Pokaż', znow: 'Pokaż jeszcze raz', grupa: 'Metryka', prog: 'próg', send: 'Wyślij formularz', ad: 'Reklama', menu: 'Menu', pozycje: ['Usługi', 'Cennik', 'Kontakt'], opis: ['Największy element pojawia się ostatni.', 'Przycisk ucieka tuż przed kliknięciem.', 'Menu otwiera się z opóźnieniem po dotknięciu.'], head: 'Wiosenna oferta' };
  const wybierz = (i) => { setWybor(i); setBieg((b) => b + 1); };
  const klawisz = (e) => {
    const k = { ArrowRight: wybor + 1, ArrowLeft: wybor - 1, Home: 0, End: 2 }[e.key];
    if (k === undefined) return;
    e.preventDefault();
    const i = (k + 3) % 3;
    wybierz(i);
    pas.current.querySelectorAll('[role="tab"]')[i].focus();
  };

  return (
    <div className="rt-cwv" data-wybor={wybor} data-bez-wejscia="">
      <div className="rt-zakladki" role="tablist" aria-label={t.grupa} ref={pas} onKeyDown={klawisz}>
        <span className="rt-znacznik" aria-hidden="true" />
        {ID.map((id, i) => (
          <button key={id} type="button" role="tab" aria-selected={wybor === i} tabIndex={wybor === i ? 0 : -1} onClick={() => wybierz(i)}>{id}</button>
        ))}
      </div>

      <div className="rt-pokaz">
        <div className="rt-okno" aria-hidden="true">
          <div className="rt-pasek-adresu"><i /><i /><i /><span>{t.przyklad}</span></div>
          <div className="rt-strona" key={`${wybor}-${bieg}`} data-gra={bieg ? '' : undefined}>
            {wybor === 0 && (
              <>
                <p className="rt-str-h">{t.head}</p>
                <span className="rt-str-obraz"><Image src="/projects/mosaic/fix-a-v2.webp" width={1200} height={520} sizes="(min-width: 1921px) 780px, (min-width: 700px) 520px, 90vw" alt="" /></span>
              </>
            )}
            {wybor === 1 && (
              <>
                <p className="rt-str-h">{t.head}</p>
                <span className="rt-str-reklama">{t.ad}</span>
                <span className="rt-str-cel" />
                <span className="rt-str-guzik">{t.send}</span>
                <span className="rt-palec" />
              </>
            )}
            {wybor === 2 && (
              <>
                <span className="rt-str-menu">{t.menu}</span>
                <span className="rt-str-lista">{t.pozycje.map((p) => <span key={p}>{p}</span>)}</span>
                <span className="rt-palec" />
              </>
            )}
          </div>
          <div className="rt-os" key={`os-${wybor}-${bieg}`} data-gra={bieg ? '' : undefined}>
            <span className="rt-os-tor"><i /><em /></span>
            <span className="rt-os-prog">{t.prog} {['2,5 s', '0,1', '200 ms'][wybor].replace(',', en ? '.' : ',')}</span>
          </div>
        </div>
        <div className="rt-bok">
          <p className="rt-co">{t.opis[wybor]}</p>
          <button type="button" className="rt-graj" onClick={() => setBieg((b) => b + 1)}>
            <span aria-hidden="true">▶</span> {bieg ? t.znow : t.graj}
          </button>
        </div>
      </div>

      {children}
    </div>
  );
}
