import { db } from '../db/db';
import { getDatesBetween, formatDisplayDate } from '../utils/date';

export async function exportToText(startDate: string, endDate: string): Promise<string> {
  const allTasks = await db.tasks
    .where('date')
    .between(startDate, endDate, true, true)
    .sortBy('date');

  // Only 主业 tasks
  const tasks = allTasks.filter((t) => t.category === 'main');

  const notes = await db.dailyNotes
    .where('date')
    .between(startDate, endDate, true, true)
    .toArray();

  const dates = getDatesBetween(startDate, endDate);
  const tasksByDate = new Map<string, typeof tasks>();
  const notesByDate = new Map(dates.map((d) => [d, null as string | null]));

  for (const task of tasks) {
    const existing = tasksByDate.get(task.date) || [];
    existing.push(task);
    tasksByDate.set(task.date, existing);
  }

  for (const note of notes) {
    notesByDate.set(note.date, note.content);
  }

  const lines: string[] = [];
  lines.push('========================================');
  lines.push('  主业工作导出');
  lines.push(`  从 ${formatDisplayDate(startDate)} 到 ${formatDisplayDate(endDate)}`);
  lines.push('========================================');
  lines.push('');

  for (const date of dates) {
    const dayTasks = tasksByDate.get(date) || [];
    const noteContent = notesByDate.get(date);

    // Skip dates with no tasks and no notes
    if (dayTasks.length === 0 && !noteContent) continue;

    lines.push(`============ ${formatDisplayDate(date)} ============`);
    lines.push('');

    // 主业 tasks
    if (dayTasks.length > 0) {
      lines.push('【主业】');
      for (const task of dayTasks) {
        const check = task.completed ? '[✓]' : '[ ]';
        let line = `  ${check} ${task.title}`;
        if (task.timeSlotStart) {
          line += ` (${task.timeSlotStart}`;
          if (task.timeSlotEnd) line += `-${task.timeSlotEnd}`;
          line += ')';
        }
        if (task.notes) {
          line += ` — ${task.notes}`;
        }
        lines.push(line);
      }
      lines.push('');
    }

    // 心得
    if (noteContent) {
      lines.push(`【心得】`);
      lines.push(`  ${noteContent}`);
      lines.push('');
    }
  }

  lines.push('========================================');
  lines.push(`  导出时间: ${new Date().toLocaleString('zh-CN')}`);
  lines.push('========================================');

  return lines.join('\n');
}

export function downloadTextFile(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
