import Image from 'next/image';
import Ikona from './Ikony';

// Cztery przedmioty do pól usług. Płaskie kształty w kolorach marki, bez liczb i zmyślonych tekstów.
const Kreski = ({ w }) => w.map((x, i) => <span className="nu-kreska" style={{ '--w': `${x}%` }} key={i} />);

// a) Wyniki wyszukiwania: czarny pasek (my) wspina się na pierwsze miejsce, reszta zsuwa się o jedno.
function Wyniki() {
  return (
    <div className="nu-rys nu-wyniki" aria-hidden="true">
      <div className="nu-szukaj"><Ikona nazwa="lupa" /><span className="nu-kreska" /><i /></div>
      <ol className="nu-lista">
        <li className="nu-wynik nu-my">
          <span className="nu-logo"><Ikona nazwa="sluchawka" /></span>
          <span className="nu-linie"><Kreski w={[62, 86]} /></span>
        </li>
        {[[48, 78], [56, 68], [40, 82], [52, 72]].map((w, i) => (
          <li className={`nu-wynik nu-w${i + 1}`} key={i}>
            <span className="nu-kulka" />
            <span className="nu-linie"><Kreski w={w} /></span>
          </li>
        ))}
      </ol>
    </div>
  );
}

// b) Pytanie i odpowiedź modelu: jeden fragment odpowiedzi (Twoja firma) zapala się na pomarańczowo.
function Rozmowa() {
  return (
    <div className="nu-rys nu-rozmowa" aria-hidden="true">
      <div className="nu-pytanie"><Kreski w={[100, 64]} /></div>
      <div className="nu-odpowiedz">
        <Kreski w={[92, 100, 76]} />
        <span className="nu-zdanie">
          <span className="nu-kreska" />
          <span className="nu-firma"><span className="nu-logo"><Ikona nazwa="sluchawka" /></span><span className="nu-kreska" /></span>
        </span>
        <Kreski w={[96, 84, 90, 58]} />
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
function Marka() {
  return (
    <div className="nu-rys nu-marka" aria-hidden="true">
      <svg className="nu-znak" viewBox="96 18 968 935" focusable="false">
        <g className="nu-siatka">
          <circle cx="420" cy="318" r="292" />
          <circle cx="420" cy="318" r="188" />
          <circle cx="420" cy="318" r="470" />
          <circle cx="855.2" cy="883.4" r="61" />
          <circle cx="156" cy="884" r="52" />
          <circle cx="1010" cy="350" r="51" />
          <path d="M-900 318H2100M-900 791H2100M-900 689H2100M420-700V1600M712-700V1600M128-700V1600" />
          <path d="M-40 1304L700-282M46-258L1360 1440" />
        </g>
        <image href="/nowa/znak-bez-tla-kolor-na-jasne.svg" x="96" y="18" width="968" height="935" />
      </svg>
      <div className="nu-probki"><span /><span /><span /><span /></div>
    </div>
  );
}

export default function RysunekUslugi({ id, lang }) {
  if (id === 'seo') return <Wyniki />;
  if (id === 'ai') return <Rozmowa />;
  if (id === 'www') return <Strony lang={lang} />;
  return <Marka />;
}
