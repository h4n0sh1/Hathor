'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Shield,
} from 'lucide-react';
import type { CertificateStats } from '@/types/certificates';

interface StatsCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: 'red' | 'yellow' | 'green' | 'purple';
  index: number;
}

const StatsCard: React.FC<StatsCardProps> = ({
  icon,
  label,
  value,
  color,
  index,
}) => {
  const colorClasses = {
    red: 'bg-red-900/20 border-red-700/50 text-red-400',
    yellow: 'bg-yellow-900/20 border-yellow-700/50 text-yellow-400',
    green: 'bg-green-900/20 border-green-700/50 text-green-400',
    purple: 'bg-cyber-900/20 border-cyber-700/50 text-cyber-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`card-sm border ${colorClasses[color]}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-dark-400 mb-2">{label}</p>
          <p className="text-3xl font-bold text-dark-50">{value}</p>
        </div>
        <div className="opacity-50">{icon}</div>
      </div>
    </motion.div>
  );
};

interface DashboardStatsProps {
  stats: CertificateStats;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard
        icon={<Shield className="w-8 h-8" />}
        label="Total Certificates"
        value={stats.total}
        color="purple"
        index={0}
      />
      <StatsCard
        icon={<CheckCircle className="w-8 h-8" />}
        label="Valid Certificates"
        value={stats.valid}
        color="green"
        index={1}
      />
      <StatsCard
        icon={<Clock className="w-8 h-8" />}
        label="Expiring Soon"
        value={stats.expiringSoon}
        color="yellow"
        index={2}
      />
      <StatsCard
        icon={<AlertTriangle className="w-8 h-8" />}
        label="Expired"
        value={stats.expired}
        color="red"
        index={3}
      />
    </div>
  );
};
