export const THEME_STORAGE_KEY = "ocyy-theme";
export const THEME_MODES = ["dark", "green", "pink"] as const;

export type ThemeMode = (typeof THEME_MODES)[number];

const THEME_CLASSES = THEME_MODES
  .filter((theme) => theme !== "dark")
  .map((theme) => `theme-${theme}`);

export function isThemeMode(value: string | null): value is ThemeMode {
  return THEME_MODES.includes(value as ThemeMode);
}

export function getStoredTheme(): ThemeMode {
  if (typeof window === "undefined") {
    return "dark";
  }

  const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  return isThemeMode(storedTheme) ? storedTheme : "dark";
}

export function applyTheme(theme: ThemeMode) {
  document.body.classList.remove(...THEME_CLASSES);

  if (theme !== "dark") {
    document.body.classList.add(`theme-${theme}`);
  }
}

export function storeTheme(theme: ThemeMode) {
  window.localStorage.setItem(THEME_STORAGE_KEY, theme);
}
