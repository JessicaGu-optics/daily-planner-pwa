import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import { formatDisplayDate } from '../../utils/date';
import type { DailyNote } from '../../models/types';

interface DailyNoteEditorProps {
  isOpen: boolean;
  onClose: () => void;
  note: DailyNote | null;
  onSave: (content: string) => Promise<void>;
  date: string;
}

export default function DailyNoteEditor({
  isOpen,
  onClose,
  note,
  onSave,
  date,
}: DailyNoteEditorProps) {
  const [content, setContent] = useState('');

  useEffect(() => {
    if (isOpen) {
      setContent(note?.content || '');
    }
  }, [isOpen, note]);

  const handleSave = async () => {
    await onSave(content);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`心得 - ${formatDisplayDate(date)}`}>
      <div className="space-y-4">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="记录今天的总结、心得、反思..."
          rows={8}
          autoFocus
          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-xl transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-xl transition-colors"
          >
            保存
          </button>
        </div>
      </div>
    </Modal>
  );
}
