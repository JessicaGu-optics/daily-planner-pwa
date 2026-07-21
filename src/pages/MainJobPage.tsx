import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import TimelineView from '../components/mainjob/TimelineView';
import AddMainJobTaskModal from '../components/modals/AddMainJobTaskModal';
import TodoItem from '../components/todo/TodoItem';
import DailyNoteCard from '../components/note/DailyNoteCard';
import DailyNoteEditor from '../components/modals/DailyNoteEditor';
import ExportSection from '../components/export/ExportSection';
import FAB from '../components/ui/FAB';
import EmptyState from '../components/ui/EmptyState';
import type { Category, Task } from '../models/types';

export default function MainJobPage() {
  const { currentDate, taskState, noteState } = useAppContext();
  const { tasks, addTask, toggleTask, deleteTask, updateTask } = taskState;
  const { note, saveNote } = noteState;
  const [showAddModal, setShowAddModal] = useState(false);
  const [showNoteEditor, setShowNoteEditor] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const mainTasks = tasks.filter((t) => t.category === 'main');
  const slottedTasks = mainTasks.filter((t) => t.timeSlotStart);
  const unslottedTasks = mainTasks.filter((t) => !t.timeSlotStart);

  const handleAdd = async (data: {
    title: string;
    date: string;
    timeSlotStart?: string;
    timeSlotEnd?: string;
  }) => {
    await addTask({
      ...data,
      category: 'main' as Category,
    });
  };

  const handleUpdate = async (id: string, data: {
    title: string;
    date: string;
    timeSlotStart?: string;
    timeSlotEnd?: string;
  }) => {
    await updateTask(id, {
      title: data.title,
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
    <div className="px-4 py-4 pb-20">
      {mainTasks.length === 0 ? (
        <EmptyState
          icon={
            <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          }
          title="今天还没有主业任务"
          description="点击右下角的 + 添加工作任务"
        />
      ) : (
        <>
          {/* Timeline */}
          {slottedTasks.length > 0 && (
            <div className="mb-4">
              <div className="mb-2">
                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                  时间轴
                </h3>
              </div>
              <TimelineView
                tasks={slottedTasks}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={handleEdit}
              />
            </div>
          )}

          {/* Unslotted tasks */}
          {unslottedTasks.length > 0 && (
            <div className="mt-4">
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">
                其他任务
              </h3>
              {unslottedTasks.map((task) => (
                <TodoItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                  onEdit={handleEdit}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* Daily Note */}
      <DailyNoteCard
        note={note}
        onEdit={() => setShowNoteEditor(true)}
      />

      {/* Export Section */}
      <div className="mt-4 mb-4">
        <ExportSection />
      </div>

      {/* FAB */}
      <FAB onClick={() => { setEditingTask(null); setShowAddModal(true); }} label="添加主业任务" />

      {/* Add / Edit Modal */}
      <AddMainJobTaskModal
        isOpen={showAddModal}
        onClose={handleClose}
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        defaultDate={currentDate}
        editTask={editingTask}
      />

      <DailyNoteEditor
        isOpen={showNoteEditor}
        onClose={() => setShowNoteEditor(false)}
        note={note}
        onSave={saveNote}
        date={currentDate}
      />
    </div>
  );
}
