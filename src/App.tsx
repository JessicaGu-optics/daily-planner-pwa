import React from 'react';
import { AppProvider } from './context/AppContext';
import TabNavigator from './components/layout/TabNavigator';
import PWAInstallBanner from './components/layout/PWAInstallBanner';

export default function App() {
  return (
    <AppProvider>
      <PWAInstallBanner />
      <TabNavigator />
    </AppProvider>
  );
}
