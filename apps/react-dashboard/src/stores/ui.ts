import { create } from 'zustand';

type Theme = 'light' | 'dark';

function readTheme(): Theme {
  if (typeof document === 'undefined') {
    return 'light';
  }
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

interface UiState {
  theme: Theme;
  sidebarOpen: boolean;
  toast: string | null;
  toggleTheme: () => void;
  setSidebarOpen: (open: boolean) => void;
  notify: (message: string) => void;
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export const useUiStore = create<UiState>((set, get) => ({
  theme: readTheme(),
  sidebarOpen: false,
  toast: null,
  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('static-web-theme', next);
    } catch {
      /* 忽略存储失败 */
    }
    set({ theme: next });
  },
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  notify: (message) => {
    set({ toast: message });
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(() => set({ toast: null }), 2600);
  },
}));
