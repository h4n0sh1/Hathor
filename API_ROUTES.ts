/**
 * API Routes Structure for Backend Integration
 * This file documents the expected API endpoints for future backend development
 * 
 * All endpoints should be implemented in /src/app/api/ directory
 */

export const API_ROUTES = {
  // Certificate Management
  certificates: {
    // Get all certificates for an application
    list: (appId: string) => `/api/certificates?appId=${appId}`,
    
    // Get specific certificate details
    get: (certId: string) => `/api/certificates/${certId}`,
    
    // Add new certificate to application
    create: '/api/certificates',
    
    // Update certificate details
    update: (certId: string) => `/api/certificates/${certId}`,
    
    // Remove certificate
    delete: (certId: string) => `/api/certificates/${certId}`,
    
    // Get certificate stats
    stats: (appId?: string) => `/api/certificates/stats${appId ? `?appId=${appId}` : ''}`,
  },

  // Application Management
  applications: {
    // Get all applications
    list: '/api/applications',
    
    // Get application details
    get: (appId: string) => `/api/applications/${appId}`,
    
    // Get applications with certificate count
    withStats: '/api/applications/stats',
  },

  // Certificate Analytics
  analytics: {
    // Get certificate trends for dashboard
    trends: (days?: number) => `/api/analytics/trends${days ? `?days=${days}` : ''}`,
    
    // Get expiry forecast
    expiryForecast: (days?: number) => `/api/analytics/expiry-forecast${days ? `?days=${days}` : ''}`,
    
    // Get certificate statistics
    statistics: '/api/analytics/statistics',
  },

  // Audit & Activity
  activity: {
    // Get recent activity
    recent: (limit?: number) => `/api/activity/recent${limit ? `?limit=${limit}` : ''}`,
    
    // Get activity log
    logs: '/api/activity/logs',
  },

  // Entra-ID Integration
  entra: {
    // Sync certificates from Entra-ID
    sync: '/api/entra/sync',
    
    // Get certificate from Entra-ID
    getCertificate: (appId: string, keyId: string) =>
      `/api/entra/applications/${appId}/certificates/${keyId}`,
    
    // List all applications from Entra-ID
    listApplications: '/api/entra/applications',
  },

  // Export & Reports
  reports: {
    // Export certificates as CSV
    exportCsv: (appId?: string) =>
      `/api/reports/export/csv${appId ? `?appId=${appId}` : ''}`,
    
    // Export certificates as JSON
    exportJson: (appId?: string) =>
      `/api/reports/export/json${appId ? `?appId=${appId}` : ''}`,
    
    // Generate expiry report
    expiryReport: (days?: number) =>
      `/api/reports/expiry${days ? `?days=${days}` : ''}`,
  },
};

/**
 * Request/Response Types for Backend Integration
 */

export interface CertificateListResponse {
  data: Array<{
    id: string;
    displayName: string;
    thumbprint: string;
    issuer: string;
    subject: string;
    notBefore: string;
    notAfter: string;
    keyUsage: string[];
    subjectAlternativeNames: string[];
    serialNumber: string;
  }>;
  total: number;
}

export interface CertificateStatsResponse {
  total: number;
  expired: number;
  expiringSoon: number;
  valid: number;
  byApplication: Record<string, number>;
}

export interface TrendDataPoint {
  date: string;
  valid: number;
  expiringSoon: number;
  expired: number;
}

export interface TrendResponse {
  data: TrendDataPoint[];
  period: 'week' | 'month' | 'quarter' | 'year';
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  type: 'create' | 'update' | 'delete' | 'view';
  resource: 'certificate' | 'application';
  resourceId: string;
  userId: string;
  description: string;
  changes?: Record<string, { old: unknown; new: unknown }>;
}

export interface EntraApplicationResponse {
  id: string;
  displayName: string;
  appId: string;
  certificateCount: number;
  lastSynced: string;
}

/**
 * Error Response Format
 */
export interface ErrorResponse {
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
}

/**
 * Pagination Query Parameters
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Filter Query Parameters
 */
export interface CertificateFilterParams {
  appId?: string;
  issuer?: string;
  status?: 'valid' | 'expiring' | 'expired';
  search?: string;
  expiresAfter?: string;
  expiresBefore?: string;
}

/**
 * Example API Call Implementation
 * 
 * // Fetch certificates for an application
 * const response = await fetch(API_ROUTES.certificates.list('app-123'));
 * const data: CertificateListResponse = await response.json();
 * 
 * // Create new certificate
 * const response = await fetch(API_ROUTES.certificates.create, {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({
 *     displayName: 'New Certificate',
 *     thumbprint: '...',
 *     issuer: '...',
 *     // ... other fields
 *   }),
 * });
 * 
 * // Delete certificate
 * const response = await fetch(API_ROUTES.certificates.delete('cert-123'), {
 *   method: 'DELETE',
 * });
 */
