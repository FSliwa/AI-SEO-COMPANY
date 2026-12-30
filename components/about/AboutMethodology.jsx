'use client';

import { useLocale } from 'next-intl';
import Figura from '../Figura';
import Proces from '../service/Proces';
import './om.css';

const methodologyStages = [
  {
    krok: 'KROK', krokEn: 'STEP',
    metric: 'Architektura & design', metricEn: 'Architecture & design',
    metricSubtitle: 'Projektowanie UX/UI i solidny fundament techniczny.',
    metricSubtitleEn: 'UX/UI design and solid technical foundation.',
    figura: 'okno',
  },
  {
    krok: 'KROK', krokEn: 'STEP',
    metric: 'Zaawansowane SEO', metricEn: 'Advanced SEO',
    metricSubtitle: 'Budowanie struktury treści, techniczne SEO i organiczny wzrost.',
    metricSubtitleEn: 'Content structure building, technical SEO and organic growth.',
    figura: 'klaster',
  },
  {
    krok: 'KROK', krokEn: 'STEP',
    metric: 'Skalowanie sprzedaży', metricEn: 'Scaling sales',
    metricSubtitle: 'Konwersja ruchu organicznego na realnych, płacących klientów.',
    metricSubtitleEn: 'Converting organic traffic into real, paying customers.',
    figura: 'zapytania',
  },
];

export default function AboutMethodology() {
  const lang = useLocale();
  const pl = lang === 'pl';

  return (
    <section className="om-sekcja om-noc w-ciemne" id="about-methodology">
      <div className="om-szer">
        <div className="section-header om-glowa">
          <div className="section-tag">{pl ? 'Nasza metodologia' : 'Our methodology'}</div>
          <h2 className="w-kropka">{pl ? 'Trzy etapy do dominacji w Google' : 'Three steps to Google dominance'}</h2>
          <p>{pl ? 'Poznaj proces, dzięki któremu prowadzimy marki do widoczności w wynikach wyszukiwania.' : 'Explore the process we use to build brands\' visibility in search results.'}</p>
        </div>
        <Proces
          etykieta={pl ? methodologyStages[0].krok : methodologyStages[0].krokEn}
          Tytul="div"
          kroki={methodologyStages.map((s) => ({
            tytul: pl ? s.metric : s.metricEn,
            tresc: (
              <>
                <p>{pl ? s.metricSubtitle : s.metricSubtitleEn}</p>
                <Figura nazwa={s.figura} motyw="noc" className="om-figura" />
              </>
            ),
          }))}
        />
      </div>
    </section>
  );
}
