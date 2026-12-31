// Runda 13 (31.12.2026): pięć sekcji poradnika o wyborze agencji (umowa, raporty, koszt, freelancer, sprawdzanie).
// Komponenty serwerowe: tekst to te same napisy HTML z lib/porownania*.js, w tej samej kolejności. Stany to zwykłe
// radio i checkboxy (style w app/r13/porownania.css), więc działają bez JavaScriptu.
import Image from 'next/image';
import { RpWejscie } from './RpKlient';
import styles from './porownania.module.css';
import '@/app/r13/porownania.css';

/** Dzieli HTML sekcji na: przed listą, pozycje listy, po liście. */
export function rozbierzListe(html) {
  const m = /^([\s\S]*?)<(ol|ul)>([\s\S]*?)<\/\2>([\s\S]*)$/.exec(html || '');
  if (!m) return null;
  return { przed: m[1], lista: m[2], pozycje: [...m[3].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((x) => x[1]), po: m[4] };
}

/** Owija podane fragmenty zdania w <span data-f>, żeby przełącznik mógł je podświetlić. Słowa bez zmian. */
function zaznacz(html, frazy) {
  return frazy.reduce((h, f, i) => h.replace(f, `<span data-f="${i + 1}">${f}</span>`), html || '');
}

const Tekst = ({ html, className = '' }) => (html ? <div className={`${styles.tresc} rp-tekst ${className}`} dangerouslySetInnerHTML={{ __html: html }} /> : null);

function Pas({ s, klasa, children }) {
  return (
    <div id={s.id} className={`rp-pas ${klasa}`} role="region" aria-labelledby={`${s.id}-naglowek`}>
      <h2 id={`${s.id}-naglowek`} className={`${styles.h2} rp-h2`}>{s.h2}</h2>
      {children}
    </div>
  );
}

const Ptaszek = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m5 13 4.5 4.5L19 7.5" /></svg>
);

/* ---------- Umowa: jeden dokument, zapisy do odhaczenia ---------- */
export function RpUmowa({ sekcja: s, czesci, locale, dodatki }) {
  const piecz = locale === 'en' ? 'in contract' : 'w umowie';
  return (
    <Pas s={s} klasa="rp-umowa">
      <Tekst html={czesci.przed} />
      <div className="rp-dok">
        <div className="rp-tor" aria-hidden="true">{czesci.pozycje.map((_, i) => <span key={i}><i /></span>)}</div>
        <ol className="rp-zapisy">
          {czesci.pozycje.map((li, i) => (
            <li key={i}>
              <input type="checkbox" id={`${s.id}-z${i}`} aria-labelledby={`${s.id}-t${i}`} />
              <label htmlFor={`${s.id}-z${i}`} className="rp-hit" aria-hidden="true" />
              <span className="rp-kratka" aria-hidden="true"><Ptaszek /></span>
              <div id={`${s.id}-t${i}`} className={`${styles.tresc} rp-zapis`} dangerouslySetInnerHTML={{ __html: li }} />
              <span className="rp-piecz" aria-hidden="true">{piecz}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="rp-po">
        <Tekst html={czesci.po} />
        {dodatki}
      </div>
    </Pas>
  );
}

/* ---------- Raporty: tekst i okno panelu z trzema widokami (zrzuty z publicznego dema) ---------- */
const WIDOKI = {
  pl: {
    frazy: ['co agencja zrobiła', 'co się zmieniło w wynikach', 'co zrobi w kolejnym miesiącu'],
    nazwy: ['Co zrobiła', 'Co się zmieniło', 'Co dalej'], pliki: ['zmiany', 'przeglad', 'dzialania'], katalog: '', grupa: 'Widok panelu', przyklad: 'przykład',
  },
  en: {
    frazy: ['what the agency did', 'what changed in the results', 'what it will do next month'],
    nazwy: ['What was done', 'What changed', 'What is next'], pliki: ['zmiany', 'przeglad', 'dzialania'], katalog: 'en/', grupa: 'Portal view', przyklad: 'example',
  },
};

export function RpRaporty({ sekcja: s, locale }) {
  const w = WIDOKI[locale === 'en' ? 'en' : 'pl'];
  return (
    <Pas s={s} klasa="rp-raporty">
      <Tekst html={zaznacz(s.html, w.frazy)} />
      <div className="rp-okno">
        <fieldset className="rp-karty" aria-label={w.grupa}>
          {w.nazwy.map((n, i) => (
            <label key={n}><input type="radio" name={`${s.id}-widok`} className={`rp-r${i + 1}`} defaultChecked={i === 0} /><span>{n}</span></label>
          ))}
        </fieldset>
        <div className="rp-ekrany" data-bez-wejscia="">
          {w.pliki.map((p, i) => (
            <Image key={p} className={`rp-ekran rp-ekran--${i + 1}`} src={`/images/panel/${w.katalog}${p}.webp`} alt="" width={1600} height={1025} unoptimized />
          ))}
        </div>
        <span className="rp-przyklad" aria-hidden="true">{w.przyklad}</span>
      </div>
    </Pas>
  );
}

/* ---------- Koszt i freelancer: dwa pola z kwotami z własnych akapitów, słupki w proporcji ---------- */
// h = wysokość słupka jako część najwyższej kwoty na tej skali, od = dół słupka (widełki).
const KWOTY = {
  'ile-kosztuje': {
    pl: {
      frazy: ['490 zł netto miesięcznie', '1 900 zł netto miesięcznie', '2 000-3 500 zł miesięcznie'],
      opcje: [
        { liczba: '490 zł', opis: 'sama wizytówka Google, netto miesięcznie', nazwa: 'wizytówka', h: 490 / 3500 },
        { liczba: '1 900 zł', opis: 'nasz SEO Standard, netto miesięcznie', nazwa: 'SEO Standard', h: 1900 / 3500, start: true },
        { liczba: '2 000-3 500 zł', opis: 'typowy budżet małej i średniej firmy', nazwa: 'typowy budżet', h: 1, od: 2000 / 3500 },
      ],
    },
    en: {
      frazy: ['PLN 490 (€115) net per month', 'PLN 1,900 (€450) net per month', 'PLN 2,000-3,500 per month'],
      opcje: [
        { liczba: 'PLN 490', opis: 'Google Business Profile only, net per month', nazwa: 'profile only', h: 490 / 3500 },
        { liczba: 'PLN 1,900', opis: 'our SEO Standard, net per month', nazwa: 'SEO Standard', h: 1900 / 3500, start: true },
        { liczba: 'PLN 2,000-3,500', opis: 'typical budget of a small or mid-sized company', nazwa: 'typical budget', h: 1, od: 2000 / 3500 },
      ],
    },
  },
  'agencja-czy-freelancer': {
    pl: {
      frazy: ['2 050 zł', '3 209 USD miesięcznie', '1 349 USD'],
      opcje: [
        { liczba: '2 050 zł', opis: 'średnie zlecenie SEO w Useme, 2025', nazwa: 'zlecenie w Useme', luzem: true, start: true },
        { liczba: '3 209 USD', opis: 'agencje, średnio miesięcznie (Ahrefs)', nazwa: 'agencje', h: 1 },
        { liczba: '1 349 USD', opis: 'freelancerzy, średnio miesięcznie (Ahrefs)', nazwa: 'freelancerzy', h: 1349 / 3209 },
      ],
    },
    en: {
      frazy: ['PLN 2,050', 'USD 3,209 per month', 'USD 1,349'],
      // Kolejność fraz jak w opcjach: Useme, agencje, freelancerzy.
      opcje: [
        { liczba: 'PLN 2,050', opis: 'average SEO job at Useme, 2025', nazwa: 'Useme job', luzem: true, start: true },
        { liczba: 'USD 3,209', opis: 'agencies, monthly average (Ahrefs)', nazwa: 'agencies', h: 1 },
        { liczba: 'USD 1,349', opis: 'freelancers, monthly average (Ahrefs)', nazwa: 'freelancers', h: 1349 / 3209 },
      ],
    },
  },
};

export const maKwoty = (id) => Boolean(KWOTY[id]);

export function RpKoszt({ sekcja: s, locale }) {
  const k = KWOTY[s.id][locale === 'en' ? 'en' : 'pl'];
  return (
    <Pas s={s} klasa={`rp-koszt ${s.id === 'ile-kosztuje' ? 'rp-koszt--a' : 'rp-koszt--b'}`}>
      <RpWejscie className="rp-skala">
        <div className="rp-odczyt" aria-hidden="true">
          {k.opcje.map((o, i) => <p key={o.liczba} className={`rp-o${i + 1}`}><b>{o.liczba}</b><span>{o.opis}</span></p>)}
        </div>
        <fieldset className="rp-slupki" aria-label={s.h2}>
          {k.opcje.map((o, i) => (
            <label key={o.liczba} className={o.luzem ? 'rp-slupek rp-slupek--luzem' : 'rp-slupek'} style={{ '--h': o.h ?? 0, '--od': o.od ?? 0, '--i': i }}>
              <input type="radio" name={`${s.id}-kwota`} className={`rp-r${i + 1}`} defaultChecked={Boolean(o.start)} aria-label={`${o.liczba}, ${o.opis}`} />
              {!o.luzem && <span className="rp-slup" aria-hidden="true"><i /><b>{o.liczba}</b></span>}
              <span className="rp-nazwa" aria-hidden="true">{o.luzem ? `${o.liczba}, ${o.nazwa}` : o.nazwa}</span>
            </label>
          ))}
        </fieldset>
      </RpWejscie>
      <Tekst html={zaznacz(s.html, k.frazy)} />
    </Pas>
  );
}

/* ---------- Sprawdzanie agencji: scena z rysunkiem, pod nią czynności z listy ---------- */
const NAPISY = {
  pl: {
    opinia: 'krytyczna opinia', odpowiedz: 'odpowiedź agencji', liczba: 'liczba opinii', daty: 'ich daty', klient: 'opinia klienta', kto: 'da się sprawdzić, kto pisał',
    fraza: 'agencja SEO', inna: 'inna strona', tej: 'ta agencja?', pytanie: 'Co wiesz o tej agencji?', zrodlo: 'strona źródłowa', powoluje: 'na co się powołuje', przyklad: 'przykład', grupa: 'Co sprawdzić',
  },
  en: {
    opinia: 'critical review', odpowiedz: 'agency reply', liczba: 'how many', daty: 'their dates', klient: 'client review', kto: 'identity can be verified',
    fraza: 'SEO agency', inna: 'other website', tej: 'this agency?', pytanie: 'What do you know about them?', zrodlo: 'cited page', powoluje: 'what it cites', przyklad: 'example', grupa: 'What to check',
  },
};

function Rysunki({ t }) {
  return (
    <>
      <div className="rp-rys rp-rys--1">
        <div className="rp-dymek"><span className="rp-gwiazdki">★<i>★★★★</i></span><b>{t.opinia}</b></div>
        <div className="rp-dymek rp-dymek--odp"><b>{t.odpowiedz}</b></div>
        <p className="rp-os-dat"><b>{t.liczba}</b><span><i /><i /><i /><i /><i /><i /><i /></span><b>{t.daty}</b></p>
      </div>
      <div className="rp-rys rp-rys--2">
        <div className="rp-profil">
          <b>Clutch</b>
          <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="32" fill="#111111" /><circle cx="32" cy="25" r="10" fill="#FBE6DD" /><path d="M13 53c3-11 10-16 19-16s16 5 19 16" fill="#FBE6DD" /></svg>
          <span>{t.klient}</span>
        </div>
        <span className="rp-lacznik" />
        <div className="rp-pewne"><span><Ptaszek /></span><b>{t.kto}</b></div>
      </div>
      <div className="rp-rys rp-rys--3">
        <p className="rp-szukaj"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg>{t.fraza}</p>
        <p className="rp-wynik"><i>1</i>{t.inna}</p>
        <p className="rp-wynik"><i>2</i>{t.inna}</p>
        <p className="rp-wynik rp-wynik--tej"><i>?</i>{t.tej}</p>
      </div>
      <div className="rp-rys rp-rys--4">
        <p className="rp-pytanie">{t.pytanie}</p>
        <div className="rp-model">
          <p><b>ChatGPT</b><b>Perplexity</b></p>
          <p className="rp-zrodla"><span>{t.zrodlo}</span><span>{t.zrodlo}</span><span>{t.zrodlo}</span></p>
          <p className="rp-podpis">{t.powoluje}</p>
        </div>
      </div>
    </>
  );
}

export function RpSprawdz({ sekcja: s, czesci, locale }) {
  const t = NAPISY[locale === 'en' ? 'en' : 'pl'];
  return (
    <Pas s={s} klasa="rp-sprawdz">
      <Tekst html={czesci.przed} />
      <RpWejscie className="rp-scena" prog={0.35} aria-hidden="true">
        <Rysunki t={t} />
        <span className="rp-przyklad">{t.przyklad}</span>
      </RpWejscie>
      <ul className="rp-czynnosci">
        {czesci.pozycje.map((li, i) => (
          <li key={i}>
            <input type="radio" name={`${s.id}-co`} className={`rp-r${i + 1}`} id={`${s.id}-c${i}`} defaultChecked={i === 0} aria-labelledby={`${s.id}-t${i}`} />
            <label htmlFor={`${s.id}-c${i}`} className="rp-hit" aria-hidden="true" />
            <div id={`${s.id}-t${i}`} className={`${styles.tresc} rp-czynnosc`} dangerouslySetInnerHTML={{ __html: li }} />
          </li>
        ))}
      </ul>
      <Tekst html={czesci.po} className="rp-po" />
    </Pas>
  );
}
