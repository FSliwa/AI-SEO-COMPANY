// Portret autora obok podpisu „Opracował / Verfasst von” (24.12.2026), wspólny dla wszystkich wersji językowych.
// To samo zdjęcie co na profilu LinkedIn. Obok stoi imię i nazwisko, więc alt jest pusty. Bez hooków.
import Image from 'next/image';

export default function PodpisPortret({ children }) {
  return (
    <span className="byline-rzad">
      <Image unoptimized className="byline-portret" src="/images/filip/filip-sliwa-male.webp" alt="" width={40} height={40} />
      <span>{children}</span>
    </span>
  );
}
