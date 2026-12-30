'use client';

// Cennik jest wspólny dla nowego i starego układu (30.12.2026): components/nowa/Cennik.jsx. Poprzednia wersja: commit 9398fd6.
// Na podstronie, której główną treścią nie jest cennik, stoi w <aside data-nosnippet> z linkami do pełnego cennika i panelu.
import { useLocale } from 'next-intl';
import Cennik from './nowa/Cennik';
import Strefa from './nowa/Strefa';

export default function Pricing({ isMainContent = false }) {
  const lang = useLocale();
  return <Strefa><Cennik lang={lang} naPodstronie={!isMainContent} /></Strefa>;
}
