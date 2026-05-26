'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type AppLanguage = 'th' | 'zh';

interface UIState {
  returnGreetingDismissed: boolean;
  errorMessage: string | null;
  welcomeCompleted: boolean;
  language: AppLanguage;

  dismissReturnGreeting: () => void;
  setError: (message: string | null) => void;
  setWelcomeCompleted: () => void;
  setLanguage: (lang: AppLanguage) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      returnGreetingDismissed: false,
      errorMessage: null,
      welcomeCompleted: false,
      language: 'th',

      dismissReturnGreeting: () => set({ returnGreetingDismissed: true }),
      setError: (message) => set({ errorMessage: message }),
      setWelcomeCompleted: () => set({ welcomeCompleted: true }),
      setLanguage: (lang) => set({ language: lang }),
    }),
    {
      name: 'pj_ui',
      partialize: (state) => ({ language: state.language }),
    }
  )
);
