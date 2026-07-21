export type Category = 'main' | 'side' | 'life';

export type PatternType = 'daily' | 'weekly' | 'monthly';

export interface Task {
  id: string;
  title: string;
  category: Category;
  date: string; // YYYY-MM-DD
  completed: boolean;
  completedAt: string | null;
  timeSlotStart: string | null; // HH:mm
  timeSlotEnd: string | null; // HH:mm
  order: number;
  rolledOverFrom: string | null;
  recurringTaskId: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface RecurringTask {
  id: string;
  title: string;
  category: Category;
  patternType: PatternType;
  daysOfWeek: number[] | null; // 0=Sun ... 6=Sat
  daysOfMonth: number[] | null;
  interval: number;
  timeSlotStart: string | null;
  timeSlotEnd: string | null;
  active: boolean;
  createdAt: string;
  lastGeneratedUpTo: string | null; // YYYY-MM-DD
}

export interface DailyNote {
  id: string;
  date: string; // YYYY-MM-DD (unique)
  content: string;
  createdAt: string;
  updatedAt: string;
}

export type TabName = 'home' | 'mainjob' | 'settings';

export interface CategoryConfig {
  key: Category;
  label: string;
  color: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  lightBgClass: string;
}
