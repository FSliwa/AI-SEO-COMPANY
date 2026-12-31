// Hero stron treściowych: czarne pole 7/5, po prawej prawdziwy wynik jako przedmiot, „Krótka odpowiedź” pod spodem.
import './R12Hero.css';
import { klasaH1 } from '@/lib/klasaH1';

export default function R12Hero({ tag, h1, wstep, przyciski, dowod, autor, przedmiot, odpowiedz }) {
  return (
    <>
      <section className="r12-hero w-ciemne">
        <div className="container">
          <div className={przedmiot ? 'r12-hero-siatka' : 'r12-hero-siatka r12-hero-siatka--sama'}>
            <div className="r12-hero-tytul">
              <div className="section-tag">{tag}</div>
              <h1 className={klasaH1(h1)}>{h1}</h1>
              {wstep && <p className="r12-hero-wstep">{wstep}</p>}
            </div>
            <div className="r12-hero-akcja">
              <div className="hero-cta-row">{przyciski}</div>
              {dowod}
              {autor}
            </div>
            {przedmiot && <div className="r12-hero-przedmiot">{przedmiot}</div>}
          </div>
        </div>
      </section>
      <div className="r12-odp container">{odpowiedz}</div>
    </>
  );
}
