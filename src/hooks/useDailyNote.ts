import { useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { generateId } from '../utils/id';
import { getNowISO } from '../utils/date';

export function useDailyNote(date: string) {
  const note = useLiveQuery(() => db.dailyNotes.where('date').equals(date).first(), [date]);

  const saveNote = useCallback(
    async (content: string) => {
      const existing = await db.dailyNotes.where('date').equals(date).first();
      const now = getNowISO();

      if (existing) {
        await db.dailyNotes.update(existing.id, { content, updatedAt: now });
      } else {
        await db.dailyNotes.add({
          id: generateId(),
          date,
          content,
          createdAt: now,
          updatedAt: now,
        });
      }
    },
    [date]
  );

  const deleteNote = useCallback(async () => {
    const existing = await db.dailyNotes.where('date').equals(date).first();
    if (existing) {
      await db.dailyNotes.delete(existing.id);
    }
  }, [date]);

  return {
    note: note || null,
    saveNote,
    deleteNote,
  };
}
