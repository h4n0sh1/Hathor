'use client';

import React, { useState } from 'react';
import { Search, Filter, Plus } from 'lucide-react';
import { useCertificateStore } from '@/store/certificateStore';
import { CertificateRow } from './CertificateRow';
import { AddCertificateModal } from './AddCertificateModal';
import type { EntraApplication } from '@/types/certificates';

interface CertificateTableProps {
  applications: EntraApplication[];
}

export const CertificateTable: React.FC<CertificateTableProps> = ({
  applications,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState<string | null>(
    applications[0]?.id || null
  );
  const { filters, setFilters, removeCertificateFromApp } = useCertificateStore();

  const selectedApp = applications.find((app) => app.id === selectedAppId);
  const allCerts = selectedApp?.certificates || [];

  const filteredCerts = allCerts.filter((cert) => {
    if (filters.searchTerm) {
      const search = filters.searchTerm.toLowerCase();
      return (
        cert.displayName.toLowerCase().includes(search) ||
        cert.thumbprint.toLowerCase().includes(search) ||
        cert.issuer.toLowerCase().includes(search)
      );
    }
    return true;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-dark-50">Certificates</h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Certificate
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-4 items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-500" />
          <input
            type="text"
            placeholder="Search by name, thumbprint, issuer..."
            value={filters.searchTerm}
            onChange={(e) => setFilters({ searchTerm: e.target.value })}
            className="input w-full pl-10"
          />
        </div>

        <select
          value={filters.expiryStatus}
          onChange={(e) =>
            setFilters({ expiryStatus: e.target.value as any })
          }
          className="input"
        >
          <option value="all">All Status</option>
          <option value="valid">Valid</option>
          <option value="expiring-soon">Expiring Soon</option>
          <option value="expired">Expired</option>
        </select>

        <button className="btn-secondary flex items-center gap-2">
          <Filter className="w-4 h-4" />
          More Filters
        </button>
      </div>

      {/* Application Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {applications.map((app) => (
          <button
            key={app.id}
            onClick={() => setSelectedAppId(app.id)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all duration-200 ${
              selectedAppId === app.id
                ? 'bg-cyber-600 text-white'
                : 'bg-dark-800 text-dark-300 hover:bg-dark-700'
            }`}
          >
            {app.displayName}
            <span className="ml-2 text-xs opacity-75">
              ({app.certificates.length})
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-700 bg-dark-800">
                <th className="px-6 py-4 text-left text-xs font-semibold text-dark-400 uppercase">
                  Certificate
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-dark-400 uppercase">
                  Thumbprint
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-dark-400 uppercase">
                  Issuer
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-dark-400 uppercase">
                  Valid From
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-dark-400 uppercase">
                  Expires
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-dark-400 uppercase">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-dark-400 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredCerts.length > 0 ? (
                filteredCerts.map((cert) => (
                  <CertificateRow
                    key={cert.id}
                    certificate={cert}
                    applicationId={selectedAppId || ''}
                    onDelete={(certId) =>
                      removeCertificateFromApp(selectedAppId || '', certId)
                    }
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <p className="text-dark-400">No certificates found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Certificate Modal */}
      {showAddModal && (
        <AddCertificateModal
          applicationId={selectedAppId || ''}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
};
