'use client';

import React from 'react';
import Link from 'next/link';
import {
  Shield,
  BarChart3,
  FileText,
  Settings,
  LogOut,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { HathorMark } from './HathorMark';

export const Sidebar: React.FC = () => {
  const menuItems = [
    {
      label: 'Dashboard',
      icon: BarChart3,
      href: '/',
      badge: null,
    },
    {
      label: 'Certificates',
      icon: Shield,
      href: '/certificates',
      badge: 'Updated',
    },
    {
      label: 'Reports',
      icon: FileText,
      href: '/reports',
      badge: null,
    },
    {
      label: 'Settings',
      icon: Settings,
      href: '/settings',
      badge: null,
    },
  ];

  return (
    <aside className="w-64 bg-dark-900 border-r border-dark-700 flex flex-col">
      {/* Logo */}
      <div className="h-16 border-b border-dark-700 flex items-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-3"
        >
          <div className="w-8 h-8 rounded-lg overflow-hidden shadow-lg shadow-cyber-900/30 ring-1 ring-cyber-400/30">
            <HathorMark className="w-full h-full" />
          </div>
          <h1 className="text-xl font-bold text-cyber-400">Hathor</h1>
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={item.href}>
                <div className="group flex items-center gap-3 px-4 py-3 rounded-lg text-dark-300 hover:text-cyber-400 hover:bg-dark-800 transition-all duration-200 cursor-pointer">
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto text-xs px-2 py-1 bg-cyber-900 text-cyber-300 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </div>
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-dark-700 px-3 py-4">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-dark-400 hover:text-dark-200 hover:bg-dark-800 transition-all duration-200">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};
