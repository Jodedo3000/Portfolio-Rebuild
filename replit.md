# replit.md

## Overview

This is a personal portfolio website for Johannes Dommnich, a Product Manager and Full-Stack Builder. It's a single-page application showcasing professional experience, projects, and contact information. The site features sections for hero/intro, about, experience timeline, featured projects with category filtering, and a contact footer. It includes light/dark theme support and smooth scroll navigation.

The application follows a full-stack TypeScript architecture with a React frontend and Express backend, though the current functionality is primarily frontend-focused (the backend serves the SPA and has minimal API routes).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript (no React Server Components)
- **Build Tool**: Vite with HMR in development
- **Styling**: Tailwind CSS with CSS custom properties for theming (light/dark mode)
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives, located in `client/src/components/ui/`
- **State Management**: TanStack React Query for server state; React Context for theme
- **Animations**: Framer Motion for scroll-triggered animations
- **Icons**: Lucide React + react-icons (for social media icons)
- **Font**: Inter (Google Fonts)
- **Routing**: Currently a single-page app with no client-side router — navigation is anchor-based smooth scrolling

### Path Aliases
- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`
- `@assets` → `attached_assets/`

### Backend
- **Framework**: Express 5 on Node.js with TypeScript (compiled via tsx in dev, esbuild for production)
- **HTTP Server**: Node `http.createServer` wrapping Express
- **API Pattern**: All API routes should be prefixed with `/api` and registered in `server/routes.ts`
- **Storage Layer**: Abstracted via `IStorage` interface in `server/storage.ts`. Currently uses in-memory storage (`MemStorage`), but the interface allows swapping to a database-backed implementation
- **Static Serving**: In production, serves built frontend from `dist/public`; in development, Vite dev server middleware handles frontend serving

### Database
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` — currently has a `users` table with id (UUID), username, and password
- **Validation**: drizzle-zod for generating Zod schemas from Drizzle table definitions
- **Migrations**: Drizzle Kit with `db:push` command; migration output in `./migrations`
- **Connection**: Requires `DATABASE_URL` environment variable
- **Session Store**: `connect-pg-simple` is available as a dependency for PostgreSQL-backed sessions

### Build Process
- **Development**: `npm run dev` runs `tsx server/index.ts` with Vite middleware for HMR
- **Production Build**: `npm run build` runs a custom `script/build.ts` that:
  1. Builds the client with Vite (output to `dist/public`)
  2. Bundles the server with esbuild (output to `dist/index.cjs`), externalizing most deps except an allowlist
- **Production Start**: `npm start` runs `node dist/index.cjs`

### Key Design Decisions
1. **Shared schema directory**: `shared/` contains types and schemas used by both client and server, ensuring type safety across the stack
2. **Storage interface pattern**: The `IStorage` interface in `server/storage.ts` decouples business logic from data persistence, making it easy to swap from in-memory to PostgreSQL
3. **Component-based portfolio data**: All portfolio content (projects, experiences, about text) is defined as typed data in `client/src/lib/portfolio-data.ts`, making content updates easy without touching component logic
4. **No client-side router**: The app is a single scrollable page with anchor navigation — there's a `not-found.tsx` page component available but no router is currently configured

## External Dependencies

### Required Services
- **PostgreSQL Database**: Required via `DATABASE_URL` environment variable. Used by Drizzle ORM for data persistence. The schema is defined in `shared/schema.ts` and pushed via `npm run db:push`

### Key NPM Packages
- **UI**: `@radix-ui/*` primitives, `class-variance-authority`, `tailwind-merge`, `clsx`, `embla-carousel-react`, `vaul` (drawer), `cmdk` (command palette), `recharts` (charts), `react-day-picker` (calendar), `input-otp`, `react-resizable-panels`
- **Animation**: `framer-motion`
- **Forms**: `react-hook-form` + `@hookform/resolvers` + `zod`
- **Data fetching**: `@tanstack/react-query`
- **Backend**: `express`, `express-session`, `connect-pg-simple`, `passport`, `passport-local`
- **Database**: `drizzle-orm`, `drizzle-kit`, `drizzle-zod`, `pg`
- **Utilities**: `date-fns`, `nanoid`, `uuid`
- **Build-time listed but potentially unused**: `@google/generative-ai`, `openai`, `stripe`, `nodemailer`, `jsonwebtoken`, `multer`, `xlsx`, `axios`, `cors`, `express-rate-limit`

### External Links (in portfolio content)
- LinkedIn: linkedin.com/in/johannesdommnich/
- GitHub: github.com/Jodedo3000
- Email: jdommnich@gmail.com