'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { ModeToggle } from '@/components/shared/ModeToggle';
import { cn } from '@/lib/utils';
import type { ChatMode } from '@/types/chat';
import type { AppLanguage } from '@/stores/uiStore';

interface InputBarProps {
  onSend: (text: string) => void;
  isLoading: boolean;
  currentMode: ChatMode;
  onModeChange: (mode: ChatMode) => void;
  language: AppLanguage;
  onLanguageChange: (lang: AppLanguage) => void;
}

const PLACEHOLDER = {
  th: {
    support: 'เล่าให้ฟังได้เลยนะ',
    fate_reading: 'เล่าสถานการณ์ให้ฟังหน่อยนะ',
  },
  zh: {
    support: '说吧，我在听……',
    fate_reading: '说说你现在的处境',
  },
};

export function InputBar({ onSend, isLoading, currentMode, onModeChange, language, onLanguageChange }: InputBarProps) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isLoading && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isLoading]);

  function autoResize() {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    const lineHeight = 28;
    const maxHeight = lineHeight * 4 + 24;
    ta.style.height = Math.min(ta.scrollHeight, maxHeight) + 'px';
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  function submit() {
    const text = value.trim();
    if (!text || isLoading) return;
    onSend(text);
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  }

  return (
    <div className="p-4 flex flex-col gap-2">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          autoResize();
        }}
        onKeyDown={handleKeyDown}
        placeholder={isLoading
          ? (language === 'zh' ? '思考中… 💭' : 'กำลังคิดอยู่นะ... 💭')
          : PLACEHOLDER[language][currentMode]
        }
        disabled={isLoading}
        rows={1}
        className={cn(
          'w-full bg-card text-foreground placeholder:text-muted-foreground',
          'text-base font-normal',
          'rounded-input px-4 py-3',
          'border border-border',
          'focus:border-primary/50 focus:ring-1 focus:ring-primary/30 focus:outline-none',
          'resize-none min-h-[52px]',
          'transition-colors duration-200',
          'disabled:opacity-50 disabled:cursor-not-allowed'
        )}
      />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ModeToggle
            currentMode={currentMode}
            onChange={onModeChange}
            disabled={isLoading}
          />
          <button
            onClick={() => onLanguageChange(language === 'th' ? 'zh' : 'th')}
            disabled={isLoading}
            className={cn(
              'px-2.5 py-1 rounded-full text-xs font-light border transition-all duration-200',
              'text-muted-foreground border-border/60',
              'hover:text-foreground hover:border-border',
              'disabled:opacity-40 disabled:cursor-not-allowed'
            )}
          >
            {language === 'th' ? '中文' : 'ไทย'}
          </button>
        </div>
        <button
          onClick={submit}
          disabled={isLoading || !value.trim()}
          className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center transition-all duration-200 hover:brightness-110 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="ส่ง"
        >
          {isLoading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Send size={18} />
          )}
        </button>
      </div>
    </div>
  );
}
