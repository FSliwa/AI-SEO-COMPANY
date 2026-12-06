import { useCallback, useEffect } from 'react';
import { PANEL_URL } from '@/lib/narzedziaApi';
import { zapiszParametry } from '@/lib/narzedzia/parametrUrl';

// Osobisty link z follow-upu prospektingu (6.12.2026, trasa app/[locale]/r/[kod]/route.js): strona audytu dostaje
// ?r=<kod>. Dopiero ten skrypt w przeglądarce zgłasza panelowi wizytę (repo panelu: lib/linki.ts), więc skanery
// poczty bez JavaScriptu się nie liczą. Etapy: wejscie (karta widoczna przez 3 s), interakcja (pierwszy ruch wskaźnika,
// dotyk, kółko albo klawisz), audyt (kliknięcie „Sprawdź”). Skanery z prawdziwą przeglądarką (Safe Links i podobne)
// mogą dać „wejscie”, dlatego prospekting traktuje je jako słaby sygnał, a mocne to interakcja i audyt. Wysyłamy tylko kod i etap: bez ciasteczek i bez
// danych przeglądarki. Parametry r i url znikają z paska adresu, żeby skopiowany adres nie liczył się jako wizyta firmy.
const KOD = /^[a-z0-9]{6,12}$/;
const INTERAKCJE = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'keydown'];
const WEJSCIE_PO_MS = 3000;

// Stan modułu, nie komponentu: po przejściu na inną stronę i powrocie (remount bez przeładowania) kod i wysłane
// etapy zostają, więc „audyt” nadal się zgłosi. Po przeładowaniu karty stan znika (świadomie: bez sessionStorage).
let kodSesji = null;
const zgloszone = new Set();
// Znacznik dla konfiguracji GA w app/[locale]/layout.js: wejście z osobistego linku nie wysyła do Google ani kodu,
// ani domeny firmy (page_location bez r i url). Ustawiany przy ładowaniu modułu, przed hydratacją i przed usunięciem r.
if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('r')) {
  window.__aiscLinkOsobisty = true;
}

function zglos(kod, etap) {
  try {
    // text/plain = zwykłe żądanie CORS bez zapytania wstępnego; keepalive dowozi je także przy zamykaniu karty.
    fetch(`${PANEL_URL}/api/linki/${kod}`, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      keepalive: true,
      headers: { 'content-type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({ etap }),
    }).catch(() => {});
  } catch {
    // brak fetch albo blokada: wizyta po prostu się nie zapisze
  }
}

/** Zwraca funkcję do wywołania przy starcie audytu (etap „audyt”); bez parametru r nic nie robi. */
export function useLinkOsobisty() {
  const raz = useCallback((etap) => {
    if (!kodSesji || zgloszone.has(etap)) return;
    zgloszone.add(etap);
    zglos(kodSesji, etap);
  }, []);
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (!kodSesji) {
      const p = new URLSearchParams(window.location.search);
      const r = (p.get('r') || '').trim().toLowerCase();
      if (!p.has('r')) return undefined;
      // Przez zapiszParametry (stan historii null), żeby router Next przejął adres bez r i nie przywrócił go później.
      // setTimeout: Next podmienia history.replaceState w efekcie AppRouter, który przy pierwszym renderze rusza PO
      // efektach komponentów potomnych; wywołanie od razu ominęłoby router i odświeżenie przywróciłoby ?r= w adresie.
      // url (domena firmy) też znika: pole jest już wypełnione (useParametrUrl czyta adres przy montowaniu, przed tym
      // setTimeout), a domena firmy nie trafia do Google ze zmianą historii. Po „Sprawdź” wraca jak u każdego.
      setTimeout(() => zapiszParametry({ r: null, url: null }), 0);
      if (!KOD.test(r)) return undefined;
      kodSesji = r;
    }
    // wejscie: dopiero gdy karta była widoczna przez WEJSCIE_PO_MS (karta otwarta w tle czeka na pokazanie).
    let zegar = null;
    const odliczaj = () => {
      if (document.visibilityState !== 'visible') {
        clearTimeout(zegar);
        zegar = null;
      } else if (!zegar) {
        zegar = setTimeout(() => raz('wejscie'), WEJSCIE_PO_MS);
      }
    };
    odliczaj();
    document.addEventListener('visibilitychange', odliczaj);
    const przyRuchu = () => raz('interakcja');
    INTERAKCJE.forEach((z) => window.addEventListener(z, przyRuchu, { capture: true, passive: true, once: true }));
    return () => {
      clearTimeout(zegar);
      document.removeEventListener('visibilitychange', odliczaj);
      INTERAKCJE.forEach((z) => window.removeEventListener(z, przyRuchu, { capture: true }));
    };
  }, [raz]);
  return useCallback(() => raz('audyt'), [raz]);
}
