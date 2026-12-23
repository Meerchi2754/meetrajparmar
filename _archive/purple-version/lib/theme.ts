"use client";

import { useSyncExternalStore } from "react";

// The theme lives as a `dark-mode` / `light-mode` class on <html>. The inline
// script below sets it before first paint; React only reads it from there, so
// server and client markup always agree during hydration.
const STORAGE_KEY = "theme";

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
};

const getSnapshot = () => !document.documentElement.classList.contains("light-mode");
const getServerSnapshot = () => true;

const toggleTheme = () => {
  const next = !getSnapshot();
  const root = document.documentElement;
  root.classList.toggle("dark-mode", next);
  root.classList.toggle("light-mode", !next);
  try {
    localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
  } catch {
    // Ignore: the theme still applies for this visit.
  }
};

export const useTheme = () => ({
  isDarkMode: useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot),
  toggleTheme,
});
