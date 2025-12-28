import { useEffect } from 'react';
import { useTheme } from './themeContext';

export const themeVariants = {
  red: {
    '--color-primary': 'hsl(0 85% 48%)',
    '--color-accent': 'hsl(0 86% 45%)',
    '--color-ring': 'hsl(0 85% 48%)',
  },
  blue: {
    '--color-primary': 'hsl(217 85% 55%)',
    '--color-accent': 'hsl(217 90% 52%)',
    '--color-ring': 'hsl(217 85% 55%)',
  },
  black: {
    '--color-primary': 'hsl(0 0% 15%)',
    '--color-accent': 'hsl(0 0% 25%)',
    '--color-ring': 'hsl(0 0% 15%)',
  },
  gold: {
    '--color-primary': 'hsl(39 95% 48%)',
    '--color-accent': 'hsl(39 96% 45%)',
    '--color-ring': 'hsl(39 95% 48%)',
  },
};

export function useThemeColors() {
  const { theme } = useTheme();

  useEffect(() => {
    const root = document.documentElement;
    const colors = themeVariants[theme];
    
    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }, [theme]);
}
