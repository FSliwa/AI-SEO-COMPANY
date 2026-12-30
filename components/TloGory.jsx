import './TloGory.css';
import { OD_ZERA } from '@/lib/nowa/odZera';
import { probkuj, sciezka } from './nowa/krzywa';
import Ikona from './nowa/Ikony';

// Tło hero podstron usługowych (30.12.2026, wcześniej góry i antena): pomarańczowe pole, którego brzeg to prawdziwa krzywa
// kliknięć klienta z Google od pierwszego dnia danych, i karta połączenia z baneru. Dekoracja: aria-hidden, za treścią.
const PODPIS = { pl: ['połączenie przychodzące', 'Nowy klient'], en: ['incoming call', 'New client'], de: ['eingehender Anruf', 'Neuer Kunde'] };

export default function TloGory({ klient = 'staniax', lang = 'pl' }) {
  const k = OD_ZERA.find((x) => x.id === klient) ?? OD_ZERA[0];
  const ostatnia = k.suma28[k.suma28.length - 1];
  const [maly, duzy] = PODPIS[lang] ?? PODPIS.pl;
  return (
    <div className="tlo-krzywa strefa-nowa" aria-hidden="true">
      <i className="tk-podstawa" />
      <i className="tk-szczyt" />
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false"><path d={sciezka(probkuj(k.suma28).map((v) => v / ostatnia))} /></svg>
      <span className="kropka tk-start" />
      <span className="kropka tk-koniec" />
      <p className="polaczenie tk-karta dzwoni">
        <span><span className="polaczenie-maly">{maly}</span><span className="polaczenie-duzy">{duzy}</span></span>
        <span className="kolo"><Ikona nazwa="sluchawka" /></span>
      </p>
    </div>
  );
}
