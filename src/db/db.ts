import Dexie, { type Table } from 'dexie';
import type { Task, RecurringTask, DailyNote } from '../models/types';

export class DailyPlannerDB extends Dexie {
  tasks!: Table<Task, string>;
  recurringTasks!: Table<RecurringTask, string>;
  dailyNotes!: Table<DailyNote, string>;

  constructor() {
    super('DailyPlannerDB');
    this.version(1).stores({
      tasks: 'id, date, category, [date+category], completed, recurringTaskId',
      recurringTasks: 'id, active',
      dailyNotes: 'id, &date',
    });
  }
}

export const db = new DailyPlannerDB();
