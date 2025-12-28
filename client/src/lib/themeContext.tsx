import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Theme = 'red' | 'blue' | 'black' | 'gold';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('red');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

export const themeColors: Record<Theme, { primary: string; secondary: string; accent: string; dark: string }> = {
  red: {
    primary: 'hsl(0 85% 48%)',
    secondary: 'hsl(0 0% 98%)',
    accent: 'hsl(0 86% 45%)',
    dark: 'hsl(0 0% 13%)',
  },
  blue: {
    primary: 'hsl(217 85% 55%)',
    secondary: 'hsl(210 40% 98%)',
    accent: 'hsl(217 90% 52%)',
    dark: 'hsl(222 84% 5%)',
  },
  black: {
    primary: 'hsl(0 0% 15%)',
    secondary: 'hsl(0 0% 98%)',
    accent: 'hsl(0 0% 25%)',
    dark: 'hsl(0 0% 8%)',
  },
  gold: {
    primary: 'hsl(39 95% 48%)',
    secondary: 'hsl(40 100% 97%)',
    accent: 'hsl(39 96% 45%)',
    dark: 'hsl(0 0% 10%)',
  },
};
