'use client';

// Kontakt jest wspólny dla nowego i starego układu (30.12.2026): components/nowa/Kontakt.jsx. Poprzednia wersja: commit 9398fd6.
import { useLocale } from 'next-intl';
import Kontakt from './nowa/Kontakt';
import Strefa from './nowa/Strefa';

export default function Contact({ isMainContent = false }) {
  const lang = useLocale();
  return <Strefa><Kontakt lang={lang} isMainContent={isMainContent} /></Strefa>;
}
