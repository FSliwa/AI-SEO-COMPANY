// Stopka jest wspólna dla nowego i starego układu (30.12.2026): components/nowa/Stopka.jsx. Na telefonie dochodzi pasek
// „Wyceń projekt” (PasekTel) w miejsce dawnego pływającego przycisku. Poprzednia wersja: commit 9398fd6.
import Stopka from './nowa/Stopka';
import PasekTel from './nowa/PasekTel';
import Strefa from './nowa/Strefa';

export default function Footer() {
  return <Strefa><Stopka /><PasekTel /></Strefa>;
}
