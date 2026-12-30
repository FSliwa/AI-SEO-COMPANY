'use client';

// Pytania są wspólne dla nowego i starego układu (30.12.2026): components/nowa/Pytania.jsx. Ten plik tylko zamienia dawne propsy:
// - faqData: [{ question, questionEn, answer, answerEn, id, idEn }] - id to stała kotwica (#id i #id-odp),
// - extraSchema: pytania tylko w danych FAQPage (bez renderowania), schema={false}: bez danych strukturalnych,
// - sectionId: id sekcji, stopkaLink: { href, label } pod listą. wariant i waska nie mają już znaczenia.
// Poprzednia wersja: commit 9398fd6.
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import Pytania from '../nowa/Pytania';
import Strefa from '../nowa/Strefa';

export default function AppleFaq({ faqData, title = 'Najczęstsze Pytania', extraSchema = [], schema = true, sectionId, stopkaLink }) {
  const lang = useLocale();
  const tekst = (pl, en) => (lang === 'pl' ? pl : (en || pl));
  const wpis = (f) => ({ id: (lang === 'pl' ? f.id : (f.idEn ?? f.id)) || undefined, pytanie: tekst(f.question, f.questionEn), odpowiedz: tekst(f.answer, f.answerEn) });
  return (
    <Strefa>
      <Pytania
        tytul={title}
        pytania={faqData.map(wpis)}
        tylkoSchemat={extraSchema.map(wpis)}
        lang={lang}
        schemat={schema}
        kotwica={sectionId}
        dol={stopkaLink ? <Link href={stopkaLink.href} className="odnosnik" data-cta="home_faq_comparisons">{stopkaLink.label}</Link> : undefined}
      />
    </Strefa>
  );
}
