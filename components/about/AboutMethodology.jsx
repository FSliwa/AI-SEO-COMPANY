'use client';

import Image from 'next/image';
import { useLocale } from 'next-intl';
import Proces from '../service/Proces';
import './om.css';

const methodologyStages = [
  {
    krok: 'KROK', krokEn: 'STEP',
    metric: 'Architektura & design', metricEn: 'Architecture & design',
    metricSubtitle: 'Projektowanie UX/UI i solidny fundament techniczny.',
    metricSubtitleEn: 'UX/UI design and solid technical foundation.',
    image: '/images/unsplash-1561070791-2526d30994b5.jpg',
  },
  {
    krok: 'KROK', krokEn: 'STEP',
    metric: 'Zaawansowane SEO', metricEn: 'Advanced SEO',
    metricSubtitle: 'Budowanie struktury treści, techniczne SEO i organiczny wzrost.',
    metricSubtitleEn: 'Content structure building, technical SEO and organic growth.',
    image: '/images/unsplash-1460925895917-afdab827c52f.jpg',
  },
  {
    krok: 'KROK', krokEn: 'STEP',
    metric: 'Skalowanie sprzedaży', metricEn: 'Scaling sales',
    metricSubtitle: 'Konwersja ruchu organicznego na realnych, płacących klientów.',
    metricSubtitleEn: 'Converting organic traffic into real, paying customers.',
    image: '/images/unsplash-1552581234-26160f608093.jpg',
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
                <div className="om-kadr"><Image src={s.image} alt="" fill sizes="(min-width: 900px) 33vw, 100vw" /></div>
              </>
            ),
          }))}
        />
      </div>
    </section>
  );
}
