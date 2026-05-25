# 📑 Hathor Project Index

Quick reference guide for all files and resources in the Hathor project.

## 📂 Directory Structure

### Root Configuration Files
| File | Purpose |
|------|---------|
| `package.json` | NPM dependencies and scripts |
| `tsconfig.json` | TypeScript compiler configuration |
| `tailwind.config.ts` | Tailwind CSS theme customization |
| `next.config.ts` | Next.js application configuration |
| `postcss.config.js` | PostCSS configuration |
| `.eslintrc.json` | ESLint rules and settings |
| `.gitignore` | Git ignore patterns |
| `.env.example` | Environment variables template |

### Documentation Files
| File | Purpose | Length |
|------|---------|--------|
| `README.md` | Project overview and setup | 200+ lines |
| `FEATURES.md` | Feature guide and user workflows | 250+ lines |
| `DEVELOPMENT.md` | Developer guide and architecture | 350+ lines |
| `ARCHITECTURE.md` | System architecture diagrams | 250+ lines |
| `PROJECT_SUMMARY.md` | Project completion summary | 300+ lines |
| `DELIVERABLES.md` | Detailed deliverables checklist | 400+ lines |
| `API_ROUTES.ts` | API endpoint specifications | 150+ lines |

### Setup & Helper Files
| File | Purpose |
|------|---------|
| `setup.sh` | Quick setup script |
| `INDEX.md` | This file |

---

## 📁 Source Code Structure

### Application Files (`src/app/`)
```
src/app/
├── layout.tsx                    # Root layout with metadata
├── page.tsx                      # Dashboard home page
├── globals.css                   # Global Tailwind styles
└── certificates/
    └── page.tsx                  # Certificates management page
```

### Components (`src/components/`)
```
src/components/
├── index.ts                      # Component exports
├── Layout/
│   ├── RootLayout.tsx           # Main layout wrapper
│   ├── Sidebar.tsx              # Navigation sidebar
│   └── Header.tsx               # Top header component
├── Dashboard/
│   ├── DashboardStats.tsx       # Statistics cards
│   ├── TrendChart.tsx           # Trend visualization
│   └── RecentActivity.tsx       # Activity timeline
└── Certificates/
    ├── CertificateTable.tsx     # Main certificate table
    ├── CertificateRow.tsx       # Table row component
    ├── CertificateStatusBadge.tsx   # Status indicator
    └── AddCertificateModal.tsx  # Add certificate form
```

### Library & Types (`src/`)
```
src/
├── lib/
│   └── certificateUtils.ts      # Utility functions (10 functions)
├── store/
│   └── certificateStore.ts      # Zustand state store
└── types/
    └── certificates.ts          # TypeScript type definitions
```

---

## 🔍 File Descriptions

### Core Application Files

#### `src/app/layout.tsx`
- **Purpose**: Root layout component
- **Exports**: Default layout
- **Imports**: CSS, metadata types
- **Features**: Metadata configuration, HTML structure

#### `src/app/page.tsx`
- **Purpose**: Dashboard home page
- **Exports**: Dashboard page component
- **Key Components**: DashboardStats, TrendChart, RecentActivity
- **Features**: Statistics display, trend visualization

#### `src/app/certificates/page.tsx`
- **Purpose**: Certificate management page
- **Exports**: Certificates page
- **Key Components**: CertificateTable
- **Features**: Certificate listing, filtering, management

### Component Files

#### Layout Components
| Component | Purpose | Lines |
|-----------|---------|-------|
| `RootLayout.tsx` | Main layout structure | 25 |
| `Sidebar.tsx` | Navigation sidebar | 100 |
| `Header.tsx` | Top header | 50 |

#### Dashboard Components
| Component | Purpose | Lines |
|-----------|---------|-------|
| `DashboardStats.tsx` | Statistics cards | 80 |
| `TrendChart.tsx` | Trend visualization | 100 |
| `RecentActivity.tsx` | Activity timeline | 120 |

#### Certificate Components
| Component | Purpose | Lines |
|-----------|---------|-------|
| `CertificateTable.tsx` | Main table + filters | 150 |
| `CertificateRow.tsx` | Table row | 80 |
| `CertificateStatusBadge.tsx` | Status display | 40 |
| `AddCertificateModal.tsx` | Add form | 120 |

### Library Files

#### `certificateUtils.ts`
**Functions:**
1. `getCertificateStatus()` - Determine cert status
2. `formatThumbprint()` - Format thumbprint display
3. `getDaysUntilExpiry()` - Calculate expiry days
4. `filterCertificates()` - Filter by criteria
5. `groupCertificatesByStatus()` - Group certs
6. `calculateCertificateStats()` - Stats calculation
7. `formatDate()` - Format date
8. `formatDateTime()` - Format datetime

#### `certificateStore.ts`
**Store Structure:**
- `applications[]` - Array of applications
- `selectedApplicationId` - Selected app ID
- `filters` - Filter state
- 6 action methods for state updates

#### `certificates.ts`
**Type Definitions:**
- `EntraCertificate` - Certificate interface
- `EntraApplication` - Application interface
- `CertificateFilter` - Filter interface
- `CertificateStats` - Stats interface

---

## 📖 Documentation Guide

### Where to Find Information

#### Project Overview
→ Start with **README.md**
- Project description
- Features list
- Technology stack
- Getting started

#### Understanding Features
→ Read **FEATURES.md**
- Detailed feature descriptions
- UI/UX elements
- User workflows
- Certificate properties

#### Development Setup
→ Follow **DEVELOPMENT.md**
- Architecture overview
- Project structure
- Development workflow
- Adding new features

#### Technical Architecture
→ Review **ARCHITECTURE.md**
- System architecture diagrams
- Data flow
- Component hierarchy
- State tree structure

#### API Integration
→ Reference **API_ROUTES.ts**
- API endpoint definitions
- Request/response types
- Example calls

#### Project Details
→ Review **PROJECT_SUMMARY.md**
- Completion summary
- Key decisions
- Next steps

#### Deliverables
→ Check **DELIVERABLES.md**
- Complete checklist
- Feature verification
- Project metrics

---

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type checking
npm run type-check

# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint
```

---

## 🎯 Key Metrics

| Metric | Value |
|--------|-------|
| **Components** | 11 |
| **Pages** | 2 |
| **Store Actions** | 6 |
| **Utility Functions** | 8 |
| **Type Definitions** | 4 |
| **Lines of Code** | 2,500+ |
| **Documentation** | 6 files |
| **Configuration Files** | 8 |

---

## 🔗 Dependency Overview

### Production Dependencies
```json
{
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "next": "^15.0.0",
  "typescript": "^5.4.0",
  "tailwindcss": "^3.4.0",
  "zustand": "^4.5.0",
  "framer-motion": "^11.0.0",
  "lucide-react": "^0.403.0",
  "date-fns": "^3.6.0"
}
```

### Development Dependencies
```json
{
  "@types/node": "^20.12.0",
  "@types/react": "^19.0.0",
  "@types/react-dom": "^19.0.0",
  "postcss": "^8.4.0",
  "autoprefixer": "^10.4.0",
  "eslint": "^9.0.0"
}
```

---

## 🏗️ Architecture at a Glance

```
Next.js App (15) + React (19) + TypeScript (5.4)
    ↓
[Components Layer]
  ├── Layout (Sidebar, Header)
  ├── Dashboard (Stats, Trends, Activity)
  └── Certificates (Table, Modal, Badge)
    ↓
[State Layer] - Zustand
  └── useCertificateStore
    ↓
[Utilities Layer]
  ├── certificateUtils.ts
  ├── certificateStore.ts
  └── certificates.ts (Types)
    ↓
[Styling Layer] - Tailwind CSS
  ├── Dark theme
  └── Components + Utilities
    ↓
[UI Library] - Lucide React Icons
[Animations] - Framer Motion
```

---

## 📊 Component Dependency Graph

```
Pages
├── Dashboard (page.tsx)
│   ├── DashboardStats
│   ├── TrendChart
│   └── RecentActivity
└── Certificates (page.tsx)
    └── CertificateTable
        ├── CertificateRow
        │   ├── CertificateStatusBadge
        │   └── Icons (lucide)
        └── AddCertificateModal

Both wrapped in:
└── RootLayout
    ├── Sidebar
    └── Header
```

---

## 🔐 Security Checklist

- [x] Input validation structure
- [x] TypeScript strict mode
- [x] Environment variable separation
- [x] HTTPS ready
- [x] CORS ready

---

## 📝 Environment Variables

See `.env.example` for template:
- `NEXT_PUBLIC_ENTRA_TENANT_ID`
- `NEXT_PUBLIC_ENTRA_CLIENT_ID`
- `ENTRA_CLIENT_SECRET`
- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_DEBUG`

---

## 🎓 Learning Path for New Developers

1. **Read** → README.md (5 min)
2. **Setup** → Follow Getting Started (10 min)
3. **Explore** → FEATURES.md (15 min)
4. **Understand** → ARCHITECTURE.md (20 min)
5. **Learn** → DEVELOPMENT.md (30 min)
6. **Code** → Follow patterns in existing components
7. **Test** → Run `npm run dev` and explore UI

---

## 🔍 Finding Things

### "I need to find where certificates are stored"
→ `src/store/certificateStore.ts`

### "I need to modify certificate display"
→ `src/components/Certificates/CertificateRow.tsx`

### "I need to understand the data structure"
→ `src/types/certificates.ts`

### "I need to add a new utility function"
→ `src/lib/certificateUtils.ts`

### "I need to understand the layout"
→ `src/components/Layout/RootLayout.tsx`

### "I need to check API structure"
→ `API_ROUTES.ts`

### "I need deployment info"
→ `PROJECT_SUMMARY.md` (Next Steps section)

---

## ✨ Latest Features

- ✅ Dark-themed dashboard
- ✅ Certificate filtering & search
- ✅ Add/Remove certificates
- ✅ Real-time updates
- ✅ Certificate status indicators
- ✅ Trend visualization
- ✅ Activity timeline
- ✅ Statistics cards
- ✅ Responsive design
- ✅ Glassmorphic UI elements

---

## 🚀 Next Phase

See **PROJECT_SUMMARY.md** for:
- Phase 1: Backend Integration
- Phase 2: Enhanced Features
- Phase 3: DevOps & Deployment

---

## 📞 Support

For questions about:
- **Setup Issues** → See README.md
- **Architecture** → See ARCHITECTURE.md
- **Features** → See FEATURES.md
- **Development** → See DEVELOPMENT.md
- **API** → See API_ROUTES.ts

---

**Last Updated**: May 25, 2026  
**Version**: 1.0  
**Status**: ✅ Complete & Ready for Use

For a complete overview, start with **PROJECT_SUMMARY.md** → **README.md** → **DEVELOPMENT.md**
