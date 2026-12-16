// TaskFlow - przełącznik trybu jasnego/ciemnego.
// Wybór zapisujemy w localStorage. Bez zapisanego wyboru
// używamy ustawienia systemu (prefers-color-scheme).
// Skrypt jest ładowany w <head>, żeby motyw ustawić przed narysowaniem
// strony i uniknąć mignięcia jasnego tła.

(function () {
  const THEME_KEY = "taskflow.theme";
  const root = document.documentElement;

  function savedTheme() {
    try {
      const value = localStorage.getItem(THEME_KEY);
      return value === "dark" || value === "light" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function systemTheme() {
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const button = document.getElementById("theme-toggle");
    if (!button) return;
    const isDark = theme === "dark";
    button.textContent = isDark ? "☀️" : "🌙";
    button.setAttribute("aria-pressed", String(isDark));
    const label = isDark ? "Włącz tryb jasny" : "Włącz tryb ciemny";
    button.setAttribute("aria-label", label);
    button.title = label;
  }

  applyTheme(savedTheme() || systemTheme());

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme-toggle");
    applyTheme(root.dataset.theme);
    button.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (error) {
        console.warn("Nie udało się zapisać motywu:", error);
      }
      applyTheme(next);
    });
  });
})();
