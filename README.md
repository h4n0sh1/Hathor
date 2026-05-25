# Entra-ID Certificate Management Dashboard

A modern, dark-themed certificate management dashboard for monitoring and controlling certificates issued to Entra-ID applications. Built with cutting-edge frontend technologies for a seamless, cybersecurity-focused experience.

## 🎯 Features

- **Certificate Inventory**: View all certificates assigned to Entra-ID applications with detailed properties
- **Extractable Properties**:
  - Display Name
  - Thumbprint (SHA1)
  - Issuer
  - Subject
  - Validity Period (Not Before / Not After)
  - Key Usage
  - Subject Alternative Names
  - Serial Number

- **Advanced Filtering**:
  - Search by certificate name, thumbprint, or issuer
  - Filter by expiry status (Valid, Expiring Soon, Expired)
  - Filter by application
  - Filter by issuer

- **Certificate Management**:
  - Add new certificates to applications
  - Remove certificates from applications
  - Quick copy thumbprint functionality
  - Visual expiry status indicators

- **Dashboard Analytics**:
  - Certificate statistics (total, valid, expiring, expired)
  - 6-month trend visualization
  - Recent activity timeline
  - Real-time status updates

- **Modern UI/UX**:
  - Dark theme optimized for cybersecurity workflows
  - Smooth animations and transitions
  - Responsive design (desktop-first)
  - Glassmorphic design elements
  - Cybersecurity-oriented color scheme

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4
- **State Management**: Zustand
- **Animations**: Framer Motion
- **UI Components**: Lucide React Icons
- **Data Processing**: date-fns
- **React Version**: 19.0

## 📋 Prerequisites

- Node.js 18+
- npm or yarn

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
src/
├── app/                           # Next.js app directory
│   ├── layout.tsx                 # Root layout with metadata
│   ├── page.tsx                   # Dashboard home page
│   ├── certificates/
│   │   └── page.tsx               # Certificates management page
│   └── globals.css                # Global styles with Tailwind
├── components/
│   ├── Layout/
│   │   ├── RootLayout.tsx         # Main layout wrapper
│   │   ├── Sidebar.tsx            # Navigation sidebar
│   │   └── Header.tsx             # Top header with search
│   ├── Dashboard/
│   │   ├── DashboardStats.tsx     # Statistics cards
│   │   ├── TrendChart.tsx         # Certificate trends chart
│   │   └── RecentActivity.tsx     # Activity timeline
│   └── Certificates/
│       ├── CertificateTable.tsx   # Main certificate table
│       ├── CertificateRow.tsx     # Table row component
│       ├── CertificateStatusBadge.tsx  # Status indicator
│       └── AddCertificateModal.tsx     # Add certificate form
├── lib/
│   └── certificateUtils.ts        # Utility functions
├── store/
│   └── certificateStore.ts        # Zustand store for state
├── types/
│   └── certificates.ts            # TypeScript type definitions
├── next.config.ts                 # Next.js configuration
├── tailwind.config.ts             # Tailwind configuration
├── tsconfig.json                  # TypeScript configuration
└── postcss.config.js              # PostCSS configuration
```

## 🎨 Design Features

### Color Scheme
- **Primary**: Purple (#a855f7)
- **Dark Theme**: Gray-950 to Gray-900 palette
- **Accent Colors**: Green (Valid), Yellow (Warning), Red (Danger)

### Components
- **Card Components**: With hover effects and border transitions
- **Status Badges**: Color-coded for quick identification
- **Smooth Animations**: Using Framer Motion for visual feedback
- **Glassmorphic Effects**: For modern overlay components

## 📊 Mock Data

The application comes pre-populated with mock certificate data for three Entra-ID applications:
- **Production API**: Multiple certificates with different expiry dates
- **Staging Environment**: Staging certificates
- **Development App**: Development certificates

You can modify the mock data in `/src/app/certificates/page.tsx` or connect to a real Entra-ID API.

## 🔧 Configuration

### Tailwind Theme
Customize the dark theme in `tailwind.config.ts`:
- Extended color palette for dark theme
- Custom animations (pulse-subtle, glow)
- Backdrop blur effects
- Gradient utilities

### Type Definitions
Certificate types are defined in `src/types/certificates.ts`:
- `EntraCertificate`: Single certificate properties
- `EntraApplication`: Application with certificates
- `CertificateFilter`: Filter options
- `CertificateStats`: Statistics model

### State Management
Use Zustand store from `src/store/certificateStore.ts`:
```typescript
const { applications, filters, setFilters } = useCertificateStore();
```

## 📝 License

MIT

## 🚧 Future Enhancements

- [ ] Real Entra-ID API integration
- [ ] Export certificate data (CSV/JSON)
- [ ] Certificate renewal workflows
- [ ] Advanced audit logging
- [ ] Dark mode toggle
- [ ] Multi-tenant support
- [ ] Email notifications
- [ ] Automated renewal reminders
- [ ] Certificate request form
- [ ] Integration with certificate management services
