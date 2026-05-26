'use client';

import { cn } from '@/lib/utils';
import { useUIStore } from '@/stores/uiStore';
import type { ChatMode } from '@/types/chat';

interface ModeToggleProps {
  currentMode: ChatMode;
  onChange: (mode: ChatMode) => void;
  disabled?: boolean;
}

const LABELS = {
  th: { support: '💬 ระบาย', fate: '✦ ดวง' },
  zh: { support: '💬 倾诉', fate: '✦ 命运' },
};

export function ModeToggle({ currentMode, onChange, disabled }: ModeToggleProps) {
  const { language } = useUIStore();
  const labels = LABELS[language];

  return (
    <div className={cn('flex gap-2', disabled && 'pointer-events-none opacity-40')}>
      <button
        onClick={() => onChange('support')}
        className={cn(
          'px-3 py-1 rounded-full text-sm font-light transition-all duration-200 cursor-pointer',
          currentMode === 'support'
            ? 'bg-card text-foreground border border-border/60'
            : 'text-muted-foreground border border-transparent hover:text-foreground/70'
        )}
      >
        {labels.support}
      </button>
      <button
        onClick={() => onChange('fate_reading')}
        className={cn(
          'px-3 py-1 rounded-full text-sm font-light transition-all duration-200 cursor-pointer',
          currentMode === 'fate_reading'
            ? 'bg-bubble-fate text-fate-text border border-fate-accent/40'
            : 'text-muted-foreground border border-transparent hover:text-fate-text/60'
        )}
      >
        {labels.fate}
      </button>
    </div>
  );
}
