'use client';

// Bramka e-mail darmowych narzędzi (9.11.2026). Stoi ZA pierwszym, prawdziwym wynikiem: najpierw
// użytkownik dostaje ocenę i kilka konkretów (zaangażowanie i ciekawość są wtedy najwyższe),
// potem jedno pole e-mail odblokowuje resztę w tym samym miejscu i wysyła raport.
// - Pełny wynik nie jest w przeglądarce przed bramką: panel zwraca tylko podgląd (zamazana część
//   to atrapa układu, nie dane), więc obejście CSS niczego nie odsłoni.
// - Zgoda na wysłanie wyniku jest konieczna (wynik idzie e-mailem); newsletter to osobny,
//   niezaznaczony checkbox: wynik nie zależy od zapisu (RODO art. 7 ust. 4, decyzja Filipa 9.11.2026).
// - Zdarzenia: narzedzie_bramka (widok), generate_lead (odblokowanie), newsletter_zapis.
// - 12.11.2026 (decyzje właściciela Z-K5, autorytet): prop tylkoRaport = cały wynik jest już widoczny
//   bez e-maila, bramka tylko wysyła raport. Zmienia domyślny przycisk i teksty potwierdzenia (bez
//   „pokaż pełny wynik”). Domyślnie false: audyt, widoczność i makieta bez zmian.
// - 18.11.2026 (anim-system): formularz zwija się (Zwin, 200 ms) zamiast znikać skokiem, potwierdzenie wchodzi
//   (.r-stan), wiersz błędu rozwija się (Zwin + .narz-blad z app/ruch.css), przycisk ma aria-busy.

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { track } from '@/lib/track';
import { odblokuj } from '@/lib/narzedziaApi';
import { tekstPotwierdzenia } from '@/lib/narzedziaPotwierdzenie';
import { ODBIORCY, ODBIORCY_EN, ZGODA_NEWSLETTER, ZGODA_NEWSLETTER_EN } from '@/lib/zgodyNarzedzi';
import Zwin from './Zwin';
import { SIEDZIBA } from '@/lib/firma';

export default function BramkaEmail({ narzedzie, id = null, naglowek, opis, korzysci = [], przycisk, dane, parametry = null, konkurenci, dodatkowePola = null, onOdblokowano, tylkoRaport = false }) {
  const lang = useLocale();
  const en = lang === 'en';
  przycisk = przycisk ?? (tylkoRaport ? (en ? 'Send the report' : 'Wyślij raport') : (en ? 'Send and show the full result' : 'Wyślij i pokaż pełny wynik'));
  const [stan, setStan] = useState({ status: 'idle', blad: null });
  const ref = useRef(null);
  const widziana = useRef(false);
  const potwRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver((w) => {
      if (w.some((x) => x.isIntersecting) && !widziana.current) {
        widziana.current = true;
        track('narzedzie_bramka', { narzedzie });
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [narzedzie]);

  async function wyslij(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newsletter = fd.get('newsletter') === 'on';
    const body = {
      narzedzie,
      ...(id ? { id } : {}),
      email: String(fd.get('email') || ''),
      zgodaWynik: fd.get('zgodaWynik') === 'on',
      newsletter,
      nick: String(fd.get('nick') || ''),
      lang: en ? 'en' : 'pl',
      ...(dane ? { dane } : {}),
      ...(parametry ? { parametry } : {}),
      ...(konkurenci ? { konkurenci: konkurenci(fd) } : {}),
    };
    setStan((x) => ({ status: 'loading', blad: x.blad })); // tekst poprzedniego błędu zostaje na czas zwijania
    const r = await odblokuj(body);
    if (!r.ok) {
      setStan({ status: 'error', blad: r.blad });
      return;
    }
    track('generate_lead', { lead_source: 'tool_gate', event_category: 'Narzędzia', plan: narzedzie, currency: en ? 'EUR' : 'PLN', value: en ? 12 : 50 });
    if (newsletter) track('newsletter_zapis', { zrodlo: narzedzie });
    // mailOk (opcjonalne pole panelu): false = wynik pokazany, ale wiadomość nie wyszła; undefined = wysłano.
    setStan({ status: 'done', blad: null, newsletter: r.newsletter, mailOk: r.mailOk });
    onOdblokowano?.(r.pelny, r.newsletter, r.mailOk);
  }

  const gotowe = stan.status === 'done';
  // Po wysłaniu fokus idzie na potwierdzenie (formularz traci przycisk, bez tego fokus ląduje na BODY).
  useEffect(() => { if (gotowe) potwRef.current?.focus({ preventScroll: true }); }, [gotowe]);
  // tylkoRaport: formularz NIE zwija się (zmiana 1032 -> 90 px dawała CLS 0,17 / 0,72), tylko zostaje na miejscu
  // z wyłączonymi polami i potwierdzeniem w nagłówku; wysokość bramki prawie się nie zmienia.
  // Gdy e-mail nie wyszedł (mailOk === false), formularz zostaje aktywny, żeby dało się spróbować ponownie.
  const potw = tekstPotwierdzenia({ lang: en ? 'en' : 'pl', tylkoRaport, mailOk: stan.mailOk });
  const zostaje = tylkoRaport && gotowe && potw.wyslano;
  const tytulPotw = potw.tytul;
  const potwierdzenie = (
    <div className="narz-bramka narz-bramka--gotowe r-stan" role="status" ref={potwRef} tabIndex={-1}>
        <p className="narz-bramka-tytul">{tytulPotw}</p>
        {stan.newsletter === 'pending' && <p className="narz-bramka-opis">{en ? 'Check your inbox and confirm your newsletter signup. Without confirmation we will not send any issue.' : 'Sprawdź skrzynkę i potwierdź zapis do newslettera. Bez potwierdzenia nie wyślemy żadnego wydania.'}</p>}
      </div>
  );

  return (
    <>
    <Zwin otwarte={tylkoRaport ? true : !gotowe} wejscie={false}>
    <form ref={ref} className={`narz-bramka${zostaje ? ' narz-bramka--gotowe' : ''}`} onSubmit={wyslij} aria-labelledby={`bramka-${narzedzie}`}>
      <div className="narz-bramka-glowa">
        <span className="narz-bramka-ikona" aria-hidden="true">
          <svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
        </span>
        <div>
          {zostaje
            ? <p id={`bramka-${narzedzie}`} className="narz-bramka-tytul" role="status" ref={potwRef} tabIndex={-1}>{tytulPotw}</p>
            : <p id={`bramka-${narzedzie}`} className="narz-bramka-tytul">{naglowek}</p>}
          {opis && <p className="narz-bramka-opis">{zostaje && stan.newsletter === 'pending' ? (en ? 'Check your inbox and confirm your newsletter signup. Without confirmation we will not send any issue.' : 'Sprawdź skrzynkę i potwierdź zapis do newslettera. Bez potwierdzenia nie wyślemy żadnego wydania.') : opis}</p>}
        </div>
      </div>
      {korzysci.length > 0 && (
        <ul className="narz-bramka-korzysci">
          {korzysci.map((k) => <li key={k}>{k}</li>)}
        </ul>
      )}
      {dodatkowePola}
      <div className="narz-bramka-wiersz">
        <label htmlFor={`email-${narzedzie}`} className="sr-only">{en ? 'Email address' : 'Adres e-mail'}</label>
        <input id={`email-${narzedzie}`} name="email" type="email" aria-describedby={stan.status === 'error' ? `bramka-${narzedzie}-blad` : undefined} required maxLength={200} disabled={zostaje} autoComplete="email" inputMode="email" placeholder={en ? 'you@example.com' : 'twoj@email.pl'} className="narz-pole" />
        <button type="submit" aria-describedby={stan.status === 'error' ? `bramka-${narzedzie}-blad` : undefined} className="btn btn-primary" disabled={stan.status === 'loading' || zostaje} aria-busy={stan.status === 'loading' ? 'true' : undefined} data-cta={`narzedzie_${narzedzie}_odblokuj`}>
          {stan.status === 'loading' ? (en ? 'Sending…' : 'Wysyłam…') : zostaje ? (en ? 'Sent' : 'Wysłano') : przycisk}
        </button>
      </div>
      <Zwin otwarte={stan.status === 'error' || (tylkoRaport && gotowe && !potw.wyslano)}><p id={`bramka-${narzedzie}-blad`} role="alert" className="narz-blad">{stan.status === 'error' ? stan.blad : tytulPotw}</p></Zwin>
      {/* Pole-pułapka dla botów: ukryte dla ludzi i czytników ekranu. */}
      <input name="nick" tabIndex={-1} autoComplete="off" aria-hidden="true" className="narz-pulapka" />
      <label className="narz-zgoda">
        <input type="checkbox" name="zgodaWynik" required disabled={zostaje} />
        {en ? (
          <span>
            Email me this result. Controller: AI SIGNALS COMPANY P.S.A. ({SIEDZIBA.ulica}, Warsaw, Poland). We will use your data to send the result and answer your questions, and delete it after 60 days. Recipients: {ODBIORCY_EN[narzedzie]}. Details in the <Link href="/cookies">privacy policy</Link>.
          </span>
        ) : (
        <span>
          Wyślijcie mi ten wynik e-mailem. Administrator: AI SIGNALS COMPANY P.S.A. ({SIEDZIBA.ulica}, Warszawa). Dane wykorzystamy, żeby wysłać wynik i odpowiedzieć na pytania, i usuniemy po 60 dniach. Odbiorcy: {ODBIORCY[narzedzie]}. Szczegóły w <Link href="/cookies">polityce prywatności</Link>.
        </span>
        )}
      </label>
      <label className="narz-zgoda narz-zgoda--newsletter">
        <input type="checkbox" name="newsletter" disabled={zostaje} />
        <span>{(en ? ZGODA_NEWSLETTER_EN : ZGODA_NEWSLETTER).tekst}</span>
      </label>
      <p className="narz-bramka-mikro">{tylkoRaport ? (en ? 'The report reaches your inbox within a minute.' : 'Raport przychodzi na skrzynkę w ciągu minuty.') : (en ? 'The report reaches your inbox within a minute. You will also see the full result right here.' : 'Raport przychodzi na skrzynkę w ciągu minuty. Pełny wynik zobaczysz też od razu tutaj.')}</p>
    </form>
    </Zwin>
    {gotowe && !tylkoRaport && potwierdzenie}
    </>
  );
}
