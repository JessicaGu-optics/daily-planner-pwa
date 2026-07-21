import { db } from '../db/db';
import { getTodayStr, getNowISO, getDatesBetween } from '../utils/date';
import { generateId } from '../utils/id';
import type { Task } from '../models/types';

const LAST_ACTIVE_KEY = 'lastActiveDate';

export function getLastActiveDate(): string | null {
  return localStorage.getItem(LAST_ACTIVE_KEY);
}

export function setLastActiveDate(date: string): void {
  localStorage.setItem(LAST_ACTIVE_KEY, date);
}

export async function rolloverTasks(): Promise<void> {
  const todayStr = getTodayStr();
  const lastActiveDate = getLastActiveDate();

  // First launch — just record today
  if (!lastActiveDate) {
    setLastActiveDate(todayStr);
    return;
  }

  // Already active today — nothing to rollover
  if (lastActiveDate === todayStr) {
    return;
  }

  // Need to rollover: for each day from lastActiveDate to today
  const datesToProcess = getDatesBetween(lastActiveDate, todayStr);

  for (let i = 1; i < datesToProcess.length; i++) {
    const prevDate = datesToProcess[i - 1];
    const currentDate = datesToProcess[i];

    // Find uncompleted tasks from the previous day
    const uncompletedTasks = await db.tasks
      .where('date')
      .equals(prevDate)
      .and((task) => !task.completed)
      .toArray();

    if (uncompletedTasks.length > 0) {
      const now = getNowISO();

      const newTasks: Task[] = uncompletedTasks.map((task, index) => ({
        id: generateId(),
        title: task.title,
        category: task.category,
        date: currentDate,
        completed: false,
        completedAt: null,
        timeSlotStart: task.timeSlotStart,
        timeSlotEnd: task.timeSlotEnd,
        order: index,
        rolledOverFrom: prevDate,
        recurringTaskId: task.recurringTaskId,
        notes: task.notes,
        createdAt: now,
        updatedAt: now,
      }));

      await db.tasks.bulkAdd(newTasks);
    }
  }

  setLastActiveDate(todayStr);
}
