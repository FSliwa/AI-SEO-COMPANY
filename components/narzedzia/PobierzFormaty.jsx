'use client';

// Bezpośrednie pobranie szablonu w Excelu, Wordzie albo PDF (dane: lib/plikiFormaty.js).
// Zdarzenie GA4 „file_download” jak przy linku PDF w ChecklistForm.
import { track } from '@/lib/track';

export default function PobierzFormaty({ dane, cta }) {
  if (!dane) return null;
  return (
    <div className="sz-formaty">
      <p className="sz-formaty__tytul">{dane.tytul}</p>
      <ul className="sz-formaty__lista">
        {dane.pliki.map((p) => (
          <li key={p.href}>
            <a
              href={p.href}
              download
              data-cta={`${cta}_${p.format.toLowerCase()}`}
              onClick={() => track('file_download', { file_name: p.href, file_extension: p.format.toLowerCase(), event_category: 'Template' })}
            >
              <span>{p.tekst}</span> <span className="sz-formaty__typ">{p.format}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="sz-formaty__opis">{dane.opis}</p>
    </div>
  );
}
