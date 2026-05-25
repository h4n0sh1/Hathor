import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { EntraApplication, CertificateFilter, EntraCertificate } from '@/types/certificates';

interface CertificateStore {
  applications: EntraApplication[];
  selectedApplicationId: string | null;
  filters: CertificateFilter;
  
  // Actions
  setApplications: (applications: EntraApplication[]) => void;
  setSelectedApplication: (id: string | null) => void;
  setFilters: (filters: Partial<CertificateFilter>) => void;
  addCertificateToApp: (appId: string, certificate: EntraCertificate) => void;
  removeCertificateFromApp: (appId: string, certificateId: string) => void;
  resetFilters: () => void;
}

const defaultFilters: CertificateFilter = {
  searchTerm: '',
  expiryStatus: 'all',
};

export const useCertificateStore = create<CertificateStore>()(
  devtools((set) => ({
    applications: [],
    selectedApplicationId: null,
    filters: defaultFilters,

    setApplications: (applications) =>
      set({ applications }),

    setSelectedApplication: (id) =>
      set({ selectedApplicationId: id }),

    setFilters: (filters) =>
      set((state) => ({
        filters: { ...state.filters, ...filters },
      })),

    addCertificateToApp: (appId, certificate) =>
      set((state) => ({
        applications: state.applications.map((app) =>
          app.id === appId
            ? { ...app, certificates: [...app.certificates, certificate] }
            : app
        ),
      })),

    removeCertificateFromApp: (appId, certificateId) =>
      set((state) => ({
        applications: state.applications.map((app) =>
          app.id === appId
            ? {
                ...app,
                certificates: app.certificates.filter(
                  (cert) => cert.id !== certificateId
                ),
              }
            : app
        ),
      })),

    resetFilters: () =>
      set({ filters: defaultFilters }),
  }))
);
