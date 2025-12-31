import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  theme: 'light' | 'dark';
  logoText: string;
  toggleTheme: () => void;
  setLogoText: (text: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'light',
      logoText: 'WU-CMS',
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setLogoText: (text: string) => set({ logoText: text }),
    }),
    {
      name: 'settings-storage',
    }
  )
);
