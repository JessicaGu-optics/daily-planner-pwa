import { useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { generateId } from '../utils/id';
import { getNowISO } from '../utils/date';
import type { Task, Category } from '../models/types';

export function useTasks(date: string) {
  const tasks = useLiveQuery(
    () =>
      db.tasks
        .where('date')
        .equals(date)
        .sortBy('order'),
    [date]
  );

  const tasksByCategory = useCallback(
    (category: Category): Task[] => {
      if (!tasks) return [];
      return tasks.filter((t) => t.category === category);
    },
    [tasks]
  );

  const addTask = useCallback(
    async (data: {
      title: string;
      category: Category;
      date: string;
      timeSlotStart?: string;
      timeSlotEnd?: string;
      notes?: string;
    }) => {
      const now = getNowISO();
      const existingInCategory = tasks?.filter((t) => t.category === data.category) || [];
      const task: Task = {
        id: generateId(),
        title: data.title,
        category: data.category,
        date: data.date,
        completed: false,
        completedAt: null,
        timeSlotStart: data.timeSlotStart || null,
        timeSlotEnd: data.timeSlotEnd || null,
        order: existingInCategory.length,
        rolledOverFrom: null,
        recurringTaskId: null,
        notes: data.notes || null,
        createdAt: now,
        updatedAt: now,
      };
      await db.tasks.add(task);
      return task;
    },
    [tasks]
  );

  const updateTask = useCallback(
    async (id: string, updates: Partial<Pick<Task, 'title' | 'category' | 'timeSlotStart' | 'timeSlotEnd' | 'notes' | 'date'>>) => {
      await db.tasks.update(id, { ...updates, updatedAt: getNowISO() });
    },
    []
  );

  const toggleTask = useCallback(async (id: string) => {
    const task = await db.tasks.get(id);
    if (!task) return;
    const now = getNowISO();
    await db.tasks.update(id, {
      completed: !task.completed,
      completedAt: !task.completed ? now : null,
      updatedAt: now,
    });
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    await db.tasks.delete(id);
  }, []);

  const reorderTasks = useCallback(
    async (category: Category, taskIds: string[]) => {
      const now = getNowISO();
      for (let i = 0; i < taskIds.length; i++) {
        await db.tasks.update(taskIds[i], { order: i, updatedAt: now });
      }
    },
    []
  );

  return {
    tasks: tasks || [],
    tasksByCategory,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
    reorderTasks,
  };
}
