import { createContext, useContext } from 'react';

/** @typedef {{ theme: 'dark' | 'light', toggleTheme: (origin: Element) => void }} ThemeValue */

/** @type {import('react').Context<ThemeValue | undefined>} */
export const ThemeContext = createContext(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
