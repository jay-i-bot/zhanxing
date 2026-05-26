import type { ChatMode } from './chat';

export interface Session {
  id: string;
  anonymousUserId: string;
  lastActiveAt: Date;
  createdAt: Date;
}

export interface Conversation {
  id: string;
  sessionId: string;
  mode: ChatMode;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  mode: ChatMode;
  createdAt: Date;
}
