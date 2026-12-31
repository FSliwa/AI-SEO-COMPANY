import RechtstextDe, { Bloecke, inline, stilH2, stilLink } from './RechtstextDe';
import { klasaH2 } from '@/lib/klasaH1';
import { IMPRESSUM } from '@/lib/de/impressum';

function Tabelle({ zeilen }) {
  return (
    <table className="impressum-tabela">
      <tbody>
        {zeilen.map(([k, v, href]) => (
          <tr key={k}>
            <th scope="row">{k}</th>
            <td>{href ? <a href={href} style={stilLink}>{v}</a> : v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// /de/impressum: Anbieterkennzeichnung nach § 5 DDG. Felder mit Wert null (Vertretungsberechtigte,
// USt-IdNr., Verantwortlicher nach § 18 MStV, Streitbeilegung) erscheinen nicht, bis die Daten vorliegen.
export default function ImpressumDe() {
  const I = IMPRESSUM;
  const zeilen = [...I.zeilen];
  if (I.vertretungsberechtigte) zeilen.splice(2, 0, ['Vertreten durch', I.vertretungsberechtigte]);
  if (I.ustIdNr) zeilen.push(['USt-IdNr.', I.ustIdNr]);
  return (
    <RechtstextDe schluessel="/impressum" brotkrumen="Impressum" daten={I}>
      <p>{inline(I.lead, 'lead')}</p>
      <h2 style={stilH2}>Anbieter</h2>
      <Tabelle zeilen={zeilen} />
      <h2 style={stilH2}>Kontakt</h2>
      <Tabelle zeilen={I.kontakt} />
      {I.verantwortlichInhalt && (<><h2 style={stilH2}>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2><p>{I.verantwortlichInhalt}</p></>)}
      {I.streitbeilegung && (<><h2 className="h-dlugi" style={stilH2}>Verbraucherstreitbeilegung (§ 36 VSBG)</h2><p>{I.streitbeilegung}</p></>)}
      {I.hinweise.map((h, i) => (
        <section key={i}>
          <h2 className={klasaH2(h.titel)} style={stilH2}>{h.titel}</h2>
          <Bloecke bloecke={[h.text]} prefix={`h${i}`} />
        </section>
      ))}
    </RechtstextDe>
  );
}
