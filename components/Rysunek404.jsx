/** Rysunek strony 404: lupa nad listą wyników, której nie ma. Style: components/Strona404.css. */
export default function Rysunek404() {
  return (
    <div className="n404-rysunek" aria-hidden="true">
      <span className="n404-numer">404</span>
      <svg className="n404-lupa" viewBox="0 0 320 240" focusable="false">
        <rect x="24" y="34" width="176" height="30" rx="15" fill="#FFFFFF" />
        <rect x="24" y="84" width="140" height="30" rx="15" fill="#F06A45" />
        <rect x="24" y="134" width="156" height="30" rx="15" fill="#F06A45" />
        <rect x="24" y="184" width="118" height="30" rx="15" fill="#F06A45" />
        <g className="n404-szklo">
          <path d="m262 118 38 44" stroke="#111111" strokeWidth="22" strokeLinecap="round" />
          <circle cx="226" cy="76" r="48" fill="#FBE6DD" fillOpacity="0.85" stroke="#111111" strokeWidth="16" />
        </g>
      </svg>
    </div>
  );
}
