"use client";

import React from "react";
import { useTheme } from "./ThemeProvider";

const LABEL = {
  light: "🌞 light",
  dark: "🌜 dark",
  system: "🖥️ system"
} as const;

export function ThemeToggle() {
  const { theme, resolvedTheme, toggle, setTheme } = useTheme();

  return (
    <div style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
      <button onClick={toggle} aria-label="Toggle theme"
        style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid currentColor" }}>
        toggle ({LABEL[theme]}) → {resolvedTheme}
      </button>

      {/* quick set */}
      <select
        value={theme}
        onChange={(e) => setTheme(e.target.value as any)}
        style={{ padding: "6px 10px", borderRadius: 8 }}>
        <option value="system">system</option>
        <option value="light">light</option>
        <option value="dark">dark</option>
      </select>
    </div>
  )
}
