import './scenariusze.css';
import { scenariusze } from '@/lib/nowa/uslugaPozycjonowanie2';
import Ikona from './Ikony';
import ScenyZakladki from './r12-ScenyZakladki';
import Tytul from './Tytul';

// Przedmiot każdego scenariusza pokazuje, na czym polega model. Napisy to przykład, bez liczb i klientów.
const NAPISY = {
  pl: {
    przyklad: 'przykład',
    droga: ['Ktoś szuka usługi w Google', 'Trafia na Twoją stronę', 'Wysyła zapytanie'],
    droga_k: 'Nowe zapytanie',
    oddzialy: ['Oddział pierwszy', 'Oddział drugi', 'Oddział trzeci'],
    oddzial: 'strona i wizytówka',
    frazy: [['co to jest system CRM', 'ciekawość'], ['porównanie systemów CRM', 'wybór'], ['system CRM cennik', 'BOFU: zakup']],
    zrodla: [['Artykuł branżowy', 'redakcyjny'], ['Wywiad z ekspertem', 'redakcyjny'], ['Płatna publikacja', 'rel="sponsored"']],
    domena: 'Twoja domena',
  },
  en: {
    przyklad: 'example',
    droga: ['Someone searches on Google', 'Lands on your website', 'Sends an enquiry'],
    droga_k: 'New enquiry',
    oddzialy: ['First branch', 'Second branch', 'Third branch'],
    oddzial: 'page and profile',
    frazy: [['what is a CRM system', 'curiosity'], ['CRM systems compared', 'choice'], ['CRM system pricing', 'BOFU: purchase']],
    zrodla: [['Industry article', 'editorial'], ['Expert interview', 'editorial'], ['Paid placement', 'rel="sponsored"']],
    domena: 'Your domain',
  },
};

const PRZEDMIOTY = {
  lejek: (n) => (
    <>
      <ol className="sc-droga">
        {n.droga.map((d, i) => <li key={d} style={{ '--i': i }}>{d}</li>)}
      </ol>
      <p className="sc-dzwoni" style={{ '--i': 3 }}><span>{n.droga_k}</span><span className="sc-dzwoni-kolo"><Ikona nazwa="sluchawka" /></span></p>
    </>
  ),
  mapa: (n) => (
    <ul className="sc-oddzialy">
      {n.oddzialy.map((o, i) => (
        <li key={o} style={{ '--i': i }}>
          <span className="sc-znak"><Ikona nazwa="pinezka" /></span>
          <span><b>{o}</b><span>{n.oddzial}</span></span>
          <span className="sc-ok"><Ikona nazwa="ptaszek" /></span>
        </li>
      ))}
    </ul>
  ),
  lupa: (n) => (
    <ul className="sc-frazy">
      {n.frazy.map(([f, k], i) => (
        <li key={f} style={{ '--i': i }}>
          <span className="sc-pasek-szukania"><Ikona nazwa="lupa" />{f}</span>
          <span className="sc-zamiar">{k}</span>
        </li>
      ))}
    </ul>
  ),
  lancuch: (n) => (
    <>
      <ul className="sc-zrodla">
        {n.zrodla.map(([z, k], i) => <li key={z} style={{ '--i': i }}><b>{z}</b><span>{k}</span></li>)}
      </ul>
      <p className="sc-domena" style={{ '--i': 3 }}><Ikona nazwa="link" />{n.domena}</p>
    </>
  ),
};

export default function Scenariusze({ lang }) {
  const t = scenariusze(lang);
  const n = NAPISY[lang] ?? NAPISY.en;
  const [przed, wazne, po] = t.wstep;
  return (
    <section className="sc pole-biale">
      <div className="szer">
        <Tytul nad={t.nad} wstep={<p>{przed}<b>{wazne}</b>{po}</p>}>{t.tytul}</Tytul>
      </div>
      <ScenyZakladki
        pozycje={t.pozycje.map((s) => ({
          id: s.rys,
          tag: s.tag,
          pole: s.pole,
          tresc: (
            <>
              <div className="sc-slowa">
                <h3 className="sc-nazwa">{s.tytul}</h3>
                <p className="sc-opis">{s.opis}</p>
                <dl className="sc-miary">
                  {s.miary.map(([slowo, miara]) => (
                    <div key={slowo}>
                      <dt>{miara}</dt>
                      <dd>{slowo}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className={`sc-obj sc-obj--${s.rys}`}>
                <p className="sc-przyklad">{n.przyklad}</p>
                {PRZEDMIOTY[s.rys](n)}
              </div>
            </>
          ),
        }))}
      />
      <div className="szer sc-dol">
        <a href={t.wiecej.href} className="odnosnik sc-wiecej">
          <span>{t.wiecej.tekst}</span>
          <Ikona nazwa="strzalka" />
        </a>
      </div>
    </section>
  );
}
