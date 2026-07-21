import { parseISO, getDay } from 'date-fns';
import { db } from '../db/db';
import { generateId } from '../utils/id';
import { getNowISO } from '../utils/date';
import type { RecurringTask, Task } from '../models/types';

export function doesRecurringMatchDate(recurring: RecurringTask, dateStr: string): boolean {
  const date = parseISO(dateStr);

  switch (recurring.patternType) {
    case 'daily': {
      // Simple daily: match every day (interval not supported in simple mode)
      // For simplicity, we treat daily as matching every day
      return true;
    }
    case 'weekly': {
      if (!recurring.daysOfWeek || recurring.daysOfWeek.length === 0) return false;
      const dayOfWeek = getDay(date); // 0=Sun ... 6=Sat
      return recurring.daysOfWeek.includes(dayOfWeek);
    }
    case 'monthly': {
      if (!recurring.daysOfMonth || recurring.daysOfMonth.length === 0) return false;
      const dayOfMonth = date.getDate();
      return recurring.daysOfMonth.includes(dayOfMonth);
    }
    default:
      return false;
  }
}

export async function generateTasksForDate(dateStr: string): Promise<void> {
  const allRecurrings = await db.recurringTasks.toArray();
  const activeRecurrings = allRecurrings.filter((r) => r.active);

  const tasksToAdd: Task[] = [];
  const now = getNowISO();

  for (const recurring of activeRecurrings) {
    if (!doesRecurringMatchDate(recurring, dateStr)) continue;

    // Check if already generated for this date
    const existingTask = await db.tasks
      .where('recurringTaskId')
      .equals(recurring.id)
      .and((task) => task.date === dateStr)
      .first();

    if (existingTask) continue;

    const task: Task = {
      id: generateId(),
      title: recurring.title,
      category: recurring.category,
      date: dateStr,
      completed: false,
      completedAt: null,
      timeSlotStart: recurring.timeSlotStart,
      timeSlotEnd: recurring.timeSlotEnd,
      order: 0,
      rolledOverFrom: null,
      recurringTaskId: recurring.id,
      notes: null,
      createdAt: now,
      updatedAt: now,
    };

    tasksToAdd.push(task);
  }

  if (tasksToAdd.length > 0) {
    await db.tasks.bulkAdd(tasksToAdd);
  }
}

export function describePattern(recurring: RecurringTask): string {
  switch (recurring.patternType) {
    case 'daily':
      return '每天';
    case 'weekly': {
      if (!recurring.daysOfWeek || recurring.daysOfWeek.length === 0) return '每周';
      const dayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
      return '每' + recurring.daysOfWeek.map((d) => dayNames[d]).join('、');
    }
    case 'monthly': {
      if (!recurring.daysOfMonth || recurring.daysOfMonth.length === 0) return '每月';
      return '每月' + recurring.daysOfMonth.join('、') + '日';
    }
    default:
      return '';
  }
}
