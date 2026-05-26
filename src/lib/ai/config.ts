export const AI_CONFIG = {
  chat: {
    model: process.env.AI_CHAT_MODEL ?? 'deepseek-chat',
    maxTokens: 512,
    temperature: 0.85,
  },
  fate: {
    model: process.env.AI_FATE_MODEL ?? 'deepseek-chat',
    maxTokens: 800,
    temperature: 0.75,
  },
  greeting: {
    model: process.env.AI_CHAT_MODEL ?? 'deepseek-chat',
    maxTokens: 150,
    temperature: 0.9,
  },
} as const;
