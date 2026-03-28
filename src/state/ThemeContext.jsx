import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loadLS, saveLS } from "./storage";

const ThemeContext = createContext(null);
const THEME_KEY = "nova_theme";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => loadLS(THEME_KEY, "dark"));

  useEffect(() => {
    const t = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    saveLS(THEME_KEY, t);
  }, [theme]);

  const api = useMemo(() => ({
    theme,
    toggle: () => setTheme(t => (t === "dark" ? "light" : "dark")),
    setTheme
  }), [theme]);

  return <ThemeContext.Provider value={api}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
