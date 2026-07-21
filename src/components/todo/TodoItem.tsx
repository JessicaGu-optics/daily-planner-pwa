import React, { useState, useRef } from 'react';
import type { Task } from '../../models/types';
import { CATEGORIES } from '../../config/constants';

interface TodoItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit?: (task: Task) => void;
}

export default function TodoItem({ task, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [swipeX, setSwipeX] = useState(0);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const touchStartX = useRef(0);
  const cat = CATEGORIES[task.category];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setConfirmDelete(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.touches[0].clientX;
    if (diff > 0 && diff < 120) {
      setSwipeX(diff);
    }
  };

  const handleTouchEnd = () => {
    if (swipeX > 60) {
      setSwipeX(80);
    } else {
      setSwipeX(0);
    }
  };

  const handleDelete = () => {
    if (confirmDelete) {
      onDelete(task.id);
    } else {
      setConfirmDelete(true);
      setSwipeX(80);
      setTimeout(() => {
        setConfirmDelete(false);
        setSwipeX(0);
      }, 3000);
    }
  };

  return (
    <div className="swipe-container rounded-lg mb-1.5">
      {/* Delete background */}
      <div
        className="swipe-bg bg-red-500 rounded-lg"
        style={{ width: `${swipeX}px` }}
      >
        <button
          onClick={handleDelete}
          className="text-white text-sm font-medium px-4 h-full flex items-center"
        >
          {confirmDelete ? '确认删除?' : '删除'}
        </button>
      </div>

      {/* Task content */}
      <div
        className={`relative bg-white dark:bg-gray-800 border-l-4 rounded-lg shadow-sm transition-transform ${
          cat.borderClass
        } ${task.completed ? 'opacity-60' : ''}`}
        style={{ transform: `translateX(-${swipeX}px)` }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="flex items-center px-3 py-3">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(task.id)}
            className={`flex-shrink-0 w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center transition-colors ${
              task.completed
                ? 'bg-blue-500 border-blue-500 text-white check-animate'
                : 'border-gray-300 dark:border-gray-500'
            }`}
          >
            {task.completed && (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>

          {/* Content — tap to edit */}
          <div
            className="flex-1 min-w-0 cursor-pointer"
            onClick={() => onEdit?.(task)}
          >
            <p
              className={`text-sm truncate ${
                task.completed
                  ? 'line-through text-gray-400 dark:text-gray-500'
                  : 'text-gray-900 dark:text-gray-100'
              }`}
            >
              {task.title}
            </p>
            {task.timeSlotStart && (
              <span className={`inline-block mt-1 text-xs px-1.5 py-0.5 rounded ${cat.lightBgClass} ${cat.textClass}`}>
                {task.timeSlotStart}
                {task.timeSlotEnd ? ` - ${task.timeSlotEnd}` : ''}
              </span>
            )}
          </div>

          {/* Edit button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.(task);
            }}
            className="flex-shrink-0 ml-2 p-2 text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 rounded-lg touch-target transition-colors"
            aria-label="编辑"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>

          {/* Rollover indicator */}
          {task.rolledOverFrom && (
            <span
              className="flex-shrink-0 ml-1 text-xs text-orange-500 dark:text-orange-400"
              title={`从 ${task.rolledOverFrom} 顺延`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
