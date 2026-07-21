import type { CategoryConfig } from '../models/types';

export const CATEGORIES: Record<string, CategoryConfig> = {
  main: {
    key: 'main',
    label: '主业',
    color: '#3b82f6',
    bgClass: 'bg-blue-500',
    textClass: 'text-blue-600',
    borderClass: 'border-l-blue-500',
    lightBgClass: 'bg-blue-50',
  },
  side: {
    key: 'side',
    label: '副业',
    color: '#10b981',
    bgClass: 'bg-emerald-500',
    textClass: 'text-emerald-600',
    borderClass: 'border-l-emerald-500',
    lightBgClass: 'bg-emerald-50',
  },
  life: {
    key: 'life',
    label: '生活',
    color: '#f59e0b',
    bgClass: 'bg-amber-500',
    textClass: 'text-amber-600',
    borderClass: 'border-l-amber-500',
    lightBgClass: 'bg-amber-50',
  },
};

export const CATEGORY_LIST = Object.values(CATEGORIES);

export const DAYS_OF_WEEK = [
  { value: 0, label: '周日' },
  { value: 1, label: '周一' },
  { value: 2, label: '周二' },
  { value: 3, label: '周三' },
  { value: 4, label: '周四' },
  { value: 5, label: '周五' },
  { value: 6, label: '周六' },
];

export const TIMELINE_START_HOUR = 6; // 06:00
export const TIMELINE_END_HOUR = 23; // 23:00
export const HOUR_HEIGHT = 60; // px per hour in timeline
