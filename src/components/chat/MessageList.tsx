'use client';

import { useEffect } from 'react';
import { MessageBubble, TypingIndicator } from './MessageBubble';
import { useScrollToBottom } from '@/hooks/useScrollToBottom';
import { useUIStore } from '@/stores/uiStore';
import type { ChatMessage } from '@/types/chat';
import type { Message as AIMessage } from 'ai';

interface MessageListProps {
  historicalMessages: ChatMessage[];
  aiMessages: AIMessage[];
  isLoading: boolean;
  currentMode: import('@/types/chat').ChatMode;
}

export function MessageList({
  historicalMessages,
  aiMessages,
  isLoading,
  currentMode,
}: MessageListProps) {
  const { language } = useUIStore();
  const { bottomRef, containerRef, scrollToBottom } = useScrollToBottom([
    historicalMessages.length,
    aiMessages.length,
    isLoading,
  ]);

  useEffect(() => {
    scrollToBottom();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isEmpty = historicalMessages.length === 0 && aiMessages.length === 0 && !isLoading;

  // Convert AI SDK messages to ChatMessage format
  const liveMessages: ChatMessage[] = aiMessages.map((m) => ({
    id: m.id,
    role: m.role as ChatMessage['role'],
    content: m.content,
    mode: currentMode,
    createdAt: m.createdAt ?? new Date(),
  }));

  const allMessages = [...historicalMessages, ...liveMessages];

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto px-4 scroll-smooth"
    >
      {isEmpty ? (
        <div className="flex flex-col items-center justify-center h-full text-muted-foreground text-sm text-center px-8 py-16">
          {language === 'zh' ? '还没有对话，说说你现在的感受吧 💬' : 'ยังไม่มีการสนทนา เริ่มคุยได้เลยนะ 💬'}
        </div>
      ) : (
        <div className="flex flex-col gap-2 py-4">
          {allMessages.map((msg, i) => {
            const prevMsg = allMessages[i - 1];
            const directionChanged = prevMsg && prevMsg.role !== msg.role;
            return (
              <div key={msg.id} className={directionChanged ? 'mt-4' : undefined}>
                <MessageBubble message={msg} />
              </div>
            );
          })}
          {isLoading && <TypingIndicator />}
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
