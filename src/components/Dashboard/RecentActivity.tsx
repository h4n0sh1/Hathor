'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, AlertTriangle, Plus } from 'lucide-react';
import type { EntraApplication } from '@/types/certificates';

interface RecentActivityProps {
  applications: EntraApplication[];
}

export const RecentActivity: React.FC<RecentActivityProps> = ({
  applications,
}) => {
  // Mock recent activity
  const activities = [
    {
      id: '1',
      type: 'expiring',
      message: 'Certificate expiring in 15 days',
      app: applications[0]?.displayName || 'App',
      time: '2 hours ago',
      icon: Clock,
    },
    {
      id: '2',
      type: 'expired',
      message: 'Certificate expired',
      app: applications[0]?.displayName || 'App',
      time: '5 hours ago',
      icon: AlertTriangle,
    },
    {
      id: '3',
      type: 'added',
      message: 'New certificate added',
      app: applications[0]?.displayName || 'App',
      time: '1 day ago',
      icon: Plus,
    },
  ];

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'expiring':
        return 'bg-yellow-900/20 border-yellow-700/50 text-yellow-400';
      case 'expired':
        return 'bg-red-900/20 border-red-700/50 text-red-400';
      case 'added':
        return 'bg-green-900/20 border-green-700/50 text-green-400';
      default:
        return 'bg-cyber-900/20 border-cyber-700/50 text-cyber-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="card h-full"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-dark-50">Recent Activity</h3>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = activity.icon;
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className={`p-4 rounded-lg border ${getActivityColor(activity.type)}`}
            >
              <div className="flex gap-3">
                <Icon className="w-5 h-5 flex-shrink-0 mt-1" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-dark-50">
                    {activity.message}
                  </p>
                  <p className="text-xs text-dark-400 mt-1">
                    {activity.app} • {activity.time}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <button className="w-full mt-6 px-4 py-2 text-sm text-cyber-400 hover:text-cyber-300 transition-colors">
        View All Activity →
      </button>
    </motion.div>
  );
};
