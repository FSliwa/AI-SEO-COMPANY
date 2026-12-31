// Miniatura pierwszej strony PDF na karcie szablonu w hubie (30.12.2026). Zastępuje rysunek z szarych kresek,
// który wyglądał jak niewczytany szkielet i był taki sam na każdej karcie. Obraz jest ozdobą: nazwę niesie tytuł karty.
import st from './narzedzia.module.css';

const Z_PODGLADEM = new Set(['brief-dla-copywritera', 'brief-strony-internetowej', 'checklista-e-e-a-t', 'checklista-migracji-strony', 'checklista-seo', 'checklista-wizytowki-google', 'content-plan', 'dane-strukturalne-json-ld', 'dobor-slow-kluczowych', 'linkowanie-wewnetrzne', 'raport-seo', 'szablon-analizy-konkurencji-seo', 'szablon-audytu-tresci', 'szablon-strategii-seo', 'umowa-na-pozycjonowanie', 'zapytanie-ofertowe-seo']);

// Niemieckie adresy wzorów mają własne nazwy, a pliki podglądów noszą nazwy polskie z dopiskiem -de.
const DE_NA_PLIK = {
  'seo-checkliste': 'checklista-seo', 'redaktionsplan-vorlage': 'content-plan', 'keyword-recherche-vorlage': 'dobor-slow-kluczowych',
  'e-e-a-t-checkliste': 'checklista-e-e-a-t', 'schema-markup-beispiele': 'dane-strukturalne-json-ld', 'seo-report-vorlage': 'raport-seo',
  'wettbewerbsanalyse-vorlage': 'szablon-analizy-konkurencji-seo', 'seo-strategie-vorlage': 'szablon-strategii-seo',
  'website-relaunch-checkliste': 'checklista-migracji-strony', 'seo-vertrag-checkliste': 'umowa-na-pozycjonowanie',
  'google-unternehmensprofil-checkliste': 'checklista-wizytowki-google', 'briefing-vorlage-texter': 'brief-dla-copywritera',
  'content-audit-vorlage': 'szablon-audytu-tresci', 'interne-verlinkung-vorlage': 'linkowanie-wewnetrzne',
  'website-briefing-vorlage': 'brief-strony-internetowej', 'seo-ausschreibung-vorlage': 'zapytanie-ofertowe-seo',
};

export default function PodgladPdf({ slug, jezyk }) {
  const nazwa = slug.split('#')[0];
  const plik = (jezyk === 'de' && DE_NA_PLIK[nazwa]) || nazwa;
  const zmianaAgencji = plik === 'zmiana-agencji-seo' && jezyk !== 'de'; // ten PDF ma tylko wersje PL i EN
  if (!Z_PODGLADEM.has(plik) && !zmianaAgencji) return null;
  return (
    <div className={st.podgladPdf} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- gotowy mały WebP, bez optymalizatora */}
      <img src={`/images/narzedzia/szablony/${plik}-${jezyk === 'de' ? 'de' : jezyk === 'en' ? 'en' : 'pl'}.webp`} alt="" loading="lazy" decoding="async" />
    </div>
  );
}
