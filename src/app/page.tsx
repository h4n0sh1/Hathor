'use client';

import React, { useMemo } from 'react';
import { RootLayout } from '@/components/Layout/RootLayout';
import { DashboardStats } from '@/components/Dashboard/DashboardStats';
import { TrendChart } from '@/components/Dashboard/TrendChart';
import { RecentActivity } from '@/components/Dashboard/RecentActivity';
import { motion } from 'framer-motion';
import { useCertificateStore } from '@/store/certificateStore';
import { calculateCertificateStats } from '@/lib/certificateUtils';

export default function DashboardPage() {
  const { applications } = useCertificateStore();

  const stats = useMemo(() => {
    const allCerts = applications.flatMap((app) => app.certificates);
    return calculateCertificateStats(allCerts);
  }, [applications]);

  return (
    <RootLayout>
      <div className="p-8 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h1 className="text-4xl font-bold text-dark-50">
            Certificate Dashboard
          </h1>
          <p className="text-dark-400">
            Monitor and manage your Entra-ID application certificates
          </p>
        </motion.div>

        {/* Stats Cards */}
        <DashboardStats stats={stats} />

        {/* Charts & Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <TrendChart applications={applications} />
          </div>
          <div>
            <RecentActivity applications={applications} />
          </div>
        </div>
      </div>
    </RootLayout>
  );
}
