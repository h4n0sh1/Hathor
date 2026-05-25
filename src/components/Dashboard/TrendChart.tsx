'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { EntraApplication } from '@/types/certificates';

interface TrendChartProps {
  applications: EntraApplication[];
}

export const TrendChart: React.FC<TrendChartProps> = () => {
  const mockData = [
    { month: 'Jan', valid: 42, expiring: 3, expired: 1 },
    { month: 'Feb', valid: 43, expiring: 2, expired: 1 },
    { month: 'Mar', valid: 44, expiring: 1, expired: 1 },
    { month: 'Apr', valid: 44, expiring: 2, expired: 1 },
    { month: 'May', valid: 45, expiring: 1, expired: 0 },
    { month: 'Jun', valid: 46, expiring: 0, expired: 0 },
  ];

  const maxValue = Math.max(...mockData.map((d) => d.valid + d.expiring + d.expired));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="card"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-dark-50 mb-2">
          Certificate Trends
        </h3>
        <p className="text-sm text-dark-400">Last 6 months</p>
      </div>

      <div className="space-y-4">
        {mockData.map((item, index) => (
          <div key={item.month}>
            <div className="flex justify-between items-end gap-4">
              <span className="text-sm text-dark-400 w-10">{item.month}</span>
              <div className="flex-1 flex items-end gap-1 h-12">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(item.valid / maxValue) * 100}%` }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="flex-1 bg-green-600 rounded-t opacity-80 hover:opacity-100 transition-opacity"
                  title={`Valid: ${item.valid}`}
                />
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(item.expiring / maxValue) * 100}%` }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="flex-1 bg-yellow-600 rounded-t opacity-80 hover:opacity-100 transition-opacity"
                  title={`Expiring: ${item.expiring}`}
                />
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(item.expired / maxValue) * 100}%` }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="flex-1 bg-red-600 rounded-t opacity-80 hover:opacity-100 transition-opacity"
                  title={`Expired: ${item.expired}`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-6 mt-8 pt-4 border-t border-dark-700">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-600 rounded" />
          <span className="text-xs text-dark-400">Valid</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-600 rounded" />
          <span className="text-xs text-dark-400">Expiring Soon</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-600 rounded" />
          <span className="text-xs text-dark-400">Expired</span>
        </div>
      </div>
    </motion.div>
  );
};
