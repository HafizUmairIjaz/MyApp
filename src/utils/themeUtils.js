// Theme Utility
import { THEME_KEY, THEMES, DEFAULT_THEME } from '../constants/themeConstants.js';

export const getStoredTheme = () => {
  return localStorage.getItem(THEME_KEY) || DEFAULT_THEME;
};

export const setStoredTheme = (theme) => {
  localStorage.setItem(THEME_KEY, theme);
};

export const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  setStoredTheme(theme);
  updateThemeButton(theme);
};

export const toggleTheme = () => {
  const current = getStoredTheme();
  const next = current === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
  applyTheme(next);
  return next;
};

export const initTheme = () => {
  const theme = getStoredTheme();
  applyTheme(theme);
};

const updateThemeButton = (theme) => {
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.innerHTML = theme === THEMES.DARK
      ? '<span class="theme-icon">☀️</span><span>Light</span>'
      : '<span class="theme-icon">🌙</span><span>Dark</span>';
  }
};
