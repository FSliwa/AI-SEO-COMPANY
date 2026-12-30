// Miniatura pierwszej strony PDF na karcie szablonu w hubie (30.12.2026). Zastępuje rysunek z szarych kresek,
// który wyglądał jak niewczytany szkielet i był taki sam na każdej karcie. Obraz jest ozdobą: nazwę niesie tytuł karty.
import st from './narzedzia.module.css';

const Z_PODGLADEM = new Set(['brief-dla-copywritera', 'brief-strony-internetowej', 'checklista-e-e-a-t', 'checklista-migracji-strony', 'checklista-seo', 'checklista-wizytowki-google', 'content-plan', 'dane-strukturalne-json-ld', 'dobor-slow-kluczowych', 'linkowanie-wewnetrzne', 'raport-seo', 'szablon-analizy-konkurencji-seo', 'szablon-audytu-tresci', 'szablon-strategii-seo', 'umowa-na-pozycjonowanie', 'zapytanie-ofertowe-seo']);

export default function PodgladPdf({ slug, jezyk }) {
  const plik = slug.split('#')[0];
  const zmianaAgencji = plik === 'zmiana-agencji-seo' && jezyk !== 'de'; // ten PDF ma tylko wersje PL i EN
  if (!Z_PODGLADEM.has(plik) && !zmianaAgencji) return null;
  return (
    <div className={st.podgladPdf} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- gotowy mały WebP, bez optymalizatora */}
      <img src={`/images/narzedzia/szablony/${plik}-${jezyk === 'de' ? 'de' : jezyk === 'en' ? 'en' : 'pl'}.webp`} alt="" loading="lazy" decoding="async" />
    </div>
  );
}
