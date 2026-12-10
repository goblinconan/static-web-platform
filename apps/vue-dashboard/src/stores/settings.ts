import { defineStore } from 'pinia';

const STORAGE_KEY = 'static-web-vue-settings';

export interface SiteSettings {
  siteName: string;
  supportEmail: string;
  pageSize: number;
  emailNotify: boolean;
  weeklyReport: boolean;
}

const defaults: SiteSettings = {
  siteName: 'Nova 运营台',
  supportEmail: 'support@example.com',
  pageSize: 6,
  emailNotify: true,
  weeklyReport: false,
};

function loadSettings(): SiteSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { ...defaults };
    }
    return { ...defaults, ...(JSON.parse(raw) as Partial<SiteSettings>) };
  } catch {
    return { ...defaults };
  }
}

export const useSettingsStore = defineStore('settings', {
  state: (): SiteSettings => loadSettings(),
  actions: {
    save(patch: SiteSettings) {
      Object.assign(this, patch);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(patch));
    },
    reset() {
      Object.assign(this, defaults);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
    },
  },
});
