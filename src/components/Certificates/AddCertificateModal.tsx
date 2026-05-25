'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useCertificateStore } from '@/store/certificateStore';
import type { EntraCertificate } from '@/types/certificates';

interface AddCertificateModalProps {
  applicationId: string;
  onClose: () => void;
}

export const AddCertificateModal: React.FC<AddCertificateModalProps> = ({
  applicationId,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    displayName: '',
    thumbprint: '',
    issuer: '',
    subject: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const { addCertificateToApp } = useCertificateStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Simulated certificate creation
      const newCert: EntraCertificate = {
        id: `cert-${Date.now()}`,
        displayName: formData.displayName,
        thumbprint: formData.thumbprint,
        issuer: formData.issuer,
        subject: formData.subject,
        notBefore: new Date(),
        notAfter: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
        keyUsage: ['digitalSignature', 'keyEncipherment'],
        subjectAlternativeNames: [],
        serialNumber: Math.random().toString(16).slice(2),
      };

      addCertificateToApp(applicationId, newCert);
      onClose();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="card max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-dark-50">Add Certificate</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-dark-800 rounded transition-colors"
          >
            <X className="w-5 h-5 text-dark-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">
              Certificate Name
            </label>
            <input
              type="text"
              value={formData.displayName}
              onChange={(e) =>
                setFormData({ ...formData, displayName: e.target.value })
              }
              className="input w-full"
              placeholder="e.g., Production Certificate"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">
              Thumbprint
            </label>
            <input
              type="text"
              value={formData.thumbprint}
              onChange={(e) =>
                setFormData({ ...formData, thumbprint: e.target.value })
              }
              className="input w-full font-mono text-xs"
              placeholder="SHA1 thumbprint"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">
              Issuer
            </label>
            <input
              type="text"
              value={formData.issuer}
              onChange={(e) =>
                setFormData({ ...formData, issuer: e.target.value })
              }
              className="input w-full"
              placeholder="Certificate issuer"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">
              Subject
            </label>
            <input
              type="text"
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              className="input w-full"
              placeholder="Certificate subject"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary flex-1"
            >
              {isLoading ? 'Adding...' : 'Add Certificate'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
