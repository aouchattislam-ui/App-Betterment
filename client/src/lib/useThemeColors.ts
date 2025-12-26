import { useEffect } from 'react';
import { useTheme } from './themeContext';

export const themeVariants = {
  red: {
    '--color-primary': 'hsl(0 89% 50%)',
    '--color-accent': 'hsl(0 100% 45%)',
    '--color-ring': 'hsl(0 89% 50%)',
  },
  blue: {
    '--color-primary': 'hsl(217 91% 60%)',
    '--color-accent': 'hsl(217 100% 55%)',
    '--color-ring': 'hsl(217 91% 60%)',
  },
  black: {
    '--color-primary': 'hsl(0 0% 0%)',
    '--color-accent': 'hsl(0 0% 20%)',
    '--color-ring': 'hsl(0 0% 0%)',
  },
  gold: {
    '--color-primary': 'hsl(39 100% 50%)',
    '--color-accent': 'hsl(39 100% 45%)',
    '--color-ring': 'hsl(39 100% 50%)',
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
