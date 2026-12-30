'use client';

// Droga z wyniku narzędzia do wyceny (UX2): przycisk prowadzi do formularza na tej samej stronie i wpisuje
// sprawdzony adres do pola wiadomości, żeby nie trzeba było go podawać drugi raz. Pola nie nadpisuje,
// jeżeli ktoś już coś w nim wpisał.
import { useLocale } from 'next-intl';
import { hash, przewinDoSekcji, sectionId } from '@/lib/anchors';
import { track } from '@/lib/track';

const TEKST = {
  pl: { przycisk: 'Wyceń naprawę', adres: (a) => `Strona: ${a}.` },
  en: { przycisk: 'Get a quote for the fix', adres: (a) => `Website: ${a}.` },
  de: { przycisk: 'Angebot für die Behebung', adres: (a) => `Website: ${a}.` },
};

export default function WycenNaprawe({ opis, narzedzie }) {
  const lang = useLocale();
  const t = TEKST[lang] || TEKST.pl;

  function doFormularza(e) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const pole = document.getElementById(sectionId('kontakt', lang))?.querySelector('textarea[name="message"]');
    if (!pole) return;
    e.preventDefault();
    const zAdresu = new URLSearchParams(window.location.search).get('url');
    const wpis = opis || (zAdresu ? t.adres(zAdresu) : '');
    if (wpis && !pole.value) pole.value = wpis;
    track('narzedzie_wycena', { narzedzie });
    przewinDoSekcji('kontakt', lang);
  }

  return (
    <div className="narz-wycen">
      <a href={hash('kontakt', lang)} className="btn btn-primary" onClick={doFormularza} data-cta="narzedzie_wynik_wycena">{t.przycisk}</a>
    </div>
  );
}
