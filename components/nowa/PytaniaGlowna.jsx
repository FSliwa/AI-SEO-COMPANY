import { Link } from './Lacze';
import { FAQ_GLOWNA } from '@/lib/nowa/pytaniaGlowna';
import { HOME_FAQ } from '@/lib/de/home';
import Pytania from './Pytania';
import Ikona from './Ikony';

// Pytania strony głównej (dawniej components/HomeFaq.jsx, DE: HomeDe.jsx). FAQPage = pytania widoczne: PL 6, EN 5 (bez tylkoPl).
export default function PytaniaGlowna({ lang }) {
  const pl = lang === 'pl';
  const de = lang === 'de';
  // DE: własne pytania i link jak w components/de/HomeDe.jsx.
  const pytania = de ? HOME_FAQ.map((f) => ({ id: f.id, pytanie: f.frage, odpowiedz: f.antwort })) : (pl ? FAQ_GLOWNA : FAQ_GLOWNA.filter((f) => !f.tylkoPl))
    .map((f) => ({ id: f.id, pytanie: pl ? f.question : f.questionEn || f.question, odpowiedz: pl ? f.answer : f.answerEn || f.answer }));
  return (
    <Pytania
      lang={lang}
      tytul={de ? 'Häufige Fragen zur Zusammenarbeit' : pl ? 'Najczęstsze pytania o współpracę' : 'Frequently Asked Questions'}
      pytania={pytania}
      dol={(
        <Link href="/porownania" className="py-dalej" data-cta="home_faq_comparisons">
          <span>{de ? 'SEO-Abrechnungsmodelle und Agentur-Alternativen im Vergleich' : pl ? 'Porównaj modele rozliczeń SEO przed wyborem wykonawcy' : 'Compare SEO pricing models before choosing an agency'}</span>
          <Ikona nazwa="strzalka" />
        </Link>
      )}
    />
  );
}
