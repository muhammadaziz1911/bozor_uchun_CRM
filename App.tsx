import React, { useState } from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import { Login } from './components/Login';
import { Layout } from './components/Layout';
import { POS } from './components/POS';
import { Dashboard } from './components/Dashboard';
import { Settings } from './components/Settings';
import { AIAnalysis } from './components/AIAnalysis';
import { UserRole } from './types';

const MainApp: React.FC = () => {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState('pos');

  if (!user) {
    return <Login />;
  }

  // Route Guard Logic
  const renderContent = () => {
    if (activeTab === 'pos') return <POS />;
    
    // Role Checks
    if (activeTab === 'dashboard' && user.role === UserRole.ADMIN) return <Dashboard />;
    if (activeTab === 'settings' && user.role === UserRole.ADMIN) return <Settings />;
    if (activeTab === 'ai' && user.role === UserRole.ADMIN) return <AIAnalysis />;
    
    if (activeTab === 'products') {
        // Simplified Placeholder for Products management
        return <div className="p-8 text-slate-500 text-center">Mahsulotlar ro'yxati va ombor boshqaruvi (Operator va Admin uchun)</div>;
    }

    return <div className="p-8 text-red-500">Ruxsat yo'q yoki sahifa topilmadi.</div>;
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}