import React, { useState } from 'react';
import Modal from '../ui/Modal';

interface AddMainJobTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: {
    title: string;
    date: string;
    timeSlotStart?: string;
    timeSlotEnd?: string;
  }) => void;
  defaultDate: string;
}

export default function AddMainJobTaskModal({
  isOpen,
  onClose,
  onAdd,
  defaultDate,
}: AddMainJobTaskModalProps) {
  const [title, setTitle] = useState('');
  const [hasTime, setHasTime] = useState(true);
  const [timeStart, setTimeStart] = useState('');
  const [timeEnd, setTimeEnd] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      date: defaultDate,
      timeSlotStart: hasTime && timeStart ? timeStart : undefined,
      timeSlotEnd: hasTime && timeEnd ? timeEnd : undefined,
    });

    setTitle('');
    setHasTime(true);
    setTimeStart('');
    setTimeEnd('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="添加主业任务">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            任务名称
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="输入工作任务..."
            autoFocus
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <input
              type="checkbox"
              checked={hasTime}
              onChange={(e) => setHasTime(e.target.checked)}
              className="w-4 h-4 rounded text-blue-500 focus:ring-blue-500"
            />
            添加时间段
          </label>
          {hasTime && (
            <div className="flex items-center gap-2">
              <input
                type="time"
                value={timeStart}
                onChange={(e) => setTimeStart(e.target.value)}
                className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-gray-400">至</span>
              <input
                type="time"
                value={timeEnd}
                onChange={(e) => setTimeEnd(e.target.value)}
                className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={!title.trim()}
          className="w-full py-3 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white font-medium rounded-xl transition-colors"
        >
          添加
        </button>
      </form>
    </Modal>
  );
}
