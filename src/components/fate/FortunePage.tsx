'use client';

import { useUIStore } from '@/stores/uiStore';
import type { ChatMode } from '@/types/chat';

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

interface FortunePageProps {
  fortune: FortuneData;
  birthdate: string;
  onChangeBirthdate: () => void;
  onModeChange: (mode: ChatMode) => void;
}

const LABELS = {
  th: {
    title: 'ดวงวันนี้',
    love: '♥ ความรัก',
    career: '✦ การงาน',
    wealth: '◈ การเงิน',
    health: '◎ สุขภาพ',
    luckyColor: 'สีมงคล',
    luckyNumber: 'เลขมงคล',
    advice: 'คำแนะนำวันนี้',
    switchMode: '💬 ไปโหมดระบาย',
    edit: 'เปลี่ยนวันเกิด',
    born: 'เกิด',
  },
  zh: {
    title: '今日运势',
    love: '♥ 感情运',
    career: '✦ 事业运',
    wealth: '◈ 财运',
    health: '◎ 健康运',
    luckyColor: '幸运色',
    luckyNumber: '幸运数字',
    advice: '今日建议',
    switchMode: '💬 去倾诉',
    edit: '修改生日',
    born: '生于',
  },
};

function Stars({ count }: { count: number }) {
  return (
    <span className="text-primary text-2xl tracking-wider">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < count ? 'opacity-100' : 'opacity-20'}>★</span>
      ))}
    </span>
  );
}

interface SectionCardProps {
  label: string;
  content: string;
}

function SectionCard({ label, content }: SectionCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl px-4 py-3.5">
      <div className="text-primary/80 text-xs font-medium mb-1.5 tracking-wide">{label}</div>
      <p className="text-foreground/90 text-sm leading-relaxed">{content}</p>
    </div>
  );
}

export function FortunePage({ fortune, birthdate, onChangeBirthdate, onModeChange }: FortunePageProps) {
  const { language } = useUIStore();
  const L = LABELS[language];

  const [y, m, d] = birthdate.split('-');
  const displayDate = language === 'zh'
    ? `${parseInt(y)}年${parseInt(m)}月${parseInt(d)}日`
    : `${parseInt(d)}/${parseInt(m)}/${parseInt(y)}`;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      {/* 顶部标题区 */}
      <div className="flex-shrink-0 px-5 pt-6 pb-5">
        {/* 标题行：左标题 右生日 */}
        <div className="flex items-start justify-between mb-4">
          <h1 className="text-foreground text-2xl font-light tracking-wide">{L.title}</h1>
          <button
            onClick={onChangeBirthdate}
            className="text-muted-foreground text-xs hover:text-foreground transition-colors text-right mt-1"
          >
            {displayDate} ✎
          </button>
        </div>
        {/* 星级 + 总运描述 */}
        <Stars count={fortune.overallStars} />
        <p className="text-foreground/80 text-sm leading-relaxed mt-2">
          {fortune.overall}
        </p>
      </div>

      {/* 运势卡片区 — 可滚动 */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="flex flex-col gap-3">
          <SectionCard label={L.love} content={fortune.love} />
          <SectionCard label={L.career} content={fortune.career} />
          <SectionCard label={L.wealth} content={fortune.wealth} />
          <SectionCard label={L.health} content={fortune.health} />

          {/* 幸运提示 横排 */}
          <div className="flex gap-3">
            <div className="flex-1 bg-card border border-border rounded-xl px-4 py-3.5">
              <div className="text-primary/80 text-xs font-medium mb-1">{L.luckyColor}</div>
              <div className="text-foreground text-sm">{fortune.luckyColor}</div>
            </div>
            <div className="flex-1 bg-card border border-border rounded-xl px-4 py-3.5">
              <div className="text-primary/80 text-xs font-medium mb-1">{L.luckyNumber}</div>
              <div className="text-foreground text-sm">{fortune.luckyNumber}</div>
            </div>
          </div>

          {/* 今日建议 — 突出显示 */}
          <div className="bg-card border border-fate-accent/30 rounded-xl px-4 py-4">
            <div className="text-primary/80 text-xs font-medium mb-2 tracking-wide">{L.advice}</div>
            <p className="text-fate-text text-base font-light leading-relaxed italic">
              「{fortune.advice}」
            </p>
          </div>
        </div>
      </div>

      {/* 底部切换按钮 */}
      <div className="flex-shrink-0 border-t border-border px-4 py-3 flex items-center justify-center">
        <button
          onClick={() => onModeChange('support')}
          className="text-muted-foreground text-sm hover:text-foreground transition-colors"
        >
          {L.switchMode}
        </button>
      </div>
    </div>
  );
}
