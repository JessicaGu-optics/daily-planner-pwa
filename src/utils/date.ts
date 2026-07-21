import { format, parseISO, addDays, subDays, isBefore, isAfter } from 'date-fns';

export function getTodayStr(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

export function getNowISO(): string {
  return new Date().toISOString();
}

export function formatDisplayDate(dateStr: string): string {
  const date = parseISO(dateStr);
  return format(date, 'yyyy年M月d日 EEEE', { locale: undefined });
}

export function formatShortDate(dateStr: string): string {
  const date = parseISO(dateStr);
  return format(date, 'M/d EEE');
}

export function addDaysStr(dateStr: string, days: number): string {
  return format(addDays(parseISO(dateStr), days), 'yyyy-MM-dd');
}

export function subDaysStr(dateStr: string, days: number): string {
  return format(subDays(parseISO(dateStr), days), 'yyyy-MM-dd');
}

export function isDateBefore(a: string, b: string): boolean {
  return isBefore(parseISO(a), parseISO(b));
}

export function isDateAfter(a: string, b: string): boolean {
  return isAfter(parseISO(a), parseISO(b));
}

export function getDatesBetween(start: string, end: string): string[] {
  const dates: string[] = [];
  let current = start;
  while (!isDateAfter(current, end)) {
    dates.push(current);
    current = addDaysStr(current, 1);
  }
  return dates;
}
