'use client';

import { useEffect, useState } from 'react';
import { WelcomeScreen } from '@/components/greeting/WelcomeScreen';
import { ChatInterface } from '@/components/chat/ChatInterface';
import { useGreeting } from '@/hooks/useGreeting';
import { useSession } from '@/hooks/useSession';
import { useUIStore } from '@/stores/uiStore';
import { FALLBACK_RETURN_GREETING } from '@/lib/ai/prompts';

export default function Home() {
  const { isFirstVisit, isReturnColdVisit, markWelcomeSeen } = useGreeting();
  const { welcomeCompleted, setWelcomeCompleted } = useUIStore();
  const [returnGreetingText, setReturnGreetingText] = useState<string>(
    FALLBACK_RETURN_GREETING
  );

  // Initialize session (anonymous auth + load history)
  useSession();

  // Fetch personalized return greeting for cold revisit
  useEffect(() => {
    if (!isReturnColdVisit) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    fetch('/api/greeting', { signal: controller.signal })
      .then((r) => r.json())
      .then((data) => {
        if (data.text) setReturnGreetingText(data.text);
      })
      .catch(() => {
        // Use fallback — already set as default
      })
      .finally(() => clearTimeout(timer));

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [isReturnColdVisit]);

  function handleStart() {
    markWelcomeSeen();
    setWelcomeCompleted();
  }

  const showChat = !isFirstVisit || welcomeCompleted;

  return showChat ? (
    <ChatInterface
      isReturnVisit={isReturnColdVisit}
      returnGreetingText={returnGreetingText}
    />
  ) : (
    <WelcomeScreen onStart={handleStart} />
  );
}
