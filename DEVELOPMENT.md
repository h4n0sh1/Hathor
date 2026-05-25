# Development Guide

## 🏗️ Architecture Overview

### Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Runtime** | Node.js | 18+ |
| **Framework** | Next.js | 15.0 |
| **UI Library** | React | 19.0 |
| **Language** | TypeScript | 5.4 |
| **Styling** | Tailwind CSS | 3.4 |
| **State** | Zustand | 4.5 |
| **Animation** | Framer Motion | 11.0 |
| **Icons** | Lucide React | 0.403 |
| **Date Utils** | date-fns | 3.6 |

### Modern Programming Paradigms Used

1. **Functional Components**: React 19 functional components with hooks
2. **Server/Client Components**: Next.js 15 App Router with 'use client' directives
3. **Type Safety**: Full TypeScript implementation with strict mode
4. **Reactive State**: Zustand for lightweight, reactive state management
5. **Immutability**: Zustand middleware ensures immutable state updates
6. **Composition**: Component-based architecture with clear separation of concerns
7. **Custom Hooks**: Leverages React hooks for logic reusability
8. **Declarative UI**: Tailwind CSS for declarative styling
9. **Unidirectional Data Flow**: Clear data flow from state → components → UI

## 📁 Project Structure

```
project-root/
├── src/
│   ├── app/                           # Next.js App Router
│   │   ├── layout.tsx                 # Root layout
│   │   ├── page.tsx                   # Dashboard page
│   │   ├── globals.css                # Global Tailwind styles
│   │   ├── certificates/
│   │   │   └── page.tsx               # Certificates page
│   │   └── api/                       # (Future) API routes
│   │
│   ├── components/                    # React components
│   │   ├── Layout/
│   │   │   ├── RootLayout.tsx         # Main layout wrapper
│   │   │   ├── Sidebar.tsx            # Navigation sidebar
│   │   │   └── Header.tsx             # Top header
│   │   ├── Dashboard/
│   │   │   ├── DashboardStats.tsx     # Stats cards
│   │   │   ├── TrendChart.tsx         # Trend visualization
│   │   │   └── RecentActivity.tsx     # Activity timeline
│   │   ├── Certificates/
│   │   │   ├── CertificateTable.tsx   # Main table component
│   │   │   ├── CertificateRow.tsx     # Table row
│   │   │   ├── CertificateStatusBadge.tsx  # Status indicator
│   │   │   └── AddCertificateModal.tsx     # Add form
│   │   └── index.ts                   # Component exports
│   │
│   ├── lib/
│   │   └── certificateUtils.ts        # Utility functions
│   │
│   ├── store/
│   │   └── certificateStore.ts        # Zustand store
│   │
│   ├── types/
│   │   └── certificates.ts            # TypeScript types
│   │
│   └── hooks/                         # (Future) Custom hooks
│
├── public/                            # Static assets
├── .eslintrc.json                     # ESLint config
├── next.config.ts                     # Next.js config
├── tailwind.config.ts                 # Tailwind config
├── tsconfig.json                      # TypeScript config
├── package.json                       # Dependencies
├── postcss.config.js                  # PostCSS config
├── API_ROUTES.ts                      # API route definitions
├── FEATURES.md                        # Feature documentation
├── README.md                          # Project README
└── .gitignore                         # Git ignore rules
```

## 🚀 Development Workflow

### 1. Setup Development Environment

```bash
# Clone repository
git clone <repo-url>
cd Hathor

# Install dependencies
npm install

# Create .env.local from .env.example
cp .env.example .env.local
```

### 2. Start Development Server

```bash
npm run dev
```

Access the application at `http://localhost:3000`

### 3. Development Commands

```bash
# Run development server
npm run dev

# Type checking
npm run type-check

# Build for production
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

## 🏛️ State Management (Zustand)

### Store Structure

```typescript
// src/store/certificateStore.ts
interface CertificateStore {
  // State
  applications: EntraApplication[];
  selectedApplicationId: string | null;
  filters: CertificateFilter;

  // Actions
  setApplications: (apps: EntraApplication[]) => void;
  setSelectedApplication: (id: string | null) => void;
  setFilters: (filters: Partial<CertificateFilter>) => void;
  addCertificateToApp: (appId: string, cert: EntraCertificate) => void;
  removeCertificateFromApp: (appId: string, certId: string) => void;
  resetFilters: () => void;
}
```

### Using the Store

```typescript
// In components
const { applications, filters, setFilters } = useCertificateStore();

// Access state
console.log(applications); // Array of EntraApplication

// Update state
setFilters({ searchTerm: 'prod' });

// The store automatically handles immutability
```

### Store Middleware

- **devtools**: Enable Redux DevTools for debugging
- Future: Add persist middleware for localStorage

## 🎨 Styling Approach

### Tailwind CSS Strategy

1. **Component Classes**: Use `@layer components` for reusable classes
2. **Utility First**: Compose styles from Tailwind utilities
3. **CSS Variables**: Limited use of custom CSS in `globals.css`
4. **Dark Theme**: Pre-configured color palette for dark mode

### Custom Components in Tailwind

```css
/* src/globals.css */
@layer components {
  .card {
    @apply bg-dark-900 border border-dark-700 rounded-lg p-6 transition-all;
  }
  
  .btn-primary {
    @apply px-4 py-2 bg-cyber-600 text-white rounded-lg hover:bg-cyber-700;
  }
}
```

## 🔄 Component Patterns

### Functional Component Pattern

```typescript
'use client'; // Mark client components

import React from 'react';
import type { ComponentProps } from '@/types/certificates';

export const MyComponent: React.FC<ComponentProps> = ({
  prop1,
  prop2,
}) => {
  const [state, setState] = React.useState(false);
  
  return (
    <div className="flex gap-4">
      {/* Component JSX */}
    </div>
  );
};
```

### Client vs Server Components

- **Client Components** (`'use client'`): Interactive, state, hooks, browser APIs
- **Server Components**: Data fetching, direct database access, secrets

Current implementation: **Client-first** (all interactive components marked with `'use client'`)

## 📝 Type Safety

### Type Definitions

All types defined in `src/types/certificates.ts`:

```typescript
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
```

### Type Checking

```bash
# Run TypeScript compiler
npm run type-check

# Check specific file
tsc --noEmit src/app/page.tsx
```

## 🐛 Debugging

### Development Tools

1. **React DevTools Browser Extension**: Inspect component tree
2. **Redux DevTools**: Monitor Zustand store state
3. **VS Code Debugger**: Set breakpoints and debug

### Common Issues

#### Module Not Found
- Ensure file path is correct
- Check `tsconfig.json` path aliases
- Verify `@/` alias points to `./src/`

#### Component Not Rendering
- Check `'use client'` directive if using hooks
- Verify component is imported correctly
- Check console for error messages

#### Styling Issues
- Clear `.next` build cache
- Restart dev server
- Check Tailwind purge configuration

## 🧪 Testing (Future)

Recommended test setup:
- **Jest**: Unit testing
- **React Testing Library**: Component testing
- **Cypress/Playwright**: E2E testing

```bash
# Example test structure (future)
src/
├── components/
│   └── Certificates/
│       ├── CertificateTable.tsx
│       └── CertificateTable.test.tsx
└── lib/
    ├── certificateUtils.ts
    └── certificateUtils.test.ts
```

## 📚 Adding New Features

### 1. Create Type Definition
```typescript
// src/types/certificates.ts
export interface NewFeature {
  id: string;
  // ...
}
```

### 2. Create Component
```typescript
// src/components/Features/NewComponent.tsx
'use client';

export const NewComponent: React.FC<Props> = (props) => {
  // Implementation
};
```

### 3. Update Store (if needed)
```typescript
// src/store/certificateStore.ts
export const useCertificateStore = create<Store>((set) => ({
  // Add new state and actions
}));
```

### 4. Integrate in Page
```typescript
// src/app/page.tsx
import { NewComponent } from '@/components/Features/NewComponent';

export default function Page() {
  return <NewComponent />;
}
```

## 🔐 Environment Variables

Create `.env.local`:
```bash
# Entra-ID Configuration
NEXT_PUBLIC_ENTRA_TENANT_ID=your-tenant-id
NEXT_PUBLIC_ENTRA_CLIENT_ID=your-client-id
ENTRA_CLIENT_SECRET=your-secret

# API
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api

# Debug
NEXT_PUBLIC_DEBUG=false
```

## 📦 Dependencies

### Core
- `react`: UI library
- `next`: React framework
- `typescript`: Type safety

### UI/UX
- `tailwindcss`: Styling
- `framer-motion`: Animations
- `lucide-react`: Icons

### State
- `zustand`: State management

### Utils
- `date-fns`: Date manipulation
- `clsx`: Class name utilities

## 🚀 Performance Optimization

### Current Best Practices
1. **Code Splitting**: Next.js automatic
2. **Image Optimization**: Use Next.js Image component (future)
3. **Component Memoization**: Use React.memo for expensive components
4. **Lazy Loading**: Use React.lazy for routes (future)

### Future Optimization
```typescript
const CertificateTable = lazy(() => import('@/components/CertificateTable'));
```

## 📖 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://github.com/pmndrs/zustand)
- [Framer Motion](https://www.framer.com/motion/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/name`
2. Make changes and test locally
3. Commit with clear messages
4. Push and create Pull Request
5. Request review from team members

### Code Style

- Use `const` for variables
- Use arrow functions
- Keep components under 500 lines
- Add JSDoc comments for public functions
- Use TypeScript strict mode

## 📋 Checklist for New Components

- [ ] Component created in appropriate directory
- [ ] Type definitions added
- [ ] Props interface defined
- [ ] Component marked with `'use client'` if using hooks/state
- [ ] Exported from `components/index.ts`
- [ ] Styled with Tailwind classes
- [ ] Animations added (if appropriate)
- [ ] Responsive design considered
- [ ] Accessibility attributes added (alt text, aria-labels)
- [ ] Tested in development

---

**Happy coding! 🎉**
