import { useLocale } from 'next-intl';
import { zespol } from '@/lib/zespol';
import ZespolOsoby from './ZespolOsoby';
import './om.css';

// Zespół obok prezesa: konkretne osoby (decyzja Filipa z 31.12.2026). Dane, role i zgody w lib/zespol.js.
// Komponent serwerowy: osoba bez zgody nie trafia ani do HTML, ani do plików JS dla przeglądarki.
export default function AboutTeam() {
  const lang = useLocale();
  const pl = lang === 'pl';
  if (!zespol(lang).osoby.length) return null; // nikt jeszcze nie wyraził zgody

  return (
    <section className="om-sekcja" id="about-team">
      <div className="om-szer">
        <div className="section-header om-glowa">
          <div className="section-tag">{pl ? 'Nasz zespół' : 'Our team'}</div>
          <h2 className="w-kropka">{pl ? 'Ludzie, którzy napędzają Twój biznes' : 'The people who drive your business'}</h2>
          <p>
            {pl
              ? 'Filip prowadzi projekt i odpowiada na Twoje wiadomości. Te osoby pracują z nim nad Twoją stroną. Przy każdej stoi to, co robi w Twoim projekcie.'
              : 'Filip runs the project and answers your messages. These people work on your site with him. Next to each name you see what they do in your project.'}
          </p>
        </div>
        <ZespolOsoby lang={lang} />
      </div>
    </section>
  );
}
