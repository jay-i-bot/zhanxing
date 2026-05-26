import { StreamingTextResponse } from 'ai';
import { callDeepSeek } from '@/lib/ai/provider';
import { AI_CONFIG } from '@/lib/ai/config';
import { EMOTIONAL_SUPPORT_SYSTEM_PROMPT, EMOTIONAL_SUPPORT_SYSTEM_PROMPT_ZH } from '@/lib/ai/prompts';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages, lang } = await req.json();

  const systemPrompt = lang === 'zh'
    ? EMOTIONAL_SUPPORT_SYSTEM_PROMPT_ZH
    : EMOTIONAL_SUPPORT_SYSTEM_PROMPT;

  const aiMessages = messages.map((m: { role: string; content: string }) => ({
    role: m.role as 'user' | 'assistant',
    content: m.content,
  }));

  const response = await callDeepSeek({
    model: AI_CONFIG.chat.model,
    messages: [
      { role: 'system', content: systemPrompt },
      ...aiMessages,
    ],
    maxTokens: AI_CONFIG.chat.maxTokens,
    temperature: AI_CONFIG.chat.temperature,
    stream: true,
  });

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const stream = new ReadableStream({
    async start(controller) {
      const reader = response.body!.getReader();
      let buffer = '';

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || trimmed === 'data: [DONE]') continue;
            if (!trimmed.startsWith('data: ')) continue;

            try {
              const json = JSON.parse(trimmed.slice(6));
              const content = json.choices?.[0]?.delta?.content;
              if (content) {
                controller.enqueue(encoder.encode(content));
              }
            } catch {
              // skip malformed lines
            }
          }
        }
      } finally {
        reader.releaseLock();
        controller.close();
      }
    },
  });

  return new StreamingTextResponse(stream);
}
