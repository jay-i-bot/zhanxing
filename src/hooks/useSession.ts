'use client';

import { useEffect, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useSessionStore } from '@/stores/sessionStore';
import { useChatStore } from '@/stores/chatStore';
import type { ChatMessage } from '@/types/chat';
import type { ChatMode } from '@/types/chat';

export function useSession() {
  const { sessionId, conversationId, setSession, setConversation, updateLastActive } =
    useSessionStore();
  const { setHistoricalMessages, setLoadingHistory } = useChatStore();
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    initSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function initSession() {
    // Skip if Supabase env vars are not configured
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      console.warn('Supabase not configured, running in-memory mode');
      setLoadingHistory(false);
      return;
    }

    const supabase = createClient();

    try {
      // 1. Ensure anonymous auth session
      const { data: authData } = await supabase.auth.getSession();
      let userId = authData.session?.user?.id;

      if (!userId) {
        const { data: signInData, error } = await supabase.auth.signInAnonymously();
        if (error || !signInData.user) {
          // Degraded mode: in-memory only, no persistence
          console.warn('Anonymous sign-in failed, running in-memory mode');
          return;
        }
        userId = signInData.user.id;
      }

      // 2. Get or create session record
      let currentSessionId = sessionId;
      if (!currentSessionId) {
        const { data: newSession } = await supabase
          .from('sessions')
          .insert({ anonymous_user_id: userId })
          .select('id')
          .single();
        if (newSession) {
          currentSessionId = newSession.id;
          setSession(currentSessionId!);
        }
      }

      // 3. Get or create conversation
      let currentConversationId = conversationId;
      if (!currentConversationId && currentSessionId) {
        const { data: newConv } = await supabase
          .from('conversations')
          .insert({ session_id: currentSessionId })
          .select('id')
          .single();
        if (newConv) {
          currentConversationId = newConv.id;
          setConversation(currentConversationId!);
        }
      }

      // 4. Load historical messages
      if (currentConversationId) {
        setLoadingHistory(true);
        const { data: msgs } = await supabase
          .from('messages')
          .select('*')
          .eq('conversation_id', currentConversationId)
          .order('created_at', { ascending: true });

        if (msgs && msgs.length > 0) {
          const chatMessages: ChatMessage[] = msgs.map((m) => ({
            id: m.id,
            role: m.role as ChatMessage['role'],
            content: m.content,
            mode: m.mode as ChatMode,
            createdAt: new Date(m.created_at),
          }));
          setHistoricalMessages(chatMessages);
        }
        setLoadingHistory(false);
      }

      updateLastActive();
    } catch (err) {
      console.error('Session init error:', err);
      setLoadingHistory(false);
    }
  }

  return { sessionId, conversationId };
}

export async function saveMessages(
  conversationId: string,
  userContent: string,
  assistantContent: string,
  mode: ChatMode
) {
  const supabase = createClient();
  try {
    await supabase.from('messages').insert([
      { conversation_id: conversationId, role: 'user', content: userContent, mode },
      { conversation_id: conversationId, role: 'assistant', content: assistantContent, mode },
    ]);
  } catch (err) {
    console.error('Failed to save messages:', err);
  }
}
