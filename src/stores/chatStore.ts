'use client';

import { create } from 'zustand';
import type { ChatMode, ChatMessage } from '@/types/chat';

interface ChatState {
  mode: ChatMode;
  historicalMessages: ChatMessage[];
  isLoadingHistory: boolean;

  setMode: (mode: ChatMode, systemMsg?: string) => void;
  setHistoricalMessages: (messages: ChatMessage[]) => void;
  setLoadingHistory: (loading: boolean) => void;
  appendSystemMessage: (content: string) => void;
}

export const useChatStore = create<ChatState>()((set, get) => ({
  mode: 'support',
  historicalMessages: [],
  isLoadingHistory: false,

  setMode: (mode, systemMsg) => {
    const prev = get().mode;
    if (prev !== mode) {
      set({ mode });
      get().appendSystemMessage(
        systemMsg ?? (mode === 'fate_reading' ? '✦ เปลี่ยนเป็นโหมดดวง' : 'กลับสู่โหมดปกติ')
      );
    }
  },

  setHistoricalMessages: (messages) => set({ historicalMessages: messages }),
  setLoadingHistory: (loading) => set({ isLoadingHistory: loading }),

  appendSystemMessage: (content) =>
    set((state) => ({
      historicalMessages: [
        ...state.historicalMessages,
        {
          id: `system-${Date.now()}`,
          role: 'system' as const,
          content,
          mode: get().mode,
          createdAt: new Date(),
        },
      ],
    })),
}));
