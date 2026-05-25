import { differenceInDays, isPast } from 'date-fns';
import type { EntraCertificate, CertificateFilter } from '@/types/certificates';

export const getCertificateStatus = (
  notAfter: Date
): 'expired' | 'expiring-soon' | 'valid' => {
  if (isPast(notAfter)) {
    return 'expired';
  }

  const daysUntilExpiry = differenceInDays(notAfter, new Date());
  if (daysUntilExpiry <= 30) {
    return 'expiring-soon';
  }

  return 'valid';
};

export const formatThumbprint = (thumbprint: string): string => {
  // Format thumbprint as XX:XX:XX:XX:...
  return thumbprint
    .toUpperCase()
    .match(/.{1,2}/g)
    ?.join(':')
    .slice(0, -3) || thumbprint;
};

export const getDaysUntilExpiry = (notAfter: Date): number => {
  return differenceInDays(notAfter, new Date());
};

export const filterCertificates = (
  certificates: EntraCertificate[],
  filters: CertificateFilter
): EntraCertificate[] => {
  return certificates.filter((cert) => {
    // Search term filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      const matches =
        cert.displayName.toLowerCase().includes(searchLower) ||
        cert.thumbprint.toLowerCase().includes(searchLower) ||
        cert.issuer.toLowerCase().includes(searchLower) ||
        cert.subject.toLowerCase().includes(searchLower);

      if (!matches) return false;
    }

    // Expiry status filter
    if (filters.expiryStatus !== 'all') {
      const status = getCertificateStatus(cert.notAfter);
      if (status !== filters.expiryStatus) return false;
    }

    // Issuer filter
    if (filters.issuer) {
      if (!cert.issuer.includes(filters.issuer)) return false;
    }

    return true;
  });
};

export const groupCertificatesByStatus = (
  certificates: EntraCertificate[]
): { expired: EntraCertificate[]; expiringSoon: EntraCertificate[]; valid: EntraCertificate[] } => {
  const expired: EntraCertificate[] = [];
  const expiringSoon: EntraCertificate[] = [];
  const valid: EntraCertificate[] = [];

  certificates.forEach((cert) => {
    const status = getCertificateStatus(cert.notAfter);
    if (status === 'expired') {
      expired.push(cert);
    } else if (status === 'expiring-soon') {
      expiringSoon.push(cert);
    } else {
      valid.push(cert);
    }
  });

  return { expired, expiringSoon, valid };
};

export const calculateCertificateStats = (certificates: EntraCertificate[]) => {
  const grouped = groupCertificatesByStatus(certificates);
  return {
    total: certificates.length,
    expired: grouped.expired.length,
    expiringSoon: grouped.expiringSoon.length,
    valid: grouped.valid.length,
  };
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

export const formatDateTime = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};
