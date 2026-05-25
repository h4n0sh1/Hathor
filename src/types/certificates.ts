/**
 * Certificate types extracted from Entra-ID
 * Only includes properties that can be extracted from Microsoft Entra-ID
 */

export interface EntraCertificate {
  id: string;
  displayName: string;
  thumbprint: string;
  issuer: string;
  subject: string;
  notBefore: Date;
  notAfter: Date;
  keyUsage: string[];
  subjectAlternativeNames: string[];
  serialNumber: string;
}

export interface EntraApplication {
  id: string;
  displayName: string;
  appId: string;
  certificates: EntraCertificate[];
}

export interface CertificateFilter {
  searchTerm: string;
  expiryStatus: 'all' | 'expired' | 'expiring-soon' | 'valid';
  applicationId?: string;
  issuer?: string;
}

export interface CertificateStats {
  total: number;
  expired: number;
  expiringSoon: number; // Next 30 days
  valid: number;
}
