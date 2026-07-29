import { useEffect, useState } from 'react';

const STORAGE_KEY = 'croncalc-theme';

const initialTheme = () =>
  localStorage.getItem(STORAGE_KEY) ??
  (window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light');

export function useTheme() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggle = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  return { theme, toggle };
}
