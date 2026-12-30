// Portret w dużym formacie na pomarańczowym polu (30.12.2026, runda 9). Trzy warstwy ruszają się za myszą
// (data-wskaznik z RuchStrony): dwa koła w tle, wycięta postać, podpis z przodu. Bez hooków.
import Image from 'next/image';
import './om.css';

export default function PortretPole({ imie, rola }) {
  return (
    <figure className="om-portret" data-wskaznik="" data-w-oknie="">
      <span className="om-portret-kolo" aria-hidden="true" />
      <span className="om-portret-kropka" aria-hidden="true" />
      <Image unoptimized priority className="om-portret-osoba" src="/images/filip/filip-sliwa-wyciety.webp" alt="" width={800} height={800} />
      <figcaption className="om-portret-podpis"><strong>{imie}</strong><span>{rola}</span></figcaption>
    </figure>
  );
}
