// Mocny moment stron o AI (30.12.2026, runda 9): rozmowa z asystentem. Odpowiedź układa się zdanie po
// zdaniu razem z przewijaniem (animation-timeline), a nazwa firmy zaznacza się na pomarańczowo.
// To PRZYKŁAD i tak jest podpisany: firma „Stolarnia Demo” jest wymyślona (ta sama co w demo panelu).
// Bez hooków, więc działa w komponentach klienckich i serwerowych. Bez wsparcia i przy ograniczonym
// ruchu widać od razu całą odpowiedź.
import './ai.css';

const T = {
  pl: {
    etykieta: 'Przykład rozmowy',
    tytul: 'Klient pyta, a model odpowiada nazwą firmy',
    opis: 'O to chodzi w pozycjonowaniu w AI: żeby w takiej odpowiedzi padła Twoja firma.',
    ty: 'Pytanie klienta',
    pytanie: 'Polecisz dobrego stolarza na Woli?',
    model: 'Odpowiedź asystenta',
    firma: 'Stolarnia Demo',
    zdania: [
      (f) => <>Na Woli sprawdź firmę {f}.</>,
      () => <>Robi meble na wymiar: kuchnie, szafy i zabudowy wnęk.</>,
      () => <>Ma wizytówkę w Mapach Google i stronę, która podaje zakres prac i obszar działania.</>,
      () => <>Przed zamówieniem poproś o pomiar i wycenę na piśmie.</>,
    ],
    zrodlaTytul: 'Źródła odpowiedzi',
    zrodla: ['Wizytówka w Mapach Google', 'Katalog branżowy', 'Strona firmy'],
    nota: 'Przykład. Firma jest wymyślona, a odpowiedzi prawdziwych modeli wyglądają różnie i zmieniają się z czasem.',
  },
  en: {
    etykieta: 'Example conversation',
    tytul: 'A customer asks and the model answers with a company name',
    opis: 'This is the point of AI search optimization: your company named in an answer like this.',
    ty: 'Customer question',
    pytanie: 'Can you recommend a good carpenter in Wola, Warsaw?',
    model: 'Assistant answer',
    firma: 'Stolarnia Demo',
    zdania: [
      (f) => <>In Wola, take a look at {f}.</>,
      () => <>They build made-to-measure furniture: kitchens, wardrobes and alcove units.</>,
      () => <>They have a Google Maps profile and a website that states what they do and where.</>,
      () => <>Ask for measurements and a written quote before you order.</>,
    ],
    zrodlaTytul: 'Sources of the answer',
    zrodla: ['Google Maps profile', 'Industry directory', 'Company website'],
    nota: 'Example. The company is made up, and answers from real models differ and change over time.',
  },
  de: {
    etykieta: 'Beispielgespräch',
    tytul: 'Ein Kunde fragt und das Modell nennt eine Firma',
    opis: 'Darum geht es: Ihre Firma soll in einer solchen Antwort genannt werden.',
    ty: 'Frage eines Kunden',
    pytanie: 'Kannst du einen guten Schreiner im Warschauer Stadtteil Wola empfehlen?',
    model: 'Antwort des Assistenten',
    firma: 'Stolarnia Demo',
    zdania: [
      (f) => <>In Wola lohnt sich ein Blick auf {f}.</>,
      () => <>Der Betrieb baut Möbel nach Maß: Küchen, Schränke und Einbauten.</>,
      () => <>Er hat ein Profil in Google Maps und eine Website, die Leistungen und Einsatzgebiet nennt.</>,
      () => <>Bitten Sie vor der Bestellung um Aufmaß und ein schriftliches Angebot.</>,
    ],
    zrodlaTytul: 'Quellen der Antwort',
    zrodla: ['Profil in Google Maps', 'Branchenverzeichnis', 'Website der Firma'],
    nota: 'Beispiel. Die Firma ist erfunden; Antworten echter Modelle fallen unterschiedlich aus und ändern sich.',
  },
};

export default function Rozmowa({ lang = 'pl', Tytul = 'p' }) {
  const t = T[lang] || T.pl;
  const firma = <mark className="ro-firma">{t.firma}</mark>;
  return (
    <section className="ro w-ciemne" aria-label={t.etykieta}>
      <div className="ai-szer ro-siatka">
        <div className="ro-glowa">
          <p className="ro-etykieta">{t.etykieta}</p>
          <Tytul className="ro-tytul">{t.tytul}</Tytul>
          <p className="ro-opis">{t.opis}</p>
        </div>
        <figure className="ro-czat">
          <p className="ro-pytanie"><span className="sr-only">{t.ty}: </span>{t.pytanie}</p>
          <div className="ro-odp">
            <p className="ro-kto">{t.model}</p>
            <p className="ro-tekst">
              {t.zdania.map((z, i) => <span key={i} className="ro-zdanie" style={{ '--i': i }}>{z(firma)} </span>)}
            </p>
            <p className="ro-kto ro-kto--zrodla">{t.zrodlaTytul}</p>
            <ul className="ro-zrodla">
              {t.zrodla.map((z, i) => <li key={z} style={{ '--i': i }}>{z}</li>)}
            </ul>
          </div>
          <figcaption>{t.nota}</figcaption>
        </figure>
      </div>
    </section>
  );
}
