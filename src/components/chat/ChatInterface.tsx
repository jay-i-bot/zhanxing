'use client';

import { useChat } from 'ai/react';
import { useEffect, useState } from 'react';
import { MessageList } from './MessageList';
import { InputBar } from './InputBar';
import { ReturnGreeting } from '@/components/greeting/ReturnGreeting';
import { AnonymousIndicator } from '@/components/shared/AnonymousIndicator';
import { BirthdayInput } from '@/components/fate/BirthdayInput';
import { FortunePage } from '@/components/fate/FortunePage';
import { useChatStore } from '@/stores/chatStore';
import { useUIStore } from '@/stores/uiStore';
import { useSessionStore } from '@/stores/sessionStore';
import { saveMessages } from '@/hooks/useSession';
import { FALLBACK_AI_ERROR, FALLBACK_AI_ERROR_ZH } from '@/lib/ai/prompts';

interface FortuneData {
  overallStars: number;
  overall: string;
  love: string;
  career: string;
  wealth: string;
  health: string;
  luckyColor: string;
  luckyNumber: string;
  advice: string;
}

interface ChatInterfaceProps {
  isReturnVisit: boolean;
  returnGreetingText?: string;
}

export function ChatInterface({ isReturnVisit, returnGreetingText }: ChatInterfaceProps) {
  const { mode, historicalMessages, setMode } = useChatStore();
  const { returnGreetingDismissed, dismissReturnGreeting, setError, language, setLanguage } = useUIStore();
  const { conversationId, updateLastActive, birthdate, setBirthdate } = useSessionStore();
  const [failedCount, setFailedCount] = useState(0);
  const [fortune, setFortune] = useState<FortuneData | null>(null);
  const [fortuneLoading, setFortuneLoading] = useState(false);
  const [showBirthdayInput, setShowBirthdayInput] = useState(false);

  // Fate mode: show birthday input or load fortune
  useEffect(() => {
    if (mode !== 'fate_reading') return;
    if (!birthdate) {
      setShowBirthdayInput(true);
    } else if (!fortune) {
      loadFortune(birthdate);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, birthdate]);

  async function loadFortune(bd: string) {
    setFortuneLoading(true);
    try {
      const res = await fetch('/api/fortune', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ birthdate: bd, lang: language }),
      });
      const data = await res.json();
      setFortune(data);
    } catch {
      // fallback handled in API
    } finally {
      setFortuneLoading(false);
    }
  }

  function handleBirthdaySubmit(bd: string) {
    setBirthdate(bd);
    setShowBirthdayInput(false);
    loadFortune(bd);
  }

  function handleChangeBirthdate() {
    setFortune(null);
    setShowBirthdayInput(true);
  }

  const { messages, append, isLoading, stop } = useChat({
    api: '/api/chat',
    streamProtocol: 'text',
    body: { lang: language },
    onFinish: async (message) => {
      updateLastActive();
      setFailedCount(0);
      if (conversationId) {
        const lastUser = messages.findLast((m) => m.role === 'user');
        if (lastUser) {
          await saveMessages(conversationId, lastUser.content, message.content, mode);
        }
      }
    },
    onError: () => {
      const newCount = failedCount + 1;
      setFailedCount(newCount);
      const errMsg = language === 'zh'
        ? (newCount >= 3 ? '现在有些问题，稍后再试吧' : FALLBACK_AI_ERROR_ZH)
        : (newCount >= 3 ? 'มีปัญหาอยู่นะตอนนี้ ลองใหม่ทีหลังนะ' : FALLBACK_AI_ERROR);
      setError(errMsg);
    },
  });

  useEffect(() => {
    return () => { stop(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSend(text: string) {
    setError(null);
    append({ role: 'user', content: text }, { body: { lang: language } });
  }

  function handleModeChange(newMode: typeof mode) {
    const sysMsg = language === 'zh'
      ? (newMode === 'fate_reading' ? '✦ 已切换至命运模式' : '已返回倾诉模式')
      : (newMode === 'fate_reading' ? '✦ เปลี่ยนเป็นโหมดดวง' : 'กลับสู่โหมดปกติ');
    setMode(newMode, sysMsg);
  }

  // ─── 命运模式：独立页面，不显示聊天 ───
  if (mode === 'fate_reading') {
    if (showBirthdayInput) {
      return <BirthdayInput onSubmit={handleBirthdaySubmit} />;
    }
    if (fortuneLoading || !fortune) {
      return (
        <div className="flex flex-col h-screen items-center justify-center gap-3 bg-background">
          <div className="text-primary text-2xl animate-pulse">✦</div>
          <p className="text-muted-foreground text-sm">
            {language === 'zh' ? '正在解读你的运势…' : 'กำลังดูดวงอยู่นะ...'}
          </p>
        </div>
      );
    }
    return (
      <FortunePage
        fortune={fortune}
        birthdate={birthdate!}
        onChangeBirthdate={handleChangeBirthdate}
        onModeChange={handleModeChange}
      />
    );
  }

  // ─── 倾诉模式：正常聊天界面 ───
  const showReturnGreeting = isReturnVisit && returnGreetingText && !returnGreetingDismissed;

  return (
    <div className="bg-background flex flex-col h-screen overflow-hidden">
      {showReturnGreeting && (
        <ReturnGreeting
          greetingText={returnGreetingText!}
          onDismiss={dismissReturnGreeting}
        />
      )}

      <MessageList
        historicalMessages={historicalMessages}
        aiMessages={messages}
        isLoading={isLoading}
        currentMode={mode}
      />

      <div className="flex-shrink-0 border-t border-border">
        <InputBar
          onSend={handleSend}
          isLoading={isLoading}
          currentMode={mode}
          onModeChange={handleModeChange}
          language={language}
          onLanguageChange={setLanguage}
        />
        <AnonymousIndicator />
      </div>
    </div>
  );
}
