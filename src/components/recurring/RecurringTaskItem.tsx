import React from 'react';
import type { RecurringTask } from '../../models/types';
import { CATEGORIES } from '../../config/constants';
import { describePattern } from '../../services/recurringService';

interface RecurringTaskItemProps {
  task: RecurringTask;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function RecurringTaskItem({ task, onToggle, onDelete }: RecurringTaskItemProps) {
  const cat = CATEGORIES[task.category];

  return (
    <div className="flex items-center gap-3 bg-white dark:bg-gray-800 rounded-xl px-4 py-3 shadow-sm">
      {/* Category dot */}
      <div className={`w-3 h-3 rounded-full flex-shrink-0 ${cat.bgClass}`} />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm truncate ${!task.active ? 'line-through text-gray-400' : 'text-gray-900 dark:text-gray-100'}`}>
          {task.title}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
          {cat.label} · {describePattern(task)}
        </p>
      </div>

      {/* Toggle active */}
      <button
        onClick={() => onToggle(task.id)}
        className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${
          task.active ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'
        }`}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
            task.active ? 'left-[22px]' : 'left-0.5'
          }`}
        />
      </button>

      {/* Delete */}
      <button
        onClick={() => onDelete(task.id)}
        className="flex-shrink-0 p-1.5 text-gray-400 hover:text-red-500 rounded-lg touch-target"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}
