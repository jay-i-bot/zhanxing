import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('th-TH', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

export const HOURS_FOR_COLD_RETURN = 4;

export function isReturnCold(lastActiveAt: Date | null): boolean {
  if (!lastActiveAt) return false;
  const diffMs = Date.now() - new Date(lastActiveAt).getTime();
  const diffHours = diffMs / (1000 * 60 * 60);
  return diffHours > HOURS_FOR_COLD_RETURN;
}
