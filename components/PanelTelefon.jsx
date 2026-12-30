'use client';

// Blok „Na telefonie też” na stronie panelu (24.12.2026): prawdziwe ekrany demo w widoku aplikacji,
// zrobione z publicznego https://panel.ai-seo-company.pl/demo (User-Agent aplikacji), firma przykładowa.
import Image from 'next/image';
import { Reveal } from './ScrollReveal';
import './PanelTelefon.css';

const EKRANY = [
  ['przeglad', 'Przegląd zapytań na telefonie', 'Enquiries overview on a phone'],
  ['akceptacje', 'Akceptacja artykułu jednym dotknięciem', 'Approving an article with one tap'],
  ['ai', 'Widoczność firmy w odpowiedziach AI', 'Company visibility in AI answers'],
];

export default function PanelTelefon({ lang }) {
  const pl = lang === 'pl';
  return (
    <Reveal className="panel-telefon">
      <div className="panel-telefon-tekst">
        <h2>{pl ? 'Na telefonie też' : 'On your phone too'}</h2>
        <p>
          {pl
            ? 'Panel działa w przeglądarce telefonu bez instalowania aplikacji. Zapytania z ostatnich dni i sprawy do akceptacji sprawdzisz w dwie minuty.'
            : 'The portal works in your phone browser without installing an app. You can check recent enquiries and pending approvals in two minutes.'}
        </p>
        <span className="panel-telefon-pigulka">{pl ? 'Aplikacja na iOS i Androida: wkrótce' : 'iOS and Android app: coming soon'}</span>
        <small>{pl ? 'Ekrany z demo, dane przykładowe.' : 'Screens from the demo, sample data.'}</small>
      </div>
      <div className="panel-telefon-ekrany">
        {EKRANY.map(([plik, altPl, altEn]) => (
          <Image
            key={plik}
            className={`panel-telefon-ekran panel-telefon-ekran--${plik}`}
            src={`/images/panel/aplikacja/${pl ? 'pl' : 'en'}-${plik}.webp`}
            alt={pl ? `${altPl} (dane przykładowe)` : `${altEn} (sample data)`}
            width={520}
            height={1133}
            unoptimized
          />
        ))}
      </div>
    </Reveal>
  );
}
