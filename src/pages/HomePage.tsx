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
  const { tasks, addTask, toggleTask, deleteTask, updateTask } = taskState;

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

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

  const handleUpdate = async (id: string, data: {
    title: string;
    category: Category;
    date: string;
    timeSlotStart?: string;
    timeSlotEnd?: string;
  }) => {
    await updateTask(id, {
      title: data.title,
      category: data.category,
      date: data.date,
      timeSlotStart: data.timeSlotStart ?? null,
      timeSlotEnd: data.timeSlotEnd ?? null,
    });
    setEditingTask(null);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowAddModal(true);
  };

  const handleClose = () => {
    setShowAddModal(false);
    setEditingTask(null);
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
              onEdit={handleEdit}
            />
          ))}
        </>
      )}

      {/* Add / Edit Modal */}
      <AddTodoModal
        isOpen={showAddModal}
        onClose={handleClose}
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        defaultDate={currentDate}
        editTask={editingTask}
      />

      {/* FAB */}
      <FAB onClick={() => { setEditingTask(null); setShowAddModal(true); }} />
    </div>
  );
}
