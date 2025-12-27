import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Theme = 'red' | 'blue' | 'black' | 'gold';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('black');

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
    primary: 'hsl(0 89% 50%)',
    secondary: 'hsl(0 0% 98%)',
    accent: 'hsl(0 100% 45%)',
    dark: 'hsl(0 0% 13%)',
  },
  blue: {
    primary: 'hsl(217 91% 60%)',
    secondary: 'hsl(210 40% 98%)',
    accent: 'hsl(217 100% 55%)',
    dark: 'hsl(222 84% 5%)',
  },
  black: {
    primary: 'hsl(0 89% 45%)',
    secondary: 'hsl(0 0% 98%)',
    accent: 'hsl(0 89% 45%)',
    dark: 'hsl(0 0% 8%)',
  },
  gold: {
    primary: 'hsl(39 100% 50%)',
    secondary: 'hsl(40 100% 97%)',
    accent: 'hsl(39 100% 45%)',
    dark: 'hsl(0 0% 10%)',
  },
};
