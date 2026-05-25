'use client';

import React, { useEffect } from 'react';
import { RootLayout } from '@/components/Layout/RootLayout';
import { CertificateTable } from '@/components/Certificates/CertificateTable';
import { motion } from 'framer-motion';
import { useCertificateStore } from '@/store/certificateStore';

// Mock data generator
const generateMockData = () => {
  return [
    {
      id: 'app-1',
      displayName: 'Production API',
      appId: 'prod-api-001',
      certificates: [
        {
          id: 'cert-1',
          displayName: 'Production Certificate 2024',
          thumbprint: 'A1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0',
          issuer: 'CN=DigiCert Global CA G2, O=DigiCert Inc, C=US',
          subject: 'CN=*.prod.example.com, O=Example Corp, C=US',
          notBefore: new Date(2023, 0, 15),
          notAfter: new Date(2025, 0, 15),
          keyUsage: ['digitalSignature', 'keyEncipherment'],
          subjectAlternativeNames: ['*.prod.example.com', 'prod.example.com'],
          serialNumber: '0A1B2C3D4E5F6A7B8C9D0E1F2A3B4C5D',
        },
        {
          id: 'cert-2',
          displayName: 'Backup Certificate 2024',
          thumbprint: 'B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0U1',
          issuer: 'CN=DigiCert Global CA G2, O=DigiCert Inc, C=US',
          subject: 'CN=*.prod-backup.example.com, O=Example Corp, C=US',
          notBefore: new Date(2023, 6, 1),
          notAfter: new Date(2025, 6, 1),
          keyUsage: ['digitalSignature', 'keyEncipherment'],
          subjectAlternativeNames: ['*.prod-backup.example.com'],
          serialNumber: '1F2A3B4C5D6E7F8A9B0C1D2E3F4A5B6C',
        },
      ],
    },
    {
      id: 'app-2',
      displayName: 'Staging Environment',
      appId: 'staging-env-002',
      certificates: [
        {
          id: 'cert-3',
          displayName: 'Staging Certificate 2024',
          thumbprint: 'C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0U1V2',
          issuer: 'CN=Let\'s Encrypt Authority X3, O=Let\'s Encrypt, C=US',
          subject: 'CN=staging.example.com, O=Example Corp, C=US',
          notBefore: new Date(2024, 0, 1),
          notAfter: new Date(2025, 0, 1),
          keyUsage: ['digitalSignature', 'keyEncipherment'],
          subjectAlternativeNames: ['staging.example.com', '*.staging.example.com'],
          serialNumber: '2E3F4A5B6C7D8E9F0A1B2C3D4E5F6A7B',
        },
      ],
    },
    {
      id: 'app-3',
      displayName: 'Development App',
      appId: 'dev-app-003',
      certificates: [
        {
          id: 'cert-4',
          displayName: 'Dev Self-Signed',
          thumbprint: 'D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0U1V2W3',
          issuer: 'CN=Example Corp Self-Signed CA, O=Example Corp, C=US',
          subject: 'CN=dev.example.local, O=Example Corp, C=US',
          notBefore: new Date(2024, 0, 10),
          notAfter: new Date(2026, 0, 10),
          keyUsage: ['digitalSignature', 'keyEncipherment'],
          subjectAlternativeNames: ['dev.example.local', 'localhost'],
          serialNumber: '3F4A5B6C7D8E9F0A1B2C3D4E5F6A7B8C',
        },
      ],
    },
  ];
};

export default function CertificatesPage() {
  const { applications, setApplications } = useCertificateStore();

  // Initialize with mock data on first load
  useEffect(() => {
    if (applications.length === 0) {
      setApplications(generateMockData());
    }
  }, [applications.length, setApplications]);

  return (
    <RootLayout>
      <div className="p-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-dark-50 mb-2">
            Certificates
          </h1>
          <p className="text-dark-400">
            Manage and monitor all certificates assigned to your Entra-ID
            applications
          </p>
        </motion.div>

        <CertificateTable applications={applications} />
      </div>
    </RootLayout>
  );
}
