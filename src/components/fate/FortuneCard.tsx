'use client';

import { useUIStore } from '@/stores/uiStore';

interface FortuneData {
  overallStars: number;
  overall: string;
  love: string;
  career: string;
  tip: string;
}

interface FortuneCardProps {
  fortune: FortuneData;
  birthdate: string;
  onChangeBirthdate: () => void;
}

function Stars({ count }: { count: number }) {
  return (
    <span className="text-primary tracking-wide">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < count ? 'opacity-100' : 'opacity-25'}>★</span>
      ))}
    </span>
  );
}

export function FortuneCard({ fortune, birthdate, onChangeBirthdate }: FortuneCardProps) {
  const { language } = useUIStore();
  const [y, m, d] = birthdate.split('-');
  const displayDate = `${parseInt(d)}/${parseInt(m)}/${parseInt(y)}`;

  return (
    <div className="flex-shrink-0 border-b border-border bg-card/60 px-4 py-3">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="text-primary text-sm">✦</span>
          <span className="text-foreground text-sm font-medium">ดวงวันนี้</span>
          <Stars count={fortune.overallStars} />
        </div>
        <button
          onClick={onChangeBirthdate}
          className="text-muted-foreground text-xs hover:text-foreground transition-colors shrink-0"
        >
          เกิด {displayDate} ✎
        </button>
      </div>

      <p className="text-foreground/90 text-sm leading-relaxed mb-2">
        {fortune.overall}
      </p>

      <div className="flex flex-wrap gap-x-4 gap-y-1">
        <span className="text-muted-foreground text-xs">
          <span className="text-primary/70">{language === 'zh' ? '♥ 感情' : '♥ ความรัก'}</span>
          {' '}·{' '}
          {fortune.love}
        </span>
        <span className="text-muted-foreground text-xs">
          <span className="text-primary/70">{language === 'zh' ? '✦ 事业' : '✦ การงาน'}</span>
          {' '}·{' '}
          {fortune.career}
        </span>
      </div>

      <div className="mt-2 text-xs text-primary/80 border-t border-border/50 pt-2">
        {language === 'zh' ? '今日宜：' : 'วันนี้ควร: '}{fortune.tip}
      </div>
    </div>
  );
}
