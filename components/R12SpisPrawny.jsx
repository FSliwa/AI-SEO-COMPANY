'use client';

// Spis dokumentu prawnego z jego H2 (PL, EN i DE bez osobnych list do utrzymania). Lista powstaje w przeglądarce, więc do 999 px
// startuje zwinięta, a app/r12/tresc.css trzyma na nią miejsce: bez tego tekst przeskakiwał o cały spis.
import { useEffect, useState } from 'react';
import ArticleTOC from './ArticleTOC';

export default function R12SpisPrawny() {
  const [pozycje, setPozycje] = useState([]);
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setPozycje([...document.querySelectorAll('.prawo-tekst h2')].map((h, i) => {
        h.id ||= `punkt-${i + 1}`;
        return { id: h.id, title: h.textContent.trim() };
      }));
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return <div className="r12-spis-prawny">{pozycje.length > 1 && <ArticleTOC items={pozycje} zwinietyDo="(max-width: 999.98px)" />}</div>;
}
