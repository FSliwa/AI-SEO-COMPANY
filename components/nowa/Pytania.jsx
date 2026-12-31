import './pytania.css';
import { useId } from 'react';
import { hash } from '@/lib/anchors';
import Ikona from './Ikony';
import PytaniaAdres from './PytaniaAdres';

/* Pytania i odpowiedzi na brzoskwiniowym polu: po lewej przyklejony nagłówek, po prawej <details name>.
   - pytania: [{ id?, pytanie, odpowiedz }] - odpowiedz to napis HTML albo węzeł; id to stała kotwica (#id, #id-odp).
   - schemat: dane FAQPage (te same pola co dotąd w AppleFaq). Węzeł nie trafi do danych, chyba że wpis ma `tekst`.
   - tylkoSchemat: pytania dopisane tylko do danych FAQPage. dol: węzeł pod listą. kotwica: id całej sekcji (np. 'faq', 'pytania'). */
export default function Pytania({ tytul, pytania, tylkoSchemat = [], lang, dol, schemat = true, kotwica }) {
  const grupa = `pytania${useId()}`;
  const napis = (p) => (typeof p.odpowiedz === 'string' ? p.odpowiedz : p.tekst);
  const dane = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [...pytania, ...tylkoSchemat].filter(napis).map((p) => ({ '@type': 'Question', name: p.pytanie, acceptedAnswer: { '@type': 'Answer', text: napis(p) } })),
  };
  const t3 = (pl, en, de) => (lang === 'de' ? de : lang === 'pl' ? pl : en);

  return (
    <section className="py pole-brzoskwinia" id={kotwica}>
      {schemat && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dane) }} />}
      <div className="szer py-uklad">
        <div className="py-bok">
          <div className="py-przyklejone">
            <h2 className={`py-tytul${String(tytul).length > 34 ? ' h-dlugi' : ''}`}>{tytul}</h2>
            <p className="py-kontakt">
              <span>{t3('Masz inne pytanie?', 'Another question?', 'Noch eine Frage?')}</span>{' '}
              <a href={hash('kontakt', lang)} className="odnosnik" data-cta="faq_kontakt">{t3('Skontaktuj się z nami', 'Contact us', 'Kontaktieren Sie uns')}</a>
            </p>
          </div>
        </div>
        <div className="py-prawa">
          <div className="py-lista">
            {pytania.map((p, i) => (
              <details key={p.id ?? p.pytanie} className="py-p" name={grupa} open={i === 0}>
                <summary id={p.id}>
                  <span className="py-pytanie" dangerouslySetInnerHTML={{ __html: p.pytanie }} />
                  <span className="py-kolo"><Ikona nazwa="plus" /></span>
                </summary>
                <div className="py-odp tekst-z-linkami" id={p.id ? `${p.id}-odp` : undefined}>
                  {typeof p.odpowiedz === 'string' ? <p dangerouslySetInnerHTML={{ __html: p.odpowiedz }} /> : p.odpowiedz}
                </div>
              </details>
            ))}
          </div>
          {dol && <div className="py-dol">{dol}</div>}
        </div>
      </div>
      <PytaniaAdres />
    </section>
  );
}
