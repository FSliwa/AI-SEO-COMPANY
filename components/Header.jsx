// Nagłówek jest wspólny dla nowego i starego układu (30.12.2026): components/nowa/Naglowek.jsx.
// Poprzednia wersja jest w historii gita (commit 9398fd6).
import Naglowek from './nowa/Naglowek';
import Strefa from './nowa/Strefa';

export default function Header() {
  return <Strefa><Naglowek /></Strefa>;
}
