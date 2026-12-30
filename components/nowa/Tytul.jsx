// Nagłówek sekcji w dwóch tonach (jak baner): mniejsza szara linia nad dużym H2. Opcjonalny wstęp po prawej albo pod spodem.
export default function Tytul({ nad, children, wstep, as: Tag = 'h2', id, className = '' }) {
  return (
    <header className={`naglowek-sekcji${className ? ` ${className}` : ''}`}>
      <div className="tytul">
        {nad && <p className="tytul-nad">{nad}</p>}
        <Tag className="tytul-h" id={id}>{children}</Tag>
      </div>
      {wstep && <div className="wstep">{typeof wstep === 'string' ? <p>{wstep}</p> : wstep}</div>}
    </header>
  );
}
