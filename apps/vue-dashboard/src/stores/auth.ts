import { defineStore } from 'pinia';

const STORAGE_KEY = 'static-web-vue-auth';

interface SessionUser {
  name: string;
  role: string;
  loginAt: string;
}

function readSession(): SessionUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SessionUser) : null;
  } catch {
    return null;
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: readSession(),
  }),
  getters: {
    isLoggedIn: (state) => state.user !== null,
  },
  actions: {
    login(username: string, password: string) {
      if (username.trim() !== 'admin' || password !== 'admin123') {
        return false;
      }

      this.user = {
        name: '管理员',
        role: '超级管理员',
        loginAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.user));
      return true;
    },
    logout() {
      this.user = null;
      localStorage.removeItem(STORAGE_KEY);
    },
  },
});
