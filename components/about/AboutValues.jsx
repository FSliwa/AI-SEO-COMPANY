'use client';

import { useLocale } from 'next-intl';
import './om.css';

export default function AboutValues() {
  const lang = useLocale();

  const valuesData = [
    {
      title: lang === 'pl' ? 'Radykalna przejrzystość' : 'Radical Transparency',
      desc: lang === 'pl' 
        ? 'Żadnych ukrytych kosztów, żadnych niejasnych raportów. Naszym klientom dajemy pełen wgląd w to, co robimy, jak to robimy i dlaczego to robimy.'
        : 'No hidden costs, no vague reports. We give our clients full visibility into what we do, how we do it, and why we do it.'
    },
    {
      title: lang === 'pl' ? 'Obsesja na punkcie detali' : 'Obsession with Details',
      desc: lang === 'pl' 
        ? 'Traktujemy każdy pixel, każdy nagłówek H1 i każdą linijkę kodu jako kluczowy element biznesu. Wierzymy, że suma perfekcyjnych detali tworzy produkt premium.'
        : 'We treat every pixel, every H1 tag, and every line of code as a critical business element. We believe the sum of perfect details creates a premium product.'
    },
    {
      title: lang === 'pl' ? 'Zorientowanie na zysk' : 'Profit Oriented',
      desc: lang === 'pl' 
        ? 'Nie pozycjonujemy i nie projektujemy dla samych wykresów czy ładnego wyglądu. Naszym ostatecznym celem jest zawsze mierzalny wzrost Twoich przychodów.'
        : 'We don’t optimize or design just for pretty charts. Our ultimate goal is always the measurable growth of your revenue.'
    }
  ];

  return (
    <section className="om-sekcja om-wartosci-pole" id="about-values">
      <div className="om-szer">
        <div className="section-header om-glowa">
          <div className="section-tag">{lang === 'pl' ? 'Nasze wartości' : 'Our values'}</div>
          <h2 className="w-kropka">{lang === 'pl' ? 'Zasady, w oparciu o które budujemy sukces' : 'The principles upon which we build success'}</h2>
          <p>{lang === 'pl' ? 'Nasz kodeks postępowania, według którego pracujemy.' : 'Our code of conduct, the principles we work by.'}</p>
        </div>
        <div className="om-wartosci">
          {valuesData.map((pillar) => (
            <div key={pillar.title} className="om-wartosc" data-w-oknie="">
              <h3>{pillar.title}</h3>
              <p>{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
