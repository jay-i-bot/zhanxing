export type ChatMode = 'support' | 'fate_reading';

export type MessageRole = 'user' | 'assistant' | 'system';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  mode?: ChatMode;
  createdAt: Date;
}

export type GreetingType = 'first_visit' | 'return_cold' | 'return_warm';
