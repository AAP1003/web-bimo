import { Language, Theme } from '@/lib/types/portfolio';

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function readTheme(): Theme {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readLang(): Language {
  return localStorage.getItem('lang') === 'en' ? 'en' : 'id';
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

function applyLang(lang: Language) {
  document.documentElement.lang = lang;
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === 'theme') applyTheme(readTheme());
    if (event.key === 'lang') applyLang(readLang());
    notify();
  };

  window.addEventListener('storage', handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', handleStorage);
  };
}

export const themeStore = {
  subscribe,
  getSnapshot: readTheme,
  getServerSnapshot: (): Theme => 'light',
};

export const langStore = {
  subscribe,
  getSnapshot: readLang,
  getServerSnapshot: (): Language => 'id',
};

export function setThemePreference(theme: Theme) {
  localStorage.setItem('theme', theme);
  applyTheme(theme);
  notify();
}

export function setLangPreference(lang: Language) {
  localStorage.setItem('lang', lang);
  applyLang(lang);
  notify();
}
