import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import CategorySection from '../components/todo/CategorySection';
import FAB from '../components/ui/FAB';
import EmptyState from '../components/ui/EmptyState';
import AddTodoModal from '../components/modals/AddTodoModal';
import { CATEGORY_LIST } from '../config/constants';
import type { Category, Task } from '../models/types';

export default function HomePage() {
  const { currentDate, taskState } = useAppContext();
  const { tasks, addTask, toggleTask, deleteTask } = taskState;

  const [showAddModal, setShowAddModal] = useState(false);

  const hasAnyTasks = tasks.length > 0;

  const handleAdd = async (data: {
    title: string;
    category: Category;
    date: string;
    timeSlotStart?: string;
    timeSlotEnd?: string;
  }) => {
    await addTask(data);
  };

  return (
    <div className="px-4 py-4">
      {!hasAnyTasks ? (
        <EmptyState
          icon={
            <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
          title="今天还没有待办事项"
          description="点击右下角的 + 按钮添加第一个任务吧"
        />
      ) : (
        <>
          {CATEGORY_LIST.map((cat) => (
            <CategorySection
              key={cat.key}
              categoryKey={cat.key}
              tasks={tasks.filter((t) => t.category === cat.key)}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))}
        </>
      )}

      {/* Modals */}
      <AddTodoModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAdd}
        defaultDate={currentDate}
      />

      {/* FAB */}
      <FAB onClick={() => setShowAddModal(true)} />
    </div>
  );
}
