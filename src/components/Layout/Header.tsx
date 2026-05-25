'use client';

import React from 'react';
import {
  Bell,
  Search,
  Settings,
  User,
} from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="h-16 border-b border-dark-700 bg-dark-900 flex items-center justify-between px-8 sticky top-0 z-40">
      {/* Search Bar */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-500" />
          <input
            type="text"
            placeholder="Search certificates, applications..."
            className="input w-full pl-10 py-2 text-sm"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4 ml-8">
        {/* Notifications */}
        <button className="relative p-2 hover:bg-dark-800 rounded-lg transition-all duration-200">
          <Bell className="w-5 h-5 text-dark-400 hover:text-cyber-400" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* Settings */}
        <button className="p-2 hover:bg-dark-800 rounded-lg transition-all duration-200">
          <Settings className="w-5 h-5 text-dark-400 hover:text-cyber-400" />
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-3 px-4 py-2 hover:bg-dark-800 rounded-lg transition-all duration-200">
          <div className="w-8 h-8 bg-gradient-to-br from-cyber-500 to-cyber-600 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm text-dark-300">Admin</span>
        </button>
      </div>
    </header>
  );
};
