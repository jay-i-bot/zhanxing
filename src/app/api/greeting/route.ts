import { callDeepSeek } from '@/lib/ai/provider';
import { AI_CONFIG } from '@/lib/ai/config';
import { PROACTIVE_GREETING_SYSTEM_PROMPT, FALLBACK_RETURN_GREETING } from '@/lib/ai/prompts';

export const maxDuration = 10;

export async function GET() {
  try {
    const response = await callDeepSeek({
      model: AI_CONFIG.greeting.model,
      messages: [
        { role: 'system', content: PROACTIVE_GREETING_SYSTEM_PROMPT },
        { role: 'user', content: 'สร้างประโยคต้อนรับเพื่อนที่กลับมา' },
      ],
      maxTokens: AI_CONFIG.greeting.maxTokens,
      temperature: AI_CONFIG.greeting.temperature,
      stream: false,
    });

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content?.trim() ?? '';

    return Response.json({ text: text || FALLBACK_RETURN_GREETING });
  } catch {
    return Response.json({ text: FALLBACK_RETURN_GREETING });
  }
}
