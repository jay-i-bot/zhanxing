import { cn } from '@/lib/utils';
import type { ChatMessage } from '@/types/chat';

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const { role, content, mode } = message;

  if (role === 'system') {
    return (
      <div className="flex justify-center my-2">
        <span className="text-system-msg text-xs font-light flex items-center gap-1">
          {content}
        </span>
      </div>
    );
  }

  if (role === 'user') {
    return (
      <div className="flex justify-end animate-fade-in-up">
        <div className="bg-bubble-user text-foreground text-base font-normal rounded-bubble px-4 py-2.5 max-w-[80%] shadow-sm shadow-black/20 whitespace-pre-wrap break-words">
          {content}
        </div>
      </div>
    );
  }

  // assistant
  if (mode === 'fate_reading') {
    return (
      <div className="flex justify-start animate-fade-in-up">
        <div className="bg-bubble-fate text-fate-text text-base font-light rounded-bubble px-4 py-2.5 max-w-[85%] border-l-2 border-fate-accent shadow-sm shadow-black/30 whitespace-pre-wrap break-words">
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start animate-fade-in-up">
      <div className="bg-bubble-ai text-foreground text-base font-light rounded-bubble px-4 py-2.5 max-w-[85%] shadow-sm shadow-black/20 whitespace-pre-wrap break-words">
        {content}
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex justify-start animate-fade-in-up">
      <div className="bg-bubble-ai rounded-bubble px-4 py-3 flex gap-1.5 items-center">
        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-dot-pulse [animation-delay:0ms]" />
        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-dot-pulse [animation-delay:200ms]" />
        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-dot-pulse [animation-delay:400ms]" />
      </div>
    </div>
  );
}
