'use client';

import { X } from 'lucide-react';

interface ReturnGreetingProps {
  greetingText: string;
  onDismiss: () => void;
}

export function ReturnGreeting({ greetingText, onDismiss }: ReturnGreetingProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border h-14 px-4 flex items-center justify-between animate-slide-down">
      <p className="text-base font-light text-foreground flex-1 truncate">
        {greetingText}
      </p>
      <button
        onClick={onDismiss}
        className="text-muted-foreground hover:text-foreground transition-colors duration-200 ml-3 flex-shrink-0"
        aria-label="ปิด"
      >
        <X size={16} />
      </button>
    </div>
  );
}
