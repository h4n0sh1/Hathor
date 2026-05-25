'use client';

import React, { useState } from 'react';
import { Copy, Trash2 } from 'lucide-react';
import { CertificateStatusBadge } from './CertificateStatusBadge';
import type { EntraCertificate } from '@/types/certificates';

interface CertificateRowProps {
  certificate: EntraCertificate;
  applicationId: string;
  onDelete?: (certificateId: string) => void;
}

export const CertificateRow: React.FC<CertificateRowProps> = ({
  certificate,
  applicationId,
  onDelete,
}) => {
  const [copied, setCopied] = useState(false);

  const copyThumbprint = () => {
    navigator.clipboard.writeText(certificate.thumbprint);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatThumbprint = (thumbprint: string) => {
    return thumbprint.toUpperCase().slice(0, 20) + '...';
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  };

  return (
    <tr className="border-b border-dark-700 hover:bg-dark-800/50 transition-colors">
      <td className="px-6 py-4">
        <div className="flex flex-col gap-1">
          <span className="font-medium text-dark-50">{certificate.displayName}</span>
          <span className="text-xs text-dark-500">{certificate.subject}</span>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <code className="text-xs bg-dark-800 px-2 py-1 rounded text-cyber-400 font-mono">
            {formatThumbprint(certificate.thumbprint)}
          </code>
          <button
            onClick={copyThumbprint}
            className="p-1 hover:bg-dark-700 rounded transition-colors"
            title="Copy thumbprint"
          >
            <Copy className="w-4 h-4 text-dark-400 hover:text-cyber-400" />
          </button>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className="text-sm text-dark-400">{certificate.issuer}</span>
      </td>
      <td className="px-6 py-4">
        <span className="text-sm text-dark-300">{formatDate(certificate.notBefore)}</span>
      </td>
      <td className="px-6 py-4">
        <span className="text-sm text-dark-300">{formatDate(certificate.notAfter)}</span>
      </td>
      <td className="px-6 py-4">
        <CertificateStatusBadge certificate={certificate} />
      </td>
      <td className="px-6 py-4">
        <button
          onClick={() => onDelete?.(certificate.id)}
          className="p-2 hover:bg-red-900/20 rounded transition-colors"
          title="Delete certificate"
        >
          <Trash2 className="w-4 h-4 text-red-400 hover:text-red-300" />
        </button>
      </td>
    </tr>
  );
};
