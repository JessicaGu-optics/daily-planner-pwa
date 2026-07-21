import React from 'react';
import type { Task } from '../../models/types';
import { TIMELINE_START_HOUR, TIMELINE_END_HOUR, HOUR_HEIGHT } from '../../config/constants';

interface TimelineViewProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TimelineView({ tasks, onToggle, onDelete }: TimelineViewProps) {
  const hours: number[] = [];
  for (let h = TIMELINE_START_HOUR; h <= TIMELINE_END_HOUR; h++) {
    hours.push(h);
  }

  // Filter tasks with time slots
  const slottedTasks = tasks.filter((t) => t.timeSlotStart);

  return (
    <div className="timeline-scroll overflow-y-auto" style={{ maxHeight: 'calc(100vh - 200px)' }}>
      <div className="relative">
        {hours.map((hour) => (
          <div
            key={hour}
            className="flex border-b border-gray-100 dark:border-gray-700"
            style={{ height: `${HOUR_HEIGHT}px` }}
          >
            {/* Time label */}
            <div className="w-14 flex-shrink-0 text-right pr-3 pt-0">
              <span className="text-xs text-gray-400 dark:text-gray-500">
                {String(hour).padStart(2, '0')}:00
              </span>
            </div>

            {/* Slot content area */}
            <div className="flex-1 relative border-l border-gray-200 dark:border-gray-600">
              {/* Dashed placeholder when empty */}
              <div className="absolute inset-0 border-b border-dashed border-gray-100 dark:border-gray-700/50" />
            </div>
          </div>
        ))}

        {/* Render tasks on timeline */}
        {slottedTasks.map((task) => {
          const startParts = task.timeSlotStart!.split(':').map(Number);
          const endParts = task.timeSlotEnd
            ? task.timeSlotEnd.split(':').map(Number)
            : [startParts[0] + 1, 0];

          const startHour = startParts[0] + startParts[1] / 60;
          const endHour = endParts[0] + endParts[1] / 60;
          const top = (startHour - TIMELINE_START_HOUR) * HOUR_HEIGHT;
          const height = Math.max((endHour - startHour) * HOUR_HEIGHT, 28);

          return (
            <div
              key={task.id}
              className="absolute left-14 right-2 z-10"
              style={{ top: `${top}px`, height: `${height}px` }}
            >
              <button
                onClick={() => onToggle(task.id)}
                className={`w-full h-full rounded-lg px-3 py-1 text-left text-xs transition-all ${
                  task.completed
                    ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-500 dark:text-blue-400 line-through'
                    : 'bg-blue-500 text-white shadow-md active:scale-[0.98]'
                }`}
              >
                <span className="block truncate font-medium">{task.title}</span>
                <span className="block opacity-75 text-[10px]">
                  {task.timeSlotStart}
                  {task.timeSlotEnd ? ` - ${task.timeSlotEnd}` : ''}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
