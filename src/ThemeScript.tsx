import React from "react";

/**
 * Inline script to apply the correct theme BEFORE React hydration,
 * avoiding flash of wrong theme.
 */
export function ThemeScript() {
  const code = `
  (() => {
    try {
      const key = 'theme';
      const stored = localStorage.getItem(key);
      const isValid = v => v === 'light' || v === 'dark' || v === 'system';
      const mql = window.matchMedia('(prefers-color-scheme: dark)');
      const system = mql.matches ? 'dark' : 'light';
      const theme = isValid(stored) ? stored : 'system';
      const resolved = theme === 'system' ? system : theme;
      const root = document.documentElement;
      root.dataset.theme = resolved;
      if (resolved === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
    } catch {}
  })();
  `;
  // biome-ignore lint/security/noDangerouslySetInnerHtml: needed here
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
