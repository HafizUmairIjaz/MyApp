// Theme Constants
export const THEMES = {
  DARK: 'dark',
  LIGHT: 'light'
};

export const THEME_KEY = 'devhub_theme';

export const DEFAULT_THEME = THEMES.DARK;

export const THEME_CLASSES = {
  dark: {
    bg: '#0a0a0f',
    surface: '#111118',
    card: '#16161f',
    border: '#2a2a3a',
    text: '#e8e8ff',
    muted: '#8888aa',
    accent: '#7c3aed',
    accentGlow: 'rgba(124,58,237,0.4)',
    secondary: '#06b6d4'
  },
  light: {
    bg: '#f0f0f8',
    surface: '#ffffff',
    card: '#f8f8ff',
    border: '#d0d0e8',
    text: '#1a1a2e',
    muted: '#6666aa',
    accent: '#7c3aed',
    accentGlow: 'rgba(124,58,237,0.2)',
    secondary: '#0891b2'
  }
};
