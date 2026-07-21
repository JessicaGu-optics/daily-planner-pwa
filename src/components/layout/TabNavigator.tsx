import React from 'react';
import { useAppContext } from '../../context/AppContext';
import TabBar from './TabBar';
import DateHeader from './DateHeader';
import HomePage from '../../pages/HomePage';
import MainJobPage from '../../pages/MainJobPage';
import SettingsPage from '../../pages/SettingsPage';

export default function TabNavigator() {
  const { activeTab, setActiveTab, isReady } = useAppContext();

  if (!isReady) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-[3px] border-blue-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-gray-500 dark:text-gray-400 text-sm">加载中...</span>
        </div>
      </div>
    );
  }

  const showDateHeader = activeTab === 'home' || activeTab === 'mainjob';

  return (
    <div className="h-full flex flex-col">
      {showDateHeader && <DateHeader />}

      <main className="flex-1 overflow-y-auto pb-16">
        {activeTab === 'home' && <HomePage />}
        {activeTab === 'mainjob' && <MainJobPage />}
        {activeTab === 'settings' && <SettingsPage />}
      </main>

      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
