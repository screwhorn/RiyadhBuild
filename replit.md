# Overview

This is a modern full-stack web application for Al-Bina Construction, a construction company based in Riyadh. The application serves as both a public-facing website showcasing the company's services (plumbing, electrical work, and transportation) and a business management portal for authenticated users. Built with a React frontend and Express.js backend, it demonstrates a complete business website with contact forms, portfolio displays, and user authentication.

## Recent Changes (January 2025)
- Fixed navigation issues: Services link now properly scrolls to services section
- Improved View Our Work button visibility with white background and dark text
- Fixed broken plumbing service image with working Unsplash URL
- Added Services navigation to mobile menu
- Resolved TypeScript errors in user authentication
- Website is now fully functional and ready for deployment

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe forms
- **UI Components**: Comprehensive shadcn/ui component system with Radix UI primitives

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM with type-safe schema definitions
- **Authentication**: OpenID Connect (OIDC) with Passport.js for Replit Auth integration
- **Session Management**: Express sessions with PostgreSQL session store
- **API Design**: RESTful API with JSON responses and proper error handling

## Database Design
- **Primary Database**: PostgreSQL with Neon serverless driver
- **Schema Management**: Drizzle ORM with migrations in `/migrations` directory
- **Key Tables**:
  - `users`: Authentication and user profile data (required for Replit Auth)
  - `sessions`: Session storage (required for Replit Auth)
  - `contacts`: Contact form submissions
- **Schema Location**: Shared schema definitions in `/shared/schema.ts`

## Authentication System
- **Provider**: Replit Auth using OpenID Connect protocol
- **Session Storage**: PostgreSQL-backed sessions with connect-pg-simple
- **User Management**: Automatic user creation/update on login with profile data
- **Security**: HTTP-only cookies, secure sessions, and proper CSRF protection

## Project Structure
- **Monorepo Design**: Client, server, and shared code in single repository
- **Client**: React application in `/client` directory
- **Server**: Express.js API in `/server` directory  
- **Shared**: Common TypeScript types and schemas in `/shared` directory
- **Build Output**: Client builds to `/dist/public`, server bundles to `/dist`

## Development Workflow
- **Development Server**: Vite dev server with HMR for frontend, tsx for backend hot reload
- **Build Process**: Vite for client bundling, esbuild for server bundling
- **Database Management**: Drizzle Kit for schema changes and migrations
- **Environment**: Development and production configurations with proper environment variables

# External Dependencies

## Database Services
- **Neon**: Serverless PostgreSQL database hosting
- **Connection**: WebSocket-based connection pooling for serverless environments

## Authentication Services  
- **Replit Auth**: OpenID Connect authentication provider
- **Session Store**: PostgreSQL session persistence

## Frontend Libraries
- **shadcn/ui**: Modern React component library built on Radix UI
- **Radix UI**: Headless UI primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management with validation
- **Zod**: Runtime type validation and schema definition

## Backend Libraries
- **Drizzle ORM**: Type-safe database ORM with PostgreSQL support
- **Passport.js**: Authentication middleware with OpenID Connect strategy
- **Express Session**: Session management with PostgreSQL store
- **Memoizee**: Function memoization for performance optimization

## Development Tools
- **Vite**: Fast frontend build tool with plugin ecosystem
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Fast JavaScript bundler for server-side code
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

## External APIs
- **Unsplash**: Image hosting for portfolio and hero images
- **OpenID Connect**: Authentication protocol for user login