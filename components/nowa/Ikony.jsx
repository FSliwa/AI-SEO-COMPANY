// Ikony nowej strony: słuchawka z baneru i kilka znaków w tej samej kresce (24 × 24).
const ksztalty = {
  sluchawka: <path fill="currentColor" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />,
  strzalka: <path d="M4 12h16M13 5l7 7-7 7" />,
  dol: <path d="M12 4v16M5 13l7 7 7-7" />,
  lupa: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20.5 20.5-5.3-5.3" /></>,
  ptaszek: <path d="M4.5 12.5l5 5 10-11" />,
  pierscien: <circle cx="12" cy="12" r="8.500" pathLength="100" strokeDasharray="30 70" />,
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
  linkedin: <path fill="currentColor" stroke="none" d="M4.900 3.200a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3.200 8.900h3.400V20.500H3.200zM9 8.900h3.250v1.600c.5-.95 1.750-1.950 3.600-1.950 3.850 0 4.550 2.450 4.550 5.650v6.300H17v-5.600c0-1.350 0-3.050-1.850-3.050-1.900 0-2.150 1.450-2.150 2.950v5.700H9z" />,
  facebook: <path fill="currentColor" stroke="none" d="M13.700 21v-8h2.750l.45-3.200h-3.200V7.750c0-.93.3-1.560 1.620-1.560h1.700V3.330A23 23 0 0 0 14.550 3.200c-2.500 0-4.200 1.500-4.200 4.300v2.300H7.600V13h2.750v8z" />,
  osoba: <><circle cx="12" cy="8" r="4" /><path d="M4.500 20.500c.8-4 3.800-6 7.500-6s6.700 2 7.500 6" /></>,
};

export default function Ikona({ nazwa, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke={nazwa === 'sluchawka' ? 'none' : 'currentColor'} strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ksztalty[nazwa]}
    </svg>
  );
}
