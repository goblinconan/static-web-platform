import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  displayName: string;
  email: string;
  department: string;
  notifyEmail: boolean;
  notifyWeekly: boolean;
  compactMode: boolean;
  update: (patch: Partial<Omit<SettingsState, 'update' | 'reset'>>) => void;
  reset: () => void;
}

const defaults = {
  displayName: '陈可',
  email: 'chenke@example.com',
  department: '平台组',
  notifyEmail: true,
  notifyWeekly: false,
  compactMode: false,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaults,
      update: (patch) => set(patch),
      reset: () => set(defaults),
    }),
    { name: 'static-web-dashboard-settings' },
  ),
);
