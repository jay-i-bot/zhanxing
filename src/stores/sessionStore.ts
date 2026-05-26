'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SessionState {
  sessionId: string | null;
  conversationId: string | null;
  lastActiveAt: string | null; // ISO string for JSON serialization
  birthdate: string | null; // "YYYY-MM-DD"

  setSession: (sessionId: string) => void;
  setConversation: (conversationId: string) => void;
  updateLastActive: () => void;
  clearSession: () => void;
  setBirthdate: (birthdate: string) => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      sessionId: null,
      conversationId: null,
      lastActiveAt: null,
      birthdate: null,

      setSession: (sessionId) => set({ sessionId }),
      setConversation: (conversationId) => set({ conversationId }),
      updateLastActive: () => set({ lastActiveAt: new Date().toISOString() }),
      clearSession: () =>
        set({ sessionId: null, conversationId: null, lastActiveAt: null }),
      setBirthdate: (birthdate) => set({ birthdate }),
    }),
    {
      name: 'pj_session',
      partialize: (state) => ({
        sessionId: state.sessionId,
        conversationId: state.conversationId,
        lastActiveAt: state.lastActiveAt,
        birthdate: state.birthdate,
      }),
    }
  )
);
