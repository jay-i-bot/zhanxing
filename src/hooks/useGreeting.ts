'use client';

import { useEffect, useState } from 'react';
import { useSessionStore } from '@/stores/sessionStore';
import { isReturnCold } from '@/lib/utils';

export function useGreeting() {
  const { lastActiveAt } = useSessionStore();
  const [welcomeSeen, setWelcomeSeen] = useState(false);

  useEffect(() => {
    setWelcomeSeen(localStorage.getItem('pj_welcome_seen') === 'true');
  }, []);

  const isFirstVisit = !welcomeSeen;
  const isReturnColdVisit = !isFirstVisit && isReturnCold(
    lastActiveAt ? new Date(lastActiveAt) : null
  );

  function markWelcomeSeen() {
    localStorage.setItem('pj_welcome_seen', 'true');
    setWelcomeSeen(true);
  }

  return { isFirstVisit, isReturnColdVisit, markWelcomeSeen };
}
