"use client";

import React, { createContext, useContext } from "react";
import type { Theme, ThemeContextValue } from "./types";
import { useDarkMode } from "./useDarkMode";

const ThemeCtx = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({
  children,
  defaultTheme = "system"
}: {
  children: React.ReactNode;
  defaultTheme?: Theme;
}) {
  const value = useDarkMode(defaultTheme);
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
