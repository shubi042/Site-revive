# TidyMate - Professional Cleaning Services Website

## Overview

TidyMate is a professional cleaning services booking platform specializing in Airbnb turnovers, post-construction cleaning, residential and commercial cleaning. The website features a clean, minimalistic design with online booking and payment capabilities through Stripe integration. Built with React frontend and Express.js backend for optimal performance.

## User Preferences

Preferred communication style: Simple, everyday language.
Business focus: Cleaning subcontracting services
Target services: Airbnb turnovers, post-construction, residential, commercial cleaning
Contact email: services@tidymate.ca
Color scheme: White and navy blue
Font: Montserrat
Design philosophy: Clean, professional, minimalistic, "oddly satisfying"

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and modern development
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, professional design
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: RESTful architecture with `/api` prefix for clear separation
- **Session Management**: Express session with PostgreSQL session store
- **Development**: Hot module replacement and error overlay for enhanced developer experience

### Data Layer
- **Database**: PostgreSQL with connection pooling via Neon Database
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Schema**: User authentication system with extensible schema structure
- **Migrations**: Automated database migrations with schema versioning

### UI Component System
- **Design System**: shadcn/ui components with Radix UI primitives
- **Icons**: Lucide React for consistent iconography
- **Forms**: React Hook Form with Zod validation for robust form handling
- **Charts**: Recharts integration for data visualization capabilities
- **Responsive Design**: Mobile-first approach with adaptive layouts

### Development Environment
- **Module System**: ES modules throughout the stack
- **Type Safety**: Shared TypeScript types between frontend and backend
- **Path Aliases**: Configured path mapping for clean imports
- **Hot Reload**: Vite HMR for instant development feedback

## External Dependencies

### Core Infrastructure
- **Database Hosting**: Neon Database (PostgreSQL)
- **Session Storage**: connect-pg-simple for PostgreSQL-backed sessions
- **Build Process**: Vite with React plugin and TypeScript support

### UI Libraries
- **Component Framework**: Radix UI primitives for accessible, unstyled components
- **Styling Framework**: Tailwind CSS for utility-first styling
- **Form Management**: React Hook Form with Hookform Resolvers
- **Date Handling**: date-fns for date manipulation and formatting

### Development Tools
- **Replit Integration**: Replit-specific plugins for development environment
- **Error Handling**: Runtime error overlays and source mapping
- **Code Quality**: ESLint and TypeScript compiler for code validation

### Optional Integrations
- **Charts**: Embla Carousel and Recharts for data visualization
- **Utilities**: clsx and class-variance-authority for conditional styling
- **Navigation**: Command palette (cmdk) for enhanced user experience