# Hathor Dashboard - Feature Guide

## 🎯 Overview

Hathor is a modern, dark-themed certificate management dashboard purpose-built for Entra-ID certificate monitoring and control. The interface combines cybersecurity best practices with modern design patterns.

## 📱 Dashboard Components

### 1. Main Dashboard (`/`)

The landing page displays comprehensive certificate metrics and insights.

**Features:**
- **Statistics Cards**: Four key metrics displayed with animated cards
  - Total Certificates (Purple)
  - Valid Certificates (Green)
  - Expiring Soon (Yellow) - Next 30 days
  - Expired (Red)

- **Certificate Trends Chart**: 6-month historical view
  - Stacked bar chart showing status distribution
  - Color-coded bars (Green: Valid, Yellow: Expiring, Red: Expired)
  - Interactive hover states

- **Recent Activity Widget**: Timeline of recent events
  - Certificate expiry warnings
  - New certificate additions
  - Certificate removals
  - Color-coded activity types

### 2. Certificate Management (`/certificates`)

Comprehensive certificate inventory and management interface.

**Features:**

#### Certificate Listing Table
- **Columns**:
  1. Certificate Name & Subject
  2. Thumbprint with quick-copy button
  3. Issuer
  4. Valid From (Issue Date)
  5. Expires (Expiry Date)
  6. Status Badge (Expired/Expiring/Valid)
  7. Actions (Delete)

#### Filtering System
- **Search Bar**: Real-time search across:
  - Certificate display name
  - Thumbprint (partial or full)
  - Issuer name
  - Certificate subject

- **Status Filter**: Dropdown selection
  - All Status
  - Valid
  - Expiring Soon (≤30 days)
  - Expired

- **Advanced Filters**: 
  - Application selector (tab-based)
  - Multi-select issuer filter
  - Date range filter (optional)

#### Application Tabs
- Quick navigation between applications
- Shows certificate count per app
- Tab highlights current selection
- Shows all assigned applications

#### Actions
- **Add Certificate**: Modal form to add new certificates
  - Certificate name
  - Thumbprint
  - Issuer
  - Subject DN
  
- **Copy Thumbprint**: One-click copy functionality
  - Shows confirmation feedback
  - Auto-resets after 2 seconds

- **Delete Certificate**: Remove certificate from application
  - With confirmation dialog

## 🎨 UI/UX Elements

### Navigation

**Sidebar Menu**:
- Logo with gradient icon (Hathor branding)
- Main navigation items:
  - Dashboard (with icon)
  - Certificates (with "Updated" badge)
  - Reports
  - Settings
- Logout button at bottom

**Header**:
- Global search bar for quick navigation
- Notification bell with unread indicator
- Settings button
- User profile dropdown

### Visual Design

#### Color Scheme
- **Primary**: Purple (#a855f7) - Trust & Security
- **Success**: Green (#22c55e) - Healthy/Valid
- **Warning**: Amber/Yellow (#eab308) - Attention needed
- **Danger**: Red (#ef4444) - Critical/Expired
- **Dark Theme**: Gray-950 to Gray-900

#### Design Patterns
- **Card Components**: Bordered cards with hover effects
- **Hover States**: Border color transitions, shadow effects
- **Badges**: Inline status indicators with context colors
- **Smooth Animations**: Framer Motion transitions
- **Glassmorphic Overlays**: Transparent modals with backdrop blur

#### Typography
- **Display Heading**: 48px, Bold (Dashboard title)
- **Section Heading**: 32px, Bold
- **Subsection**: 20px, Semibold
- **Body Text**: 14px, Regular
- **Small Text**: 12px, Regular (labels, captions)

## 🔐 Certificate Properties (Entra-ID Extractable)

All properties displayed are extractable from Microsoft Entra-ID:

1. **Display Name**: User-friendly certificate name
2. **Thumbprint**: SHA1 thumbprint (hex format)
3. **Issuer**: Certificate authority information
4. **Subject**: Certificate subject distinguished name
5. **Not Before**: Certificate valid start date
6. **Not After**: Certificate expiry date
7. **Key Usage**: Intended purposes (digitalSignature, keyEncipherment, etc.)
8. **Subject Alternative Names**: SANs for multi-domain support
9. **Serial Number**: Unique certificate identifier
10. **Application ID**: Associated Entra-ID app ID

## 📊 Mock Data Structure

The dashboard includes three sample Entra-ID applications:

```
Production API
├── Production Certificate 2024 (Expires: Jan 15, 2025)
└── Backup Certificate 2024 (Expires: Jul 1, 2025)

Staging Environment
└── Staging Certificate 2024 (Expires: Jan 1, 2025)

Development App
└── Dev Self-Signed (Expires: Jan 10, 2026)
```

## 🚀 User Workflows

### Workflow 1: Check Certificate Status
1. Navigate to Dashboard
2. View statistics at a glance
3. Review expiring certificates in trends chart
4. Check recent activity timeline

### Workflow 2: Find Specific Certificate
1. Go to Certificates page
2. Use search bar to find by name/thumbprint/issuer
3. Select application tab if needed
4. Use status filter to narrow results
5. Click table row for details

### Workflow 3: Add New Certificate
1. Navigate to Certificates page
2. Select target application tab
3. Click "Add Certificate" button
4. Fill in certificate details
5. Click "Add Certificate" to confirm

### Workflow 4: Remove Certificate
1. Navigate to Certificates page
2. Find certificate in table
3. Click delete icon in Actions column
4. Confirm removal

### Workflow 5: Export Certificate Info
1. Copy thumbprint using quick-copy button
2. Export table data (future feature)
3. Share certificate information securely

## 🔧 Responsive Design

### Breakpoints
- **Desktop** (1024px+): Full layout with sidebar
- **Tablet** (768px-1023px): Optimized layout
- **Mobile**: Simplified view (future enhancement)

### Current Focus
Dashboard is optimized for desktop/laptop usage typical in security operations centers.

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- High contrast color scheme (WCAG AA compliant)
- Focus indicators on interactive elements

## 🔄 Real-Time Updates (Future)

- Live certificate expiry notifications
- Automatic status refresh every 5 minutes
- WebSocket support for real-time events
- Certificate change audit trail

## 📈 Analytics & Reporting (Future)

- Export certificate inventory as CSV/JSON
- Certificate lifecycle reports
- Renewal forecasting
- Compliance reports
- Audit logs

---

**Next Steps for Integration**:
1. Connect to real Entra-ID Graph API
2. Implement authentication with Azure AD
3. Add certificate request workflow
4. Integrate with certificate provider APIs
5. Add email notification system
