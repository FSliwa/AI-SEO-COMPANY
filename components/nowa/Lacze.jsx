'use client';

// Odnośnik używany w nowych sekcjach. W nowym układzie strona nie pobiera podstron z wyprzedzeniem: leżą w drugim głównym
// układzie (app/[locale]), więc przejście i tak ładuje całą stronę, a pobranie ściągałoby tylko 230 kB starych arkuszy.
// W starym układzie (nagłówek, stopka, pytania na podstronach) pobieranie działa jak zwykle.
import { createContext, useContext } from 'react';
import { Link as LinkTrasy } from '@/i18n/routing';

const NowyUklad = createContext(false);
export const NowyUkladProvider = ({ children }) => <NowyUklad.Provider value>{children}</NowyUklad.Provider>;

export function Link(props) {
  const nowy = useContext(NowyUklad);
  return <LinkTrasy {...props} {...(nowy ? { prefetch: false } : null)} />;
}
