import { useCallback, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ThemeContext } from '@/lib/theme-context';

const STORAGE_KEY = 'theme';
const FADE_MS = 400;
const root = document.documentElement;

/** Ponto de partida do círculo e raio até o canto mais distante da tela. */
function setRevealOrigin(element) {
  const { left, top, width, height } = element.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  root.style.setProperty('--reveal-x', `${x}px`);
  root.style.setProperty('--reveal-y', `${y}px`);
  root.style.setProperty('--reveal-radius', `${radius}px`);
}

export default function ThemeProvider({ children }) {
  // O script do index.html já aplicou o tema salvo antes da primeira pintura
  const [theme, setTheme] = useState(() => (root.dataset.theme === 'light' ? 'light' : 'dark'));
  const transition = useRef(null);

  const toggleTheme = useCallback((origin) => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    const apply = () => {
      root.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]').content = next === 'dark' ? '#000000' : '#FFFFFF';
      flushSync(() => setTheme(next));
    };

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Sem persistência; o tema vale só para a sessão atual
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply();
      return;
    }

    if (!document.startViewTransition) {
      root.dataset.themeFading = '';
      apply();
      setTimeout(() => delete root.dataset.themeFading, FADE_MS);
      return;
    }

    setRevealOrigin(origin);
    root.dataset.themeSwitching = '';
    const current = document.startViewTransition(apply);
    transition.current = current;
    current.finished.finally(() => {
      // Um clique rápido pode ter iniciado outra troca nesse meio-tempo
      if (transition.current === current) delete root.dataset.themeSwitching;
    });
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
