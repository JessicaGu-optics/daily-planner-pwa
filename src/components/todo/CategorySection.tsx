import React from 'react';
import type { Task } from '../../models/types';
import { CATEGORIES } from '../../config/constants';
import TodoItem from './TodoItem';

interface CategorySectionProps {
  categoryKey: string;
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit?: (task: Task) => void;
}

export default function CategorySection({
  categoryKey,
  tasks,
  onToggle,
  onDelete,
  onEdit,
}: CategorySectionProps) {
  const cat = CATEGORIES[categoryKey];
  if (!cat) return null;

  const incompleteTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  // Sort: incomplete first, then by order
  const sortedTasks = [...incompleteTasks, ...completedTasks];

  if (tasks.length === 0) return null;

  return (
    <section className="mb-5">
      {/* Header */}
      <div className="flex items-center gap-2 mb-2 px-1">
        <div className={`w-3 h-3 rounded-full ${cat.bgClass}`} />
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">{cat.label}</h3>
        <span className="text-xs text-gray-400 dark:text-gray-500">
          {incompleteTasks.length}/{tasks.length}
        </span>
      </div>

      {/* Task list */}
      <div>
        {sortedTasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </section>
  );
}
