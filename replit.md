# Overview

This is a full-stack web application for displaying developer skills and profile information. The application serves as a portfolio or skills tracking system with a modern, responsive UI. It features a React frontend with TypeScript, an Express.js backend, and uses PostgreSQL with Drizzle ORM for data management. The application displays both soft and hard skills with progress tracking, organized in an intuitive card-based layout.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework**: React 18 with TypeScript and Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

**Design System**: The application uses a comprehensive design system with:
- Custom color palette with CSS variables for theming
- Consistent spacing and typography using Tailwind utilities
- Reusable UI components from shadcn/ui
- Dark theme optimized interface with gradient backgrounds

## Backend Architecture

**Framework**: Express.js with TypeScript
- **Development Setup**: Uses tsx for TypeScript execution in development
- **Build Process**: esbuild for production builds with ESM output
- **API Structure**: RESTful endpoints under `/api` prefix
- **Error Handling**: Centralized error middleware with proper status codes

**API Endpoints**:
- `GET /api/skills` - Retrieve all skills
- `GET /api/skills/:category` - Filter skills by category (soft/hard)
- `GET /api/profile` - Get user profile information

## Data Storage Solutions

**Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: Shared schema definitions in `shared/schema.ts`
- **Migrations**: Drizzle Kit for database migrations in `./migrations`
- **Connection**: Uses Neon Database serverless driver
- **Development Storage**: In-memory storage implementation for development/testing

**Data Models**:
- **Skills**: Contains title, category, subcategory, description, progress tracking, and visual styling
- **Profile**: Stores user title and seniority level

## Authentication and Authorization

Currently implements a development-focused approach with no authentication layer. The application serves public data without user management or access controls.

## External Dependencies

**Database Services**:
- Neon Database (PostgreSQL serverless)
- Drizzle ORM for database operations and schema management

**UI and Styling**:
- Radix UI for accessible component primitives
- Tailwind CSS for utility-first styling
- Lucide React for consistent iconography
- Font Awesome for additional icons

**Development Tools**:
- Vite with React plugin for fast development
- TypeScript for type safety
- ESLint and Prettier for code quality
- Replit-specific plugins for development environment integration

**Runtime Libraries**:
- TanStack Query for data fetching and caching
- React Hook Form for form management
- Zod for schema validation
- Date-fns for date manipulation
- Wouter for routing

The application is structured as a monorepo with clear separation between client, server, and shared code, making it easy to maintain and scale.