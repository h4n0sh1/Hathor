# Hathor Architecture Diagram

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Browser / Client                      │
│                    (Chrome, Edge, Firefox)                    │
└────────────────────────────┬────────────────────────────────┘
                              │
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                   Next.js Frontend App                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │         React Components (TSX)                       │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │                                                      │   │
│  │  ┌──────────────┐    ┌──────────────┐              │   │
│  │  │   Layout     │    │  Dashboard   │              │   │
│  │  │  Components  │    │  Components  │              │   │
│  │  ├──────────────┤    ├──────────────┤              │   │
│  │  │ - Sidebar    │    │ - Stats      │              │   │
│  │  │ - Header     │    │ - Trends     │              │   │
│  │  └──────────────┘    │ - Activity   │              │   │
│  │                      └──────────────┘              │   │
│  │                                                      │   │
│  │  ┌──────────────────────────────────┐              │   │
│  │  │   Certificate Components         │              │   │
│  │  ├──────────────────────────────────┤              │   │
│  │  │ - CertificateTable              │              │   │
│  │  │ - CertificateRow                │              │   │
│  │  │ - CertificateStatusBadge        │              │   │
│  │  │ - AddCertificateModal           │              │   │
│  │  └──────────────────────────────────┘              │   │
│  │                                                      │   │
│  └──────────────────────────────────────────────────────┘   │
│                          ↓                                    │
│  ┌──────────────────────────────────────────────────────┐   │
│  │        Zustand State Management                      │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │                                                      │   │
│  │  useCertificateStore()                             │   │
│  │  ├── applications[]                                │   │
│  │  ├── selectedApplicationId                         │   │
│  │  ├── filters                                       │   │
│  │  └── actions (set, add, remove, reset)            │   │
│  │                                                      │   │
│  └──────────────────────────────────────────────────────┘   │
│                          ↓                                    │
│  ┌──────────────────────────────────────────────────────┐   │
│  │         Styling & UI Framework                       │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │                                                      │   │
│  │  ┌────────────────┐    ┌──────────────┐            │   │
│  │  │ Tailwind CSS   │    │ Framer       │            │   │
│  │  │ - Dark Theme   │    │ Motion       │            │   │
│  │  │ - Components   │    │ - Animations │            │   │
│  │  │ - Utilities    │    │ - Transitions│            │   │
│  │  └────────────────┘    └──────────────┘            │   │
│  │                                                      │   │
│  └──────────────────────────────────────────────────────┘   │
│                          ↓                                    │
│  ┌──────────────────────────────────────────────────────┐   │
│  │    Utility Functions & Type System                   │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │                                                      │   │
│  │  certificateUtils.ts                               │   │
│  │  ├── getCertificateStatus()                        │   │
│  │  ├── filterCertificates()                          │   │
│  │  ├── calculateStats()                              │   │
│  │  └── formatDate()                                  │   │
│  │                                                      │   │
│  │  types/certificates.ts                             │   │
│  │  ├── EntraCertificate                              │   │
│  │  ├── EntraApplication                              │   │
│  │  ├── CertificateFilter                             │   │
│  │  └── CertificateStats                              │   │
│  │                                                      │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│              Backend API (To Be Implemented)                 │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │         API Endpoints                               │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │  /api/certificates                                  │   │
│  │  /api/applications                                  │   │
│  │  /api/analytics/*                                   │   │
│  │  /api/entra/*                                       │   │
│  │                                                      │   │
│  └──────────────────────────────────────────────────────┘   │
│                          ↓                                    │
│  ┌──────────────────────────────────────────────────────┐   │
│  │    Microsoft Entra-ID (Azure AD)                    │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │  Graph API                                          │   │
│  │  - Application Certificates                        │   │
│  │  - Certificate Properties                          │   │
│  │  - Application Data                                │   │
│  │                                                      │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## 📊 Data Flow Architecture

```
┌─────────────────────────────────────────────────────┐
│              User Interaction                        │
│  (Click, Type, Select, Scroll)                     │
└──────────────────┬──────────────────────────────────┘
                   ↓
┌─────────────────────────────────────────────────────┐
│         React Component Event Handler               │
│  (onClick, onChange, onSubmit)                     │
└──────────────────┬──────────────────────────────────┘
                   ↓
┌─────────────────────────────────────────────────────┐
│     Update Zustand Store State                      │
│  (setFilters, addCertificate, etc.)                │
└──────────────────┬──────────────────────────────────┘
                   ↓
┌─────────────────────────────────────────────────────┐
│    Store Notifies Subscribed Components             │
│  (useCertificateStore hook)                        │
└──────────────────┬──────────────────────────────────┘
                   ↓
┌─────────────────────────────────────────────────────┐
│   Components Re-render with New State               │
└──────────────────┬──────────────────────────────────┘
                   ↓
┌─────────────────────────────────────────────────────┐
│    Tailwind + Framer Motion Update UI               │
└──────────────────┬──────────────────────────────────┘
                   ↓
┌─────────────────────────────────────────────────────┐
│         User Sees Updated View                      │
└─────────────────────────────────────────────────────┘
```

## 🗂️ File Structure & Dependencies

```
src/
│
├── app/
│   ├── layout.tsx              (imports: types, globals.css)
│   ├── page.tsx                (imports: components, store, utils)
│   ├── globals.css             (Tailwind directives)
│   └── certificates/
│       └── page.tsx            (imports: components, store)
│
├── components/
│   ├── index.ts                (exports all components)
│   ├── Layout/
│   │   ├── RootLayout.tsx      (imports: Sidebar, Header)
│   │   ├── Sidebar.tsx         (imports: lucide-react, framer-motion)
│   │   └── Header.tsx          (imports: lucide-react)
│   ├── Dashboard/
│   │   ├── DashboardStats.tsx  (imports: types, lucide-react, framer-motion)
│   │   ├── TrendChart.tsx      (imports: types, framer-motion)
│   │   └── RecentActivity.tsx  (imports: types, lucide-react, framer-motion)
│   └── Certificates/
│       ├── CertificateTable.tsx (imports: components, store, utils)
│       ├── CertificateRow.tsx  (imports: types, lucide-react)
│       ├── CertificateStatusBadge.tsx (imports: types, lucide-react)
│       └── AddCertificateModal.tsx (imports: types, store, lucide-react)
│
├── lib/
│   └── certificateUtils.ts     (imports: date-fns, types)
│
├── store/
│   └── certificateStore.ts     (imports: zustand, types)
│
└── types/
    └── certificates.ts         (pure TypeScript interfaces)
```

## 🔄 Component Hierarchy

```
App
└── RootLayout
    ├── Sidebar
    │   └── Navigation Items
    └── Header
        ├── Search Bar
        ├── Notifications
        └── User Profile
    
    Dashboard Page (/)
    └── DashboardStats
        ├── StatsCard (4x)
        ├── TrendChart
        └── RecentActivity
    
    Certificates Page (/certificates)
    └── CertificateTable
        ├── Search & Filter Controls
        ├── Application Tabs
        ├── Table
        │   ├── TableHeader
        │   └── CertificateRow (x N)
        │       ├── CertificateStatusBadge
        │       └── Action Buttons
        └── AddCertificateModal
            └── Form Fields
```

## 🔐 State Tree

```
useCertificateStore
├── applications
│   └── Array of EntraApplication
│       ├── id
│       ├── displayName
│       ├── appId
│       └── certificates
│           └── Array of EntraCertificate
│               ├── id
│               ├── displayName
│               ├── thumbprint
│               ├── issuer
│               ├── subject
│               ├── notBefore
│               ├── notAfter
│               ├── keyUsage
│               ├── subjectAlternativeNames
│               └── serialNumber
├── selectedApplicationId
│   └── string | null
├── filters
│   ├── searchTerm
│   ├── expiryStatus ('all' | 'expired' | 'expiring-soon' | 'valid')
│   ├── applicationId
│   └── issuer
└── actions
    ├── setApplications
    ├── setSelectedApplication
    ├── setFilters
    ├── addCertificateToApp
    ├── removeCertificateFromApp
    └── resetFilters
```

## 🎨 Styling Layer Architecture

```
globals.css (Global Styles)
├── @tailwind base              (Reset & typography)
├── @tailwind components        (Custom component classes)
│   ├── .card
│   ├── .btn-*
│   ├── .input
│   ├── .badge-*
│   └── .glass-effect
└── @tailwind utilities         (Custom utilities)
    ├── .text-glow
    ├── .truncate-middle
    └── .scrollbar-hide

Tailwind Configuration (tailwind.config.ts)
├── Extended Colors             (dark-*, cyber-*)
├── Custom Animations           (pulse-subtle, glow)
├── Backdrop Effects            (blur-xs)
└── Gradient Definitions
```

## 🔌 Integration Points (Future Backend)

```
Frontend (Hathor)
        ↓
    Fetch API / Axios
        ↓
   API Endpoints
   (/api/certificates, etc.)
        ↓
   Backend Services
   (Node.js/Python/C#)
        ↓
Microsoft Graph API
   (Entra-ID Data)
        ↓
Azure AD / Entra-ID
   (Certificate Authority)
```

## 📱 Responsive Design Layers

```
Desktop (1024px+)
├── Full Sidebar (64px width)
├── Main Content Area
│   ├── Header (sticky)
│   └── Content (p-8)
├── Full Table Display
└── All Features Visible

Tablet (768px - 1024px)
├── Collapsible Sidebar
├── Main Content Area
├── Table Horizontal Scroll
└── Optimized Spacing

Mobile (< 768px) - Future Enhancement
├── Bottom Navigation
├── Full-width Content
├── Stacked Components
└── Touch-optimized Interactions
```

---

**Legend:**
- `→` = Data Flow
- `↓` = Hierarchy
- `├─` = Child Element
- `└─` = Last Child Element
- `│` = Continuation Line

This architecture supports scalability, maintainability, and clean separation of concerns.
