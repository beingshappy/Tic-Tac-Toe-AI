import { useState, useEffect } from 'react';
import { Theme } from '../types/game';

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('tic-tac-toe-theme');
    return (saved as Theme) || 'light';
  });

  useEffect(() => {
    localStorage.setItem('tic-tac-toe-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return { theme, toggleTheme };
};
