"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface ThemeContextValue {
  isDark: boolean;
  changeTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  isDark: false,
  changeTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false);

  const changeTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, changeTheme }}>
      <div className={isDark ? "dark-mode min-h-screen" : "min-h-screen bg-white text-black"}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
