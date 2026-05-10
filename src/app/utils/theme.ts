import { useEffect, useState } from "react";

const THEME_STORAGE_KEY = "paf-tribute-theme";

function isBrowser() {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

function readStoredTheme(): boolean {
  if (!isBrowser()) {
    return false;
  }

  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark";
  } catch {
    return false;
  }
}

function writeStoredTheme(isDark: boolean) {
  if (!isBrowser()) {
    return;
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // Ignore storage failures and keep the UI functional.
  }
}

function syncDocumentTheme(isDark: boolean) {
  if (!isBrowser()) {
    return;
  }

  document.documentElement.classList.toggle("dark", isDark);
}

export function usePersistentTheme() {
  const [isDark, setIsDark] = useState(() => readStoredTheme());

  useEffect(() => {
    syncDocumentTheme(isDark);
    writeStoredTheme(isDark);
  }, [isDark]);

  return [isDark, setIsDark] as const;
}

