import './kontakt.css';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { tr } from '@/lib/shellDe';
import { sectionId } from '@/lib/anchors';
import { GODZINY_TEKST } from '@/lib/godziny';
import { BIURO, ETYKIETY, adresLinia } from '@/lib/firma';
import { bezLamania } from '@/lib/nowa/bezLamania';
import Tytul from './Tytul';
import Ikona from './Ikony';
import Dzwoni from './Dzwoni';
import KontaktFormularz from './KontaktFormularz';

// Kontakt: pomarańczowe pole, na nim dwa przedmioty. Czarny telefon z połączeniem (kliknięcie dzwoni)
// i biały arkusz formularza. Kolejność w HTML = kolejność na telefonie: nagłówek, formularz, lista, telefon, dane.
export default function Kontakt({ lang, isMainContent = false, dane = true }) {
  const t = useTranslations('contact');
  const t3 = (pl, en, de) => (lang === 'de' ? de : lang === 'pl' ? pl : en);
  const Tag = isMainContent ? 'section' : 'aside';
  const dodatki = isMainContent ? {} : { 'data-nosnippet': 'true', 'aria-label': tr(lang, 'Kontakt', 'Contact') };
  // Drugie zdanie nagłówka od nowego wiersza. Tekst bez zmian.
  const zdania = t('title').split(/(?<=[?.]) /);
  const numer = lang === 'pl' ? '518 815 055' : '+48 518 815 055';

  return (
    <Tag data-lastmod="pomin" className="nk pole-pomarancz" id={sectionId('kontakt', lang)} {...dodatki}>
      <div className="szer nk-uklad">
        <Tytul className="nk-glowa" nad={t('tag')} wstep={t('subtitle')}>
          {zdania.join('\n')}
        </Tytul>

        <div className="nk-arkusz">
          <KontaktFormularz />
        </div>

        <div className="nk-lista">
          <p className="nk-lista-tytul">{t3('Co dostajesz po wysłaniu', 'What you get after sending', 'Was Sie nach dem Absenden erhalten')}</p>
          <ul>
            <li>{t3('Konkretną wycenę i plan priorytetów w ≤\u00A024\u00A0h, 7 dni w tygodniu', 'Clear quote and priority roadmap within ≤\u00A024\u00A0h, 7 days a week', 'Konkretes Angebot und Prioritätenplan in ≤\u00A024\u00A0Std. an 7 Tagen die Woche')}</li>
            <li>{t3('Szybki przegląd błędów indeksacji, fraz i widoczności w AI Twojej domeny', 'Quick review of indexation issues, keywords and AI visibility for your domain', 'Schnellprüfung von Indexierungsfehlern, Keywords und KI-Sichtbarkeit Ihrer Domain')}</li>
            <li>{t3('Odpowiedź bezpośrednio od specjalisty SEO prowadzącego projekt - bez handlowca', 'Direct reply from the SEO specialist running the work - no sales rep', 'Antwort direkt vom betreuenden SEO-Spezialisten - ohne Vertrieb')}</li>
          </ul>
        </div>

        {/* Pod tym numerem odbiera Filip. Cały ekran jest jednym linkiem tel: (phone_click w GA4). */}
        <Dzwoni className="nk-ekran">
          <span className="nk-wyspa" aria-hidden="true" />
          <span className="nk-portret">
            <Image unoptimized src="/images/filip/filip-sliwa-wyciety.webp" alt="" width={800} height={800} />
          </span>
          <p className="nk-osoba">Filip Śliwa</p>
          <p className={`nk-numer${lang === 'pl' ? '' : ' nk-numer--dlugi'}`}>{numer}</p>
          <a href="tel:+48518815055" className="nk-dzwon" data-cta="contact_phone_big">
            <span className="kolo"><Ikona nazwa="sluchawka" /></span>
            <span>{t3('Wolisz porozmawiać? Zadzwoń', 'Prefer to talk? Call us', 'Lieber telefonieren? Rufen Sie an')}</span>
          </a>
        </Dzwoni>

        {/* Strona główna: adres, godziny i NIP są od razu niżej, w stopce. */}
        {dane && <dl className="nk-dane">
          <div><dt>{ETYKIETY.biuro[lang]}</dt><dd>{bezLamania(adresLinia(BIURO, lang))}</dd></div>
          <div><dt>E-mail</dt><dd><a href="mailto:kontakt@ai-seo-company.pl" data-cta="contact">kontakt@ai-seo-company.pl</a></dd></div>
          <div><dt>{tr(lang, 'Godziny otwarcia:', 'Opening hours:').replace(/:$/, '')}</dt><dd>{bezLamania(GODZINY_TEKST[lang])}</dd></div>
          <div><dt>NIP</dt><dd>5253090237</dd></div>
          <div><dt>{tr(lang, 'Czas odpowiedzi:', 'Response Time:').replace(/:$/, '')}</dt><dd>{tr(lang, 'Do 24 h, 7 dni w tygodniu, zwykle szybciej', 'Within 24 h, 7 days a week, usually sooner')}</dd></div>
        </dl>}
      </div>
    </Tag>
  );
}
