# WebTools Platform

> A modern web development platform showcasing best practices in UX/UI design, built with Next.js 14, TypeScript, and Tailwind CSS.

## Overview

WebTools is a comprehensive demonstration of modern web development featuring:

- **Web Development Tools** - Interactive tools for developers
- **API Playground** - Test and explore API endpoints
- **Documentation** - Comprehensive guides and references
- **Demo Dashboard** - Analytics and monitoring interface

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom component library
- **Icons**: Lucide React
- **State Management**: Zustand (planned)
- **API Mocking**: MSW (planned)

## Features

- ✅ Server-side rendering for optimal performance
- ✅ Full TypeScript support for type safety
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern UI with Tailwind CSS
- ✅ Component-based architecture
- ✅ Dark mode ready (CSS variables configured)
- ✅ Accessible (semantic HTML, ARIA labels)

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd Uxui2025

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
Uxui2025/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   ├── tools/             # Tools catalog
│   ├── docs/              # Documentation
│   ├── dashboard/         # Demo dashboard
│   └── api-playground/    # API testing interface
├── components/
│   ├── ui/                # Reusable UI components
│   └── layout/            # Layout components
├── lib/                   # Utility functions
├── hooks/                 # Custom React hooks
├── mocks/                 # MSW handlers
└── public/                # Static assets
```

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## Documentation

- **[ROADMAP.md](./ROADMAP.md)** - Development roadmap and future plans
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Technical architecture and design decisions
- **[TASKS.md](./TASKS.md)** - Detailed task breakdown for implementation

## Key Pages

### Landing Page (`/`)
Showcases platform features with hero section, feature grid, and call-to-action.

### Tools (`/tools`)
Catalog of web development tools with filtering and categorization.

### Documentation (`/docs`)
Comprehensive documentation with sidebar navigation.

### Dashboard (`/dashboard`)
Demo analytics dashboard with statistics, charts, and monitoring.

### API Playground (`/api-playground`)
Interactive interface for testing API endpoints.

## Design System

### Colors
- Primary: Blue (HSL: 221.2 83.2% 53.3%)
- Background: White (Light) / Dark (Dark mode)
- Semantic colors for success, warning, error

### Components
- Button (6 variants, 4 sizes)
- Card (with subcomponents)
- Badge (4 variants)
- Input, Alert, Navigation

### Typography
- Font Family: Geist Sans (UI), Geist Mono (code)
- Scale: xs, sm, base, lg, xl, 2xl, 3xl, 4xl

## Development Principles

1. **Simplicity** - No over-engineering, transparent code
2. **Performance** - SSR, optimized bundles, lazy loading
3. **Type Safety** - Full TypeScript coverage
4. **Accessibility** - WCAG 2.1 AA compliance
5. **Responsive** - Mobile-first approach

## Performance Targets

- Lighthouse Score: 95+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Bundle Size: < 200KB (gzipped)

## Future Enhancements

- [ ] Dark mode toggle implementation
- [ ] Mock API with MSW
- [ ] State management with Zustand
- [ ] Additional tool implementations
- [ ] Charts and data visualization
- [ ] Testing suite (Jest, RTL, Playwright)

## Contributing

This is a demonstration project. For suggestions or improvements, please refer to [TASKS.md](./TASKS.md) for the complete task list.

## License

This project is for demonstration purposes.

---

**Built with Next.js, TypeScript, and Tailwind CSS**
