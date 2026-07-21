import React, { useState } from 'react';
import { getTodayStr, subDaysStr, formatDisplayDate } from '../../utils/date';
import { exportToText, downloadTextFile } from '../../services/exportService';

export default function ExportSection() {
  const todayStr = getTodayStr();
  const [startDate, setStartDate] = useState(subDaysStr(todayStr, 7));
  const [endDate, setEndDate] = useState(todayStr);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleExport = async () => {
    setLoading(true);
    setMessage('');
    try {
      const content = await exportToText(startDate, endDate);
      const filename = `主业工作_${startDate}_${endDate}.txt`;
      downloadTextFile(content, filename);
      setMessage('导出成功！');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('导出失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
        导出主业数据
      </h3>

      <div className="flex items-center gap-2 mb-3">
        <div className="flex-1">
          <label className="block text-xs text-gray-400 dark:text-gray-500 mb-1">开始日期</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <span className="text-gray-400 mt-5">至</span>
        <div className="flex-1">
          <label className="block text-xs text-gray-400 dark:text-gray-500 mb-1">结束日期</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <button
        onClick={handleExport}
        disabled={loading}
        className="w-full py-2.5 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white text-sm font-medium rounded-lg transition-colors"
      >
        {loading ? '导出中...' : '导出为 Text 文件'}
      </button>

      {message && (
        <p className={`text-xs text-center mt-2 ${message.includes('成功') ? 'text-green-500' : 'text-red-500'}`}>
          {message}
        </p>
      )}
    </div>
  );
}
