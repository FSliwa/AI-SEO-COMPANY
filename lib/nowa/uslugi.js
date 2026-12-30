// Usługi na stronie głównej: teksty słowo w słowo z components/Services.jsx. Tag, H2, wstęp i filary są w messages/*.json (services).
// Fragment w tablicy opisu: ['b' | 'strong' | 'nw', tekst] to wyróżnienie albo brak łamania, reszta to zwykły tekst.
// Kolejność pól: SEO, widoczność w AI (tylko PL, jak dotąd), strona, marka.
export const USLUGI = {
  pl: [
    {
      id: 'seo', pole: 'pomarancz',
      h3: ['Optymalizacja i marketing wzrostu'],
      opis: ['Skuteczne pozycjonowanie stron, seo lokalne w Warszawie i całej Polsce, techniczna optymalizacja SEO oraz poprawa konwersji (CRO) napędzająca stabilny ruch z Google.'],
      punkty: ['Audyt SEO i analiza konkurencji', 'Content marketing & optymalizacja techniczna', 'Monitorowanie widoczności i konwersji'],
    },
    {
      id: 'ai', pole: 'czarne',
      h3: ['Pozycjonowanie w AI (GEO)'],
      opis: ['Klienci coraz częściej pytają ChatGPT i Gemini, jaką firmę wybrać. Mierzymy, czy modele wymieniają Twoją markę w odpowiedziach na pytania Twoich klientów, i poprawiamy strony, z których korzystają. Pomiar co tydzień w panelu.'],
      link: { href: '/pozycjonowanie-w-ai', tekst: 'Zobacz, jak działa pozycjonowanie w\u00a0AI' },
    },
    {
      id: 'www', pole: 'brzoskwinia',
      h3: ['Projektowanie stron i sklepów internetowych'],
      opis: ['Tworzymy responsywne, niezwykle szybkie strony internetowe (UX/UI), zoptymalizowane pod najwyższe współczynniki konwersji i estetykę premium.'],
      punkty: ['Makiety UX/UI w Figma', 'Programowanie (Next.js & React)', 'Integracje z CRM i systemami płatności'],
    },
    {
      id: 'marka', pole: 'biale',
      h3: ['Strategia i identyfikacja marki'],
      opis: ['Projektujemy spójną tożsamość wizualną: logo, system kolorystyczny, typografię oraz kompletną księgę znaku dostosowaną do wymagań cyfrowych.'],
      punkty: ['Projektowanie logo & sygnetu', 'Brand guidelines & styleguide', 'Materiały marketingowe i social media'],
    },
  ],
  en: [
    {
      id: 'seo', pole: 'pomarancz',
      h3: ['Growth Marketing & Search Optimization'],
      opis: ['High-impact search engine positioning, local ', ['b', 'SEO services'], ', and technical ', ['b', 'SEO optimization service'], ' driving stable growth. We are recognized among top ', ['strong', 'search engine optimization companies'], '.'],
      punkty: ['SEO audit & competitor analysis', 'Content in marketing & technical SEO', 'Visibility & conversion tracking'],
    },
    {
      id: 'www', pole: 'czarne',
      h3: ['Web Design & ', ['nw', 'E-Commerce'], ' Development'],
      opis: ['As a full-service marketing agency, we engineer responsive, high-speed websites (UX/UI), optimized for top conversion rates and premium aesthetic appeal.'],
      punkty: ['UX/UI Wireframes in Figma', 'Development (Next.js & React)', 'CRM & payment system integrations'],
    },
    {
      id: 'marka', pole: 'brzoskwinia',
      h3: ['Brand Strategy & Visual Identity'],
      opis: ['We design the part ', ['strong', 'search engine optimisation agencies'], ' usually outsource: cohesive visual identities - logo systems, color palettes, typography, and comprehensive digital brand guidelines.'],
      punkty: ['Logo & mark system design', 'Brand guidelines & styleguide', 'Marketing assets & social media'],
    },
  ],
};
