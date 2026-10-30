import { useEffect, useState } from "react";

export function useTheme(storageKey = "dexcentral-qhse-theme") {
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem(storageKey) === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, theme);
    } catch {
      /* ignore */
    }
  }, [storageKey, theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  return { theme, toggleTheme };
}
