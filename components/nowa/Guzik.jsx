import Ikona from './Ikony';

// Główny przycisk: pigułka z okrągłym polem na ikonę (domyślnie słuchawka z baneru).
export default function Guzik({ href, children, ikona = 'sluchawka', jasny = false, className = '', as: Tag = 'a', ...reszta }) {
  return (
    <Tag href={href} className={`guzik${jasny ? ' guzik--jasny' : ''}${className ? ` ${className}` : ''}`} {...reszta}>
      <span>{children}</span>
      <span className="kolo"><Ikona nazwa={ikona} /></span>
    </Tag>
  );
}
