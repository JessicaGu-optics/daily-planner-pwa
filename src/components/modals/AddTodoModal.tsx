import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import { CATEGORY_LIST } from '../../config/constants';
import type { Category, Task } from '../../models/types';

interface AddTodoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: {
    title: string;
    category: Category;
    date: string;
    timeSlotStart?: string;
    timeSlotEnd?: string;
  }) => void;
  onUpdate?: (id: string, data: {
    title: string;
    category: Category;
    date: string;
    timeSlotStart?: string;
    timeSlotEnd?: string;
  }) => void;
  defaultDate: string;
  defaultCategory?: Category;
  editTask?: Task | null;
}

export default function AddTodoModal({
  isOpen,
  onClose,
  onAdd,
  onUpdate,
  defaultDate,
  defaultCategory,
  editTask,
}: AddTodoModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>(defaultCategory || 'main');
  const [hasTime, setHasTime] = useState(false);
  const [timeStart, setTimeStart] = useState('');
  const [timeEnd, setTimeEnd] = useState('');

  const isEditing = !!editTask;

  // Pre-fill form when editing
  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setCategory(editTask.category);
      if (editTask.timeSlotStart) {
        setHasTime(true);
        setTimeStart(editTask.timeSlotStart);
        setTimeEnd(editTask.timeSlotEnd || '');
      } else {
        setHasTime(false);
        setTimeStart('');
        setTimeEnd('');
      }
    } else {
      setTitle('');
      setCategory(defaultCategory || 'main');
      setHasTime(false);
      setTimeStart('');
      setTimeEnd('');
    }
  }, [editTask, isOpen, defaultCategory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const data = {
      title: title.trim(),
      category,
      date: defaultDate,
      timeSlotStart: hasTime && timeStart ? timeStart : undefined,
      timeSlotEnd: hasTime && timeEnd ? timeEnd : undefined,
    };

    if (isEditing && onUpdate) {
      onUpdate(editTask!.id, data);
    } else {
      onAdd(data);
    }

    // Reset
    setTitle('');
    setCategory(defaultCategory || 'main');
    setHasTime(false);
    setTimeStart('');
    setTimeEnd('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? '编辑待办' : '添加待办'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            任务名称
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="输入任务..."
            autoFocus
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            分类
          </label>
          <div className="flex gap-2">
            {CATEGORY_LIST.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  setCategory(cat.key);
                  if (cat.key !== 'main') setHasTime(false);
                }}
                className={`flex-1 py-2.5 px-3 rounded-xl text-sm font-medium transition-all ${
                  category === cat.key
                    ? `${cat.bgClass} text-white shadow-md`
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Time slot (only for main job) */}
        {category === 'main' && (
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
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={!title.trim()}
          className="w-full py-3 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white font-medium rounded-xl transition-colors"
        >
          {isEditing ? '保存修改' : '添加'}
        </button>

        {/* Cancel edit */}
        {isEditing && (
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 text-sm text-gray-500 dark:text-gray-400"
          >
            取消
          </button>
        )}
      </form>
    </Modal>
  );
}
