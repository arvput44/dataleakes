# SecureLeak - Anonymous Whistleblowing Platform

## Overview

SecureLeak is a secure, anonymous whistleblowing platform inspired by GlobaLeaks. It enables individuals to submit confidential reports while maintaining their anonymity through end-to-end encryption and privacy-focused design principles. The platform provides separate interfaces for public whistleblowers to submit reports and administrators to manage and review submissions.

**Core Purpose**: Provide a trusted, secure channel for anonymous reporting with strong privacy guarantees, accessibility, and internationalization support.

**License**: AGPLv3 (as indicated in footer and design documentation)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**:
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack Query (React Query) for server state
- **UI Framework**: Shadcn UI (Radix UI primitives) + Tailwind CSS
- **Build Tool**: Vite with custom development plugins

**Design System**:
- Material Design principles with privacy-focused aesthetics
- Theme system supporting light/dark modes with CSS variables
- Typography: Inter (primary), JetBrains Mono (monospace for tokens/technical data)
- Color palette emphasizes trust and security (primary blue, neutral grays)
- WCAG AAA contrast ratios for accessibility

**Key UI Patterns**:
- Separation of public-facing (reporter) and admin interfaces
- Card-based layouts for reports and data display
- Security badges to reinforce trust (encrypted, anonymous, secure indicators)
- Responsive design with mobile-first approach

### Backend Architecture

**Technology Stack**:
- **Runtime**: Node.js with TypeScript (ESM modules)
- **Framework**: Express.js
- **Database**: PostgreSQL via Neon serverless
- **ORM**: Drizzle ORM with Zod schema validation
- **Session Storage**: Currently using in-memory storage (MemStorage class) - designed to be replaced with database-backed sessions

**Server Structure**:
- Modular route registration system (`registerRoutes`)
- Storage abstraction layer (`IStorage` interface) for CRUD operations
- Development/production environment separation
- Request logging middleware with JSON response capture

**Security Considerations** (from design docs):
- End-to-end encryption for submissions
- No IP address logging
- Anonymous report tracking via access tokens
- Tor support consideration
- PGP encryption support planned

### Data Architecture

**Current Schema** (minimal MVP):
- `users` table: Basic authentication (id, username, password)
- Schema designed for extension with report, recipient, and audit log tables

**Planned Entities** (based on UI components):
- Reports with status tracking (new, in-progress, closed)
- File attachments with S3-compatible storage
- Access tokens for anonymous report retrieval
- Audit logs for compliance
- Recipients/admin users management

**Database Strategy**:
- Drizzle ORM for type-safe database operations
- Migration system via `drizzle-kit`
- PostgreSQL JSONB support for flexible metadata
- UUID primary keys for enhanced security

### Application Flow

**Public Reporter Flow**:
1. Landing page with dual tabs (Submit Report / Check Status)
2. Report submission with rich text and file uploads
3. Secure token generation for tracking
4. Status checking via anonymous token

**Admin Flow**:
1. Secure login with email/password authentication
2. Dashboard with statistics (total, new, in-progress, closed reports)
3. Report management with filtering and search
4. Status updates and note-taking capabilities

## External Dependencies

### Core Infrastructure
- **Neon Database**: Serverless PostgreSQL with WebSocket support
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect

### Frontend Libraries
- **Radix UI**: Headless accessible component primitives (accordion, dialog, dropdown, etc.)
- **TanStack Query**: Server state management and caching
- **Wouter**: Minimal routing library
- **Tailwind CSS**: Utility-first styling framework
- **Class Variance Authority**: Component variant management

### Development Tools
- **Vite**: Build tool with HMR and development server
- **TypeScript**: Type safety across stack
- **Replit Plugins**: Development banner, cartographer, runtime error overlay

### Typography & Fonts
- **Google Fonts**: Inter (primary UI), JetBrains Mono (monospace)

### Planned Integrations (from design docs)
- **S3-Compatible Storage**: AWS S3 or DigitalOcean Spaces for encrypted file storage
- **OpenPGP.js**: Client/server-side encryption
- **i18n Library**: Multi-language support (UI shows EN, ES, FR, DE options)
- **HSM/KMS**: Hardware security module for key management