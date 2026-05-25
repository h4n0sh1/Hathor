'use client';

import React from 'react';
import { AlertCircle, CheckCircle, Clock } from 'lucide-react';
import type { EntraCertificate } from '@/types/certificates';

interface CertificateStatusBadgeProps {
  certificate: EntraCertificate;
}

export const CertificateStatusBadge: React.FC<CertificateStatusBadgeProps> = ({
  certificate,
}) => {
  const now = new Date();
  const daysUntilExpiry = Math.ceil(
    (certificate.notAfter.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (daysUntilExpiry < 0) {
    return (
      <div className="badge-danger flex items-center gap-2">
        <AlertCircle className="w-4 h-4" />
        <span>Expired</span>
      </div>
    );
  }

  if (daysUntilExpiry <= 30) {
    return (
      <div className="badge-warning flex items-center gap-2">
        <Clock className="w-4 h-4" />
        <span>Expiring in {daysUntilExpiry}d</span>
      </div>
    );
  }

  return (
    <div className="badge-success flex items-center gap-2">
      <CheckCircle className="w-4 h-4" />
      <span>Valid</span>
    </div>
  );
};
