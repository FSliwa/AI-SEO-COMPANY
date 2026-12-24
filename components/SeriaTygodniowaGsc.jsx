// Wykres tygodni z Google Search Console (kliknięcia i wyświetlenia), wydzielony 24.12.2026
// z components/BranzaSeoClient.jsx, żeby strony porównań i usług nie ciągnęły całego lib/branzeSeo.js.
// Bez hooków: działa w komponencie serwerowym i klienckim. seria = [[od, do, kliknięcia, wyświetlenia], …].

function krotkiZakresDat(odIso, doIso, en) {
  const [, m1, d1] = odIso.split('-');
  const [, m2, d2] = doIso.split('-');
  return en ? `${m1}/${d1}-${m2}/${d2}` : `${d1}.${m1}-${d2}.${m2}`;
}

export default function SeriaTygodniowaGsc({ seria, en, klientNazwa }) {
  const maxKlik = Math.max(...seria.map((p) => p[2]), 1);
  const fmt = (n) => (en ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '));

  return (
    <div
      role="region"
      aria-label={en ? `Weekly Google Search Console series for ${klientNazwa}` : `Tygodniowa seria Google Search Console dla ${klientNazwa}`}
      tabIndex={0}
      style={{
        overflowX: 'auto',
        WebkitOverflowScrolling: 'touch',
        maxWidth: '100%',
        margin: '0 0 1.5rem',
        padding: '1.1rem 1rem',
        borderRadius: '16px',
        background: 'var(--w-papier-2)',
        border: '1px solid var(--w-linia)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${seria.length}, minmax(74px, 1fr))`,
          gap: '0.5rem',
          alignItems: 'end',
          minWidth: `${seria.length * 82}px`,
        }}
      >
        {seria.map(([od, doDaty, klik, wysw], idx) => {
          const wysSlupka = Math.max(Math.round((klik / maxKlik) * 92), klik > 0 ? 10 : 4);
          const ostatni = idx === seria.length - 1;
          return (
            <div key={od} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '0.3rem' }}>
              <span
                style={{
                  fontFamily: 'var(--w-mono)',
                  fontSize: '0.76rem',
                  fontWeight: 500,
                  color: ostatni ? 'var(--w-pomarancz-tekst)' : 'var(--w-tusz)',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {klik}
              </span>
              <div style={{ height: '96px', width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                <div
                  aria-hidden="true"
                  style={{
                    width: '100%',
                    maxWidth: '30px',
                    height: `${wysSlupka}px`,
                    borderRadius: '6px 6px 3px 3px',
                    background: ostatni ? 'var(--w-pomarancz)' : 'rgba(29, 29, 31, 0.22)',
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: 'var(--w-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--w-tusz-2)',
                  fontVariantNumeric: 'tabular-nums',
                  lineHeight: 1.2,
                }}
              >
                {en ? `W${idx + 1}` : `T${idx + 1}`}
              </span>
              <span
                style={{
                  fontSize: '0.66rem',
                  color: 'var(--w-tusz-2)',
                  fontVariantNumeric: 'tabular-nums',
                  lineHeight: 1.15,
                  whiteSpace: 'nowrap',
                }}
                title={`${od} - ${doDaty}: ${fmt(wysw)} ${en ? 'impressions' : 'wyświetleń'}`}
              >
                {krotkiZakresDat(od, doDaty, en)}
              </span>
              <span
                style={{
                  fontSize: '0.65rem',
                  color: 'var(--w-tusz-2)',
                  fontVariantNumeric: 'tabular-nums',
                  lineHeight: 1.15,
                  whiteSpace: 'nowrap',
                }}
              >
                {fmt(wysw)} {en ? 'impr.' : 'wyśw.'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
