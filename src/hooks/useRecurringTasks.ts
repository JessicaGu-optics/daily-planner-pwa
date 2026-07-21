import { useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { generateId } from '../utils/id';
import { getNowISO } from '../utils/date';
import type { RecurringTask, Category, PatternType } from '../models/types';

export function useRecurringTasks() {
  const recurringTasks = useLiveQuery(() => db.recurringTasks.toArray(), []);

  const addRecurringTask = useCallback(
    async (data: {
      title: string;
      category: Category;
      patternType: PatternType;
      daysOfWeek?: number[];
      daysOfMonth?: number[];
      interval?: number;
      timeSlotStart?: string;
      timeSlotEnd?: string;
    }) => {
      const task: RecurringTask = {
        id: generateId(),
        title: data.title,
        category: data.category,
        patternType: data.patternType,
        daysOfWeek: data.daysOfWeek || null,
        daysOfMonth: data.daysOfMonth || null,
        interval: data.interval || 1,
        timeSlotStart: data.timeSlotStart || null,
        timeSlotEnd: data.timeSlotEnd || null,
        active: true,
        createdAt: getNowISO(),
        lastGeneratedUpTo: null,
      };
      await db.recurringTasks.add(task);
      return task;
    },
    []
  );

  const updateRecurringTask = useCallback(
    async (id: string, updates: Partial<RecurringTask>) => {
      await db.recurringTasks.update(id, updates);
    },
    []
  );

  const toggleRecurringTask = useCallback(async (id: string) => {
    const task = await db.recurringTasks.get(id);
    if (!task) return;
    await db.recurringTasks.update(id, { active: !task.active });
  }, []);

  const deleteRecurringTask = useCallback(async (id: string) => {
    await db.recurringTasks.delete(id);
    // Also remove references from generated tasks
    const generatedTasks = await db.tasks.where('recurringTaskId').equals(id).toArray();
    for (const task of generatedTasks) {
      await db.tasks.update(task.id, { recurringTaskId: null });
    }
  }, []);

  return {
    recurringTasks: recurringTasks || [],
    addRecurringTask,
    updateRecurringTask,
    toggleRecurringTask,
    deleteRecurringTask,
  };
}
