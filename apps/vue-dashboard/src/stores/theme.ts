import { defineStore } from 'pinia';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'static-web-theme';

function readTheme(): ThemeMode {
  return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
}

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  root.dataset.theme = mode;
  root.classList.toggle('dark', mode === 'dark');
  localStorage.setItem(STORAGE_KEY, mode);
}

export const useThemeStore = defineStore('theme', {
  state: () => ({
    mode: readTheme(),
  }),
  actions: {
    init() {
      applyTheme(this.mode);
    },
    setMode(mode: ThemeMode) {
      this.mode = mode;
      applyTheme(mode);
    },
    toggle() {
      this.setMode(this.mode === 'dark' ? 'light' : 'dark');
    },
  },
});
