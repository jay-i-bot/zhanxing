'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/stores/uiStore';

interface BirthdayInputProps {
  onSubmit: (birthdate: string) => void;
}

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 80 }, (_, i) => currentYear - i);
const months = [
  { value: 1, label: 'มกราคม (ม.ค.)' },
  { value: 2, label: 'กุมภาพันธ์ (ก.พ.)' },
  { value: 3, label: 'มีนาคม (มี.ค.)' },
  { value: 4, label: 'เมษายน (เม.ย.)' },
  { value: 5, label: 'พฤษภาคม (พ.ค.)' },
  { value: 6, label: 'มิถุนายน (มิ.ย.)' },
  { value: 7, label: 'กรกฎาคม (ก.ค.)' },
  { value: 8, label: 'สิงหาคม (ส.ค.)' },
  { value: 9, label: 'กันยายน (ก.ย.)' },
  { value: 10, label: 'ตุลาคม (ต.ค.)' },
  { value: 11, label: 'พฤศจิกายน (พ.ย.)' },
  { value: 12, label: 'ธันวาคม (ธ.ค.)' },
];

const selectClass = cn(
  'w-full bg-card text-foreground',
  'border border-border rounded-lg px-3 py-2.5',
  'focus:border-primary/60 focus:ring-1 focus:ring-primary/30 focus:outline-none',
  'text-sm appearance-none cursor-pointer',
  'transition-colors duration-200'
);

export function BirthdayInput({ onSubmit }: BirthdayInputProps) {
  const { language } = useUIStore();
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');

  const daysInMonth = month && year
    ? new Date(parseInt(year), parseInt(month), 0).getDate()
    : 31;
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const isValid = year && month && day;

  function handleSubmit() {
    if (!isValid) return;
    const mm = String(month).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    onSubmit(`${year}-${mm}-${dd}`);
  }

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="w-full max-w-sm bg-card border border-border rounded-2xl p-6 flex flex-col gap-5">
        <div className="text-center">
          <div className="text-2xl mb-1">✦</div>
          <h2 className="text-foreground font-medium text-lg">
            {language === 'zh' ? '告诉我你的生日' : 'บอกวันเกิดให้ฉันหน่อยนะ'}
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            {language === 'zh' ? '用来分析你今日的运势' : 'เพื่อวิเคราะห์ดวงชะตาวันนี้ให้'}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <select
            value={year}
            onChange={(e) => { setYear(e.target.value); setDay(''); }}
            className={selectClass}
          >
            <option value="">{language === 'zh' ? '出生年份' : 'ปีเกิด (年)'}</option>
            {years.map((y) => (
              <option key={y} value={y}>{language === 'zh' ? `${y}年` : `${y} (${y + 543})`}</option>
            ))}
          </select>

          <select
            value={month}
            onChange={(e) => { setMonth(e.target.value); setDay(''); }}
            className={selectClass}
          >
            <option value="">{language === 'zh' ? '出生月份' : 'เดือนเกิด (月)'}</option>
            {months.map((m) => (
              <option key={m.value} value={m.value}>
                {language === 'zh' ? `${m.value}月` : m.label}
              </option>
            ))}
          </select>

          <select
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className={selectClass}
            disabled={!month || !year}
          >
            <option value="">{language === 'zh' ? '出生日期' : 'วันเกิด (日)'}</option>
            {days.map((d) => (
              <option key={d} value={d}>{language === 'zh' ? `${d}日` : d}</option>
            ))}
          </select>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!isValid}
          className={cn(
            'w-full py-3 rounded-xl text-sm font-medium transition-all duration-200',
            'bg-primary text-primary-foreground',
            'hover:brightness-110 active:scale-95',
            'disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100'
          )}
        >
          {language === 'zh' ? '查看今日运势 ✦' : 'ดูดวงวันนี้ ✦'}
        </button>
      </div>
    </div>
  );
}
