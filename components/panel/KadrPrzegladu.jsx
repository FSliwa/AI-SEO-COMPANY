// Duże pole w components/Przeglad.jsx: jeden zrzut panelu.
import Image from 'next/image';
import { kadr } from './kadry';

export default function KadrPrzegladu({ img, alt }) {
  return (
    <div className="panel-kadr pk-pole" style={kadr(img)}>
      <Image src={img} alt={alt} width={1600} height={1025} sizes="(min-width: 1921px) 1620px, (max-width: 999px) 243vw, 1080px" />
    </div>
  );
}
