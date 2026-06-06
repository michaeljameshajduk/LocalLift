import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Stats from './components/Stats';
import ReviewsList from './components/ReviewsList';
import SettingsForm from './components/SettingsForm';
import { Bell, Search, User } from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <Stats />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <ReviewsList type="google" />
              <ReviewsList type="private" />
            </div>
          </div>
        );
      case 'reviews':
        return <div className="animate-in slide-in-from-right-4 duration-500"><ReviewsList type="google" /></div>;
      case 'feedback':
        return <div className="animate-in slide-in-from-right-4 duration-500"><ReviewsList type="private" /></div>;
      case 'settings':
        return <div className="animate-in slide-in-from-right-4 duration-500"><SettingsForm /></div>;
      default:
        return <Stats />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto h-screen">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search leads or reviews..."
              className="w-full bg-gray-100 border-none rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-trust-blue focus:bg-white transition-all outline-none"
            />
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative text-gray-500 hover:text-gray-900 transition-colors">
              <Bell size={22} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                3
              </span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-gray-100">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-gray-900 leading-none">Alex Rivera</div>
                <div className="text-xs text-gray-500 mt-1">Admin</div>
              </div>
              <div className="w-10 h-10 bg-trust-blue rounded-xl flex items-center justify-center text-white font-bold">
                AR
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 capitalize">{activeTab}</h1>
            <p className="text-gray-500 mt-1">Manage your local reputation and lead capture.</p>
          </div>
          
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
