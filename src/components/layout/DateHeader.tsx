import React, { useRef } from 'react';
import { useAppContext } from '../../context/AppContext';
import { formatDisplayDate, addDaysStr, subDaysStr } from '../../utils/date';

export default function DateHeader() {
  const { currentDate, setCurrentDate, goToToday } = useAppContext();
  const dateInputRef = useRef<HTMLInputElement>(null);

  const handlePrev = () => setCurrentDate(subDaysStr(currentDate, 1));
  const handleNext = () => setCurrentDate(addDaysStr(currentDate, 1));

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      setCurrentDate(e.target.value);
    }
  };

  return (
    <div className="safe-top bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Prev day */}
        <button
          onClick={handlePrev}
          className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg touch-target flex items-center justify-center"
          aria-label="前一天"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Date display + calendar picker */}
        <div className="flex items-center gap-1">
          <button
            onClick={goToToday}
            className="px-3 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {formatDisplayDate(currentDate)}
            </span>
          </button>

          {/* Calendar icon → opens native date picker */}
          <button
            onClick={() => dateInputRef.current?.showPicker()}
            className="p-1.5 text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 rounded-lg touch-target flex items-center justify-center transition-colors"
            aria-label="选择日期"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>

          {/* Hidden native date input */}
          <input
            ref={dateInputRef}
            type="date"
            value={currentDate}
            onChange={handleDateChange}
            className="absolute opacity-0 w-0 h-0 pointer-events-none"
            style={{ position: 'absolute', left: '-9999px' }}
          />
        </div>

        {/* Next day */}
        <button
          onClick={handleNext}
          className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg touch-target flex items-center justify-center"
          aria-label="后一天"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
