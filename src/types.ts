export type Theme = "light" | "dark" | "system";

export interface ThemeContextValue {
  theme: Theme;            // chosen theme (may be 'system')
  resolvedTheme: "light" | "dark"; // actual applied theme
  isDark: boolean;
  setTheme: (t: Theme) => void;
  toggle: () => void;
}
