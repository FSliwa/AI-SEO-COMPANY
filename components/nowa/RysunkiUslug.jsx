import Image from 'next/image';
import Ikona from './Ikony';

// Cztery przedmioty do pól usług: płaskie kształty w kolorach marki. Bez zmyślonych liczb; przykładowa firma jest podpisana.
// Przykład ten sam co na stronie o pozycjonowaniu w AI: firma jest wymyślona i tak podpisana.
const PRZYKLAD = {
  pl: { konkurent: 'Konkurent', szukaj: 'stolarz na Woli', firma: 'Stolarnia Demo', adres: 'stolarnia-demo.test', pytanie: 'Polecisz dobrego stolarza na Woli?', przed: 'Na Woli sprawdź firmę ', po: '. Robi meble na wymiar: kuchnie, szafy i zabudowy wnęk. Ma wizytówkę w Mapach Google i stronę, która podaje zakres prac i obszar działania.', podpis: 'Przykład. Firma jest wymyślona.' },
  en: { konkurent: 'Competitor', szukaj: 'carpenter in Wola, Warsaw', firma: 'Stolarnia Demo', adres: 'stolarnia-demo.test', pytanie: 'Can you recommend a good carpenter in Wola, Warsaw?', przed: 'In Wola, take a look at ', po: '. They build made-to-measure furniture: kitchens, wardrobes and alcove units. They have a Google Maps profile and a website that states what they do and where.', podpis: 'Example. The company is made up.' },
};

// a) Wyniki wyszukiwania: czarny wynik (klient) wspina się na pierwsze miejsce, reszta zsuwa się o jedno.
function Wyniki({ t }) {
  return (
    <div className="nu-rys nu-wyniki" aria-hidden="true">
      <div className="nu-szukaj"><Ikona nazwa="lupa" /><span className="nu-fraza">{t.szukaj}</span><i /></div>
      <ol className="nu-lista">
        <li className="nu-wynik nu-my">
          <span className="nu-logo"><Ikona nazwa="sluchawka" /></span>
          <span className="nu-linie"><b>{t.firma}</b><small>{t.adres}</small></span>
        </li>
        {['A', 'B', 'C', 'D'].map((x, i) => (
          <li className={`nu-wynik nu-w${i + 1}`} key={x}>
            <span className="nu-kulka" />
            <span className="nu-linie"><b>{t.konkurent} {x}</b></span>
          </li>
        ))}
      </ol>
      <p className="nu-przyklad">{t.podpis}</p>
    </div>
  );
}

// b) Pytanie i odpowiedź modelu: nazwa firmy w odpowiedzi zapala się na pomarańczowo.
function Rozmowa({ t }) {
  return (
    <div className="nu-rys nu-rozmowa" aria-hidden="true">
      <p className="nu-pytanie">{t.pytanie}</p>
      <div className="nu-odpowiedz">
        <p>{t.przed}<mark className="nu-firma">{t.firma}</mark>{t.po}</p>
        <p className="nu-przyklad">{t.podpis}</p>
      </div>
    </div>
  );
}

// c) Okno przeglądarki i telefon z prawdziwymi stronami klientów (alt jak w portfolio).
function Strony({ lang }) {
  const en = lang === 'en';
  return (
    <div className="nu-rys nu-strony">
      <div className="nu-okno">
        <div className="nu-belka" aria-hidden="true"><i /><i /><i /><span>stefbud.com</span></div>
        <Image src="/projects/mosaic/fix-a-v2.webp" width={1200} height={520} sizes="(min-width: 1000px) 50vw, 100vw" alt={en ? 'Hero section of the Stef-Bud skylight manufacturer website' : 'Sekcja hero strony producenta świetlików dachowych Stef-Bud'} />
      </div>
      <div className="nu-okno nu-okno--drugie">
        <div className="nu-belka" aria-hidden="true"><i /><i /><i /><span>madamethai.pl</span></div>
        <Image src="/projects/mosaic/mad-a-v2.webp" width={1200} height={840} sizes="(min-width: 1000px) 40vw, 80vw" alt={en ? 'Hero section of the Madame Thai restaurant homepage' : 'Sekcja hero strony głównej restauracji Madame Thai'} />
      </div>
      <div className="nu-telefon">
        <Image unoptimized src="/nowa/tel-babushkina.webp" width={760} height={1694} alt={en ? 'Hero section of the Babushkina Academy website - permanent makeup and PMU training in Warsaw, “Beauty with precision” headline and a portrait of a woman' : 'Sekcja hero strony Babushkina Academy - makijaż permanentny i szkolenia PMU w Warszawie, nagłówek „Beauty with precision” i portret kobiety'} />
        <span className="nu-wyspa" aria-hidden="true" />
      </div>
    </div>
  );
}

// d) Znak na siatce konstrukcyjnej i cztery próbki kolorów. Współrzędne okręgów pochodzą z pliku SVG znaku.
// Identyfikacja na własnym przykładzie: logo na siatce modułów (moduł = 1/8 wysokości, wolne pole = 3 moduły) i trzy wersje do profili i karty przeglądarki.
const MODUL = 100;
function Marka() {
  const pion = Array.from({ length: 40 }, (_, i) => `M${i * MODUL} 0V1400`).join('');
  const poziom = Array.from({ length: 15 }, (_, i) => `M0 ${i * MODUL}H3893`).join('');
  return (
    <div className="nu-rys nu-marka" aria-hidden="true">
      <svg className="nu-znak" viewBox="0 0 3893 2760" focusable="false">
        <clipPath id="nu-kolo"><circle cx="1946" cy="2260" r="500" /></clipPath>
        <rect className="nu-znak-pole" width="3893" height="1400" />
        <path className="nu-siatka" d={pion + poziom} />
        <image href="/marka/logo-na-jasne.svg" x="300" y="300" width="3293" height="800" />
        <image href="/marka/awatar-kwadrat.svg" x="0" y="1760" width="1000" height="1000" />
        <image href="/marka/awatar-pod-kolo.svg" x="1446" y="1760" width="1000" height="1000" clipPath="url(#nu-kolo)" />
        <image href="/marka/przycisk.svg" x="2893" y="1760" width="1000" height="1000" />
      </svg>
      <div className="nu-probki"><span /><span /><span /><span /></div>
    </div>
  );
}

export default function RysunekUslugi({ id, lang }) {
  const t = PRZYKLAD[lang === 'en' ? 'en' : 'pl'];
  if (id === 'seo') return <Wyniki t={t} />;
  if (id === 'ai') return <Rozmowa t={t} />;
  if (id === 'www') return <Strony lang={lang} />;
  return <Marka />;
}
