// Kod pocztowy, numer lokalu i zakres godzin nie łamią się na łączniku („00-” / „132”). Tekst bez zmian, dochodzi tylko <span>.
export const bezLamania = (tekst) => String(tekst).split(/(\S+-\S+)/).map((cz, i) => (i % 2 ? <span key={i} className="nk-razem">{cz}</span> : cz));
