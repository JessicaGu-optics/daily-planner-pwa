import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { getTodayStr } from '../utils/date';
import { rolloverTasks, setLastActiveDate } from '../services/rolloverService';
import { generateTasksForDate } from '../services/recurringService';
import { useTasks } from '../hooks/useTasks';
import { useRecurringTasks } from '../hooks/useRecurringTasks';
import { useDailyNote } from '../hooks/useDailyNote';
import type { TabName } from '../models/types';

interface AppContextType {
  activeTab: TabName;
  setActiveTab: (tab: TabName) => void;
  currentDate: string;
  setCurrentDate: (date: string) => void;
  goToToday: () => void;
  // Re-export hooks
  taskState: ReturnType<typeof useTasks>;
  recurringState: ReturnType<typeof useRecurringTasks>;
  noteState: ReturnType<typeof useDailyNote>;
  // Dark mode
  isDark: boolean;
  toggleDark: () => void;
  // App ready
  isReady: boolean;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState<TabName>('home');
  const [currentDate, setCurrentDate] = useState<string>(getTodayStr());
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) return saved === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [isReady, setIsReady] = useState(false);
  const initialized = useRef(false);

  const taskState = useTasks(currentDate);
  const recurringState = useRecurringTasks();
  const noteState = useDailyNote(currentDate);

  const goToToday = useCallback(() => {
    setCurrentDate(getTodayStr());
  }, []);

  const toggleDark = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem('darkMode', String(next));
      return next;
    });
  }, []);

  // Bootstrap: rollover + recurring generation
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    async function bootstrap() {
      try {
        await rolloverTasks();
        await generateTasksForDate(getTodayStr());
      } catch (err) {
        console.error('Bootstrap error:', err);
      } finally {
        setIsReady(true);
      }
    }

    bootstrap();
  }, []);

  // Apply dark mode class to html
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  // Generate recurring tasks when date changes
  useEffect(() => {
    if (initialized.current) {
      generateTasksForDate(currentDate).catch(console.error);
    }
  }, [currentDate]);

  // Update lastActiveDate whenever date changes
  useEffect(() => {
    setLastActiveDate(currentDate);
  }, [currentDate]);

  const value: AppContextType = {
    activeTab,
    setActiveTab,
    currentDate,
    setCurrentDate,
    goToToday,
    taskState,
    recurringState,
    noteState,
    isDark,
    toggleDark,
    isReady,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextType {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
