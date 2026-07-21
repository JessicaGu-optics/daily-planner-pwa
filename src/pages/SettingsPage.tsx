import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import RecurringTaskItem from '../components/recurring/RecurringTaskItem';
import AddRecurringTaskModal from '../components/modals/AddRecurringTaskModal';

import EmptyState from '../components/ui/EmptyState';
import { estimateStorageUsage, formatBytes } from '../utils/storage';
import { db } from '../db/db';
import type { Category, PatternType } from '../models/types';

export default function SettingsPage() {
  const { recurringState, isDark, toggleDark } = useAppContext();
  const { recurringTasks, addRecurringTask, toggleRecurringTask, deleteRecurringTask } =
    recurringState;
  const [showAddRecurring, setShowAddRecurring] = useState(false);
  const [storageInfo, setStorageInfo] = useState<{
    usage: number;
    quota: number;
    percentUsed: number;
  } | null>(null);

  useEffect(() => {
    estimateStorageUsage().then(setStorageInfo);
  }, []);

  const handleAddRecurring = async (data: {
    title: string;
    category: Category;
    patternType: PatternType;
    daysOfWeek?: number[];
    daysOfMonth?: number[];
  }) => {
    await addRecurringTask(data);
  };

  const handleClearOld = async () => {
    if (!confirm('这将删除30天前的所有任务，确定继续吗？')) return;
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const cutoffDate = thirtyDaysAgo.toISOString().split('T')[0];

    const oldTasks = await db.tasks.where('date').below(cutoffDate).toArray();
    await db.tasks.bulkDelete(oldTasks.map((t) => t.id));
    alert(`已清除 ${oldTasks.length} 条旧任务`);
  };

  return (
    <div className="px-4 py-4 space-y-6 pb-16">
      {/* Recurring Tasks */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            周期任务
          </h2>
          <button
            onClick={() => setShowAddRecurring(true)}
            className="px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-xs font-medium rounded-lg transition-colors"
          >
            添加
          </button>
        </div>

        {recurringTasks.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
            <EmptyState
              title="暂无周期任务"
              description="添加重复任务，如每周三买菜"
            />
          </div>
        ) : (
          <div className="space-y-2">
            {recurringTasks.map((task) => (
              <RecurringTaskItem
                key={task.id}
                task={task}
                onToggle={toggleRecurringTask}
                onDelete={deleteRecurringTask}
              />
            ))}
          </div>
        )}
      </div>

      {/* Appearance */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          外观
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">暗色模式</span>
          <button
            onClick={toggleDark}
            className={`relative w-11 h-6 rounded-full transition-colors ${
              isDark ? 'bg-blue-500' : 'bg-gray-300'
            }`}
          >
            <span
              className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                isDark ? 'left-[22px]' : 'left-0.5'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          数据管理
        </h3>

        {storageInfo && (
          <div className="mb-3">
            <div className="flex justify-between text-xs text-gray-400 dark:text-gray-500 mb-1">
              <span>已使用: {formatBytes(storageInfo.usage)}</span>
              <span>总计: {formatBytes(storageInfo.quota)}</span>
            </div>
            <div className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all"
                style={{ width: `${Math.min(storageInfo.percentUsed, 100)}%` }}
              />
            </div>
          </div>
        )}

        <button
          onClick={handleClearOld}
          className="w-full py-2.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
        >
          清除 30 天前的数据
        </button>
      </div>

      {/* About */}
      <div className="text-center text-xs text-gray-400 dark:text-gray-500 pb-8">
        <p>每日计划 v1.0.0</p>
        <p>数据仅存储在本地浏览器</p>
      </div>

      {/* Add Recurring Modal */}
      <AddRecurringTaskModal
        isOpen={showAddRecurring}
        onClose={() => setShowAddRecurring(false)}
        onAdd={handleAddRecurring}
      />
    </div>
  );
}
