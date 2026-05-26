'use client';

import { useUIStore } from '@/stores/uiStore';

export function AnonymousIndicator() {
  const { language } = useUIStore();
  const text = language === 'zh'
    ? '🔒 匿名 · 安全 · 没有人知道'
    : '🔒 ไม่ระบุตัวตน · ปลอดภัย · ไม่มีใครรู้';

  return (
    <div className="h-10 flex items-center justify-center bg-background px-4">
      <p className="text-xs text-anon-text font-light text-center flex items-center gap-1.5 select-none">
        {text}
      </p>
    </div>
  );
}
