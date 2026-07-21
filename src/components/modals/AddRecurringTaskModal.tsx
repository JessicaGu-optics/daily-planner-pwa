import React, { useState } from 'react';
import Modal from '../ui/Modal';
import { CATEGORY_LIST, DAYS_OF_WEEK } from '../../config/constants';
import type { Category, PatternType } from '../../models/types';

interface AddRecurringTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: {
    title: string;
    category: Category;
    patternType: PatternType;
    daysOfWeek?: number[];
    daysOfMonth?: number[];
  }) => void;
}

export default function AddRecurringTaskModal({
  isOpen,
  onClose,
  onAdd,
}: AddRecurringTaskModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('life');
  const [patternType, setPatternType] = useState<PatternType>('weekly');
  const [selectedDays, setSelectedDays] = useState<number[]>([]);
  const [dayOfMonth, setDayOfMonth] = useState('');

  const toggleDay = (day: number) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      category,
      patternType,
      daysOfWeek: patternType === 'weekly' ? selectedDays : undefined,
      daysOfMonth:
        patternType === 'monthly' && dayOfMonth
          ? dayOfMonth.split(',').map(Number).filter((n) => n >= 1 && n <= 31)
          : undefined,
    });

    setTitle('');
    setCategory('life');
    setPatternType('weekly');
    setSelectedDays([]);
    setDayOfMonth('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="添加重复任务">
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
            placeholder="例如: 买菜、周报..."
            autoFocus
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                onClick={() => setCategory(cat.key)}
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

        {/* Pattern type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            重复模式
          </label>
          <div className="flex gap-2">
            {(
              [
                { key: 'daily', label: '每天' },
                { key: 'weekly', label: '每周' },
                { key: 'monthly', label: '每月' },
              ] as { key: PatternType; label: string }[]
            ).map((p) => (
              <button
                key={p.key}
                type="button"
                onClick={() => setPatternType(p.key)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  patternType === p.key
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Weekly: day picker */}
        {patternType === 'weekly' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              选择星期
            </label>
            <div className="flex gap-1.5 flex-wrap">
              {DAYS_OF_WEEK.map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => toggleDay(d.value)}
                  className={`w-10 h-10 rounded-full text-xs font-medium transition-all ${
                    selectedDays.includes(d.value)
                      ? 'bg-blue-500 text-white shadow'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Monthly: day of month */}
        {patternType === 'monthly' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              日期 (逗号分隔, 如: 1,15)
            </label>
            <input
              type="text"
              value={dayOfMonth}
              onChange={(e) => setDayOfMonth(e.target.value)}
              placeholder="1, 15"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={
            !title.trim() ||
            (patternType === 'weekly' && selectedDays.length === 0)
          }
          className="w-full py-3 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white font-medium rounded-xl transition-colors"
        >
          添加重复任务
        </button>
      </form>
    </Modal>
  );
}
