// Ikony nowej strony: słuchawka z baneru i kilka znaków w tej samej kresce (24 × 24).
const ksztalty = {
  sluchawka: <path fill="currentColor" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />,
  strzalka: <path d="M4 12h16M13 5l7 7-7 7" />,
  dol: <path d="M12 4v16M5 13l7 7 7-7" />,
  lupa: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20.5 20.5-5.3-5.3" /></>,
  ptaszek: <path d="M4.5 12.5l5 5 10-11" />,
  plus: <path d="M12 4v16M4 12h16" />,
  x: <path d="M5 5l14 14M19 5 5 19" />,
  link: <><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3A4.5 4.5 0 0 0 13 4.600l-1 1" /><path d="M14 10a4.500 4.500 0 0 0-6.400 0l-3 3A4.500 4.500 0 0 0 11 19.400l1-1" /></>,
  zegar: <><path d="M4 17a9 9 0 1 1 16 0" /><path d="m12 14 4.500-4.500" /></>,
  pinezka: <><path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.300" /></>,
  kod: <path d="m8.500 7-5 5 5 5M15.500 7l5 5-5 5" />,
  makieta: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9.500h18M9 9.500V20" /></>,
  procent: <><path d="M19 5 5 19" /><circle cx="7" cy="7" r="2.500" /><circle cx="17" cy="17" r="2.500" /></>,
  tarcza: <><path d="M12 3 5 6v5c0 5 3 8.500 7 10 4-1.500 7-5 7-10V6z" /><path d="m9 12 2.200 2.200L15.200 10" /></>,
  dymek: <path d="M4 5h16v11H11l-4.500 4V16H4z" />,
  osoba: <><circle cx="12" cy="8" r="4" /><path d="M4.500 20.500c.8-4 3.800-6 7.500-6s6.700 2 7.500 6" /></>,
};

export default function Ikona({ nazwa, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke={nazwa === 'sluchawka' ? 'none' : 'currentColor'} strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ksztalty[nazwa]}
    </svg>
  );
}
