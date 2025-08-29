"use client";

import { useEffect, useMemo, useState } from "react";
import type { Theme } from "./types";

const THEME_KEY = "theme";

function getSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyThemeToDocument(resolved: "light" | "dark") {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = resolved;
  if (resolved === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
}

export function useDarkMode(initial: Theme = "system") {
  const [theme, setTheme] = useState<Theme>(initial);
  const resolvedTheme = useMemo(
    () => (theme === "system" ? getSystemTheme() : theme),
    [theme]
  );
  const isDark = resolvedTheme === "dark";

  // load stored theme on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(THEME_KEY) as Theme | null;
      if (stored === "light" || stored === "dark" || stored === "system") {
        setTheme(stored);
      }
    } catch {}
    // react to system changes
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      if (theme === "system") applyThemeToDocument(getSystemTheme());
    };
    mql.addEventListener?.("change", handler);
    return () => mql.removeEventListener?.("change", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // apply + persist
  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {}
    applyThemeToDocument(resolvedTheme);
  }, [theme, resolvedTheme]);

  const toggle = () =>
    setTheme((prev) =>
      prev === "light" ? "dark" : prev === "dark" ? "system" : "light"
    );

  return { theme, resolvedTheme, isDark, setTheme, toggle } as const;
}
