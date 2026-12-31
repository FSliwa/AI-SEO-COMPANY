// Zespół na „O nas” (PL, EN, DE). Role i zakres prac potwierdza właściciel; nazwisko i zdjęcie tylko za zgodą osoby.
// zgoda: true dopiero po jej odpowiedzi. Bez zgody osoba jest widoczna wyłącznie w podglądzie lokalnym
// (NEXT_PUBLIC_PODGLAD_ZESPOLU=1 npm run build). Tej zmiennej nie ustawiać na Vercel.
// zdjecie: plik z public/images/zespol/ (kwadrat, min. 800 x 800 px); bez zdjęcia stoją inicjały.
const OSOBY = [
  {
    id: 'patryk', imie: 'Patryk Nowocin', zgoda: true, zdjecie: null,
    rola: { pl: 'Projektowanie', en: 'Design', de: 'Design' },
    opis: {
      pl: 'Projektuje panel klienta i wygląd strony: układ, przyciski, drogę do telefonu i formularza.',
      en: 'Designs the client portal and the look of your website: layout, buttons and the path to the phone and the form.',
      de: 'Gestaltet das Kundenportal und das Aussehen Ihrer Website: Aufbau, Schaltflächen und den Weg zu Telefon und Formular.',
    },
  },
  {
    id: 'jan', imie: 'Jan Kacprzyński', zgoda: true, zdjecie: null,
    rola: { pl: 'Treści', en: 'Content', de: 'Inhalte' },
    opis: {
      pl: 'Pisze artykuły i opisy usług pod frazy ustalone dla Twojej firmy.',
      en: 'Writes articles and service pages for the keywords agreed for your business.',
      de: 'Schreibt Artikel und Leistungsseiten zu den Keywords, die für Ihr Unternehmen vereinbart sind.',
    },
  },
  {
    id: 'kacper', imie: 'Kacper Gołębiewski', zgoda: true, zdjecie: null,
    rola: { pl: 'SEO i jakość treści', en: 'SEO and content quality', de: 'SEO und Textqualität' },
    opis: {
      pl: 'Dobiera frazy, sprawdza każdy tekst w źródłach i publikuje go na stronie.',
      en: 'Picks the keywords, checks every text against its sources and publishes it on the site.',
      de: 'Wählt die Keywords aus, prüft jeden Text anhand der Quellen und veröffentlicht ihn auf der Website.',
    },
  },
  {
    id: 'przemyslaw', imie: 'Przemysław Kozieł', zgoda: true, zdjecie: null,
    rola: { pl: 'Operacje i automatyzacje', en: 'Operations and automation', de: 'Abläufe und Automatisierung' },
    opis: {
      pl: 'Pilnuje zadań i terminów, automatyzuje powtarzalną pracę.',
      en: 'Keeps tasks and deadlines on track and automates repetitive work.',
      de: 'Behält Aufgaben und Termine im Blick und automatisiert wiederkehrende Arbeit.',
    },
  },
];

// Droga tekstu: kto robi który krok. Pas pokazuje się tylko wtedy, gdy widać obie osoby.
const DROGA = {
  tytul: { pl: 'Jedna osoba pisze, druga sprawdza fakty', en: 'One person writes, another checks the facts', de: 'Eine Person schreibt, eine andere prüft die Fakten' },
  kroki: [
    ['kacper', { pl: 'Frazy', en: 'Keywords', de: 'Keywords' }],
    ['jan', { pl: 'Tekst', en: 'Text', de: 'Text' }],
    ['kacper', { pl: 'Fakty w źródłach', en: 'Facts in the sources', de: 'Fakten in den Quellen' }],
    ['kacper', { pl: 'Publikacja', en: 'Publishing', de: 'Publikation' }],
  ],
};

const PODGLAD = process.env.NEXT_PUBLIC_PODGLAD_ZESPOLU === '1';

export function zespol(lang) {
  const j = lang === 'pl' || lang === 'de' ? lang : 'en';
  const widoczne = OSOBY.filter((o) => o.zgoda || PODGLAD);
  const imie = Object.fromEntries(widoczne.map((o) => [o.id, o.imie.split(' ')[0]]));
  return {
    osoby: widoczne.map((o) => ({ id: o.id, imie: o.imie, inicjaly: o.imie.split(' ').map((s) => s[0]).join(''), zdjecie: o.zdjecie, rola: o.rola[j], opis: o.opis[j] })),
    droga: DROGA.kroki.every(([id]) => imie[id])
      ? { tytul: DROGA.tytul[j], kroki: DROGA.kroki.map(([id, co]) => ({ co: co[j], kto: imie[id] })) }
      : null,
  };
}
