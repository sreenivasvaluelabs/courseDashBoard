# Overview

This is a comprehensive competency management system built with React, TypeScript, and Express. The application allows organizations to track employee training progress, manage course completions, and analyze competency data through interactive dashboards and data tables. It features Excel file upload capabilities for bulk data import, advanced filtering and search functionality, and rich data visualizations for monitoring training metrics across departments and courses.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Routing**: Wouter for lightweight client-side routing with support for dashboard and data records views
- **State Management**: TanStack Query (React Query) for server state management, caching, and data synchronization
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js web framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Development**: TSX for TypeScript execution in development mode
- **API Design**: RESTful API with structured JSON responses and comprehensive error handling
- **File Processing**: Multer for multipart form handling and XLSX library for Excel file parsing
- **Storage**: In-memory storage implementation with interface abstraction for future database integration

## Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Schema**: Centralized schema definitions using Drizzle-Zod for runtime validation
- **Database**: PostgreSQL with Neon serverless database integration
- **Migrations**: Drizzle Kit for database schema migrations and management

## Key Features Architecture
- **Excel Processing**: Client-side Excel file parsing with server-side validation and bulk data insertion
- **Real-time Data**: React Query for automatic data fetching, caching, and background updates
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Component Structure**: Modular component organization with reusable UI elements
- **Type Safety**: End-to-end TypeScript coverage from database schema to UI components

## Development Experience
- **Hot Reload**: Vite HMR for instant development feedback
- **Error Handling**: Runtime error overlay for development debugging
- **Path Aliases**: TypeScript path mapping for clean import statements
- **Code Quality**: Strict TypeScript configuration with comprehensive type checking

# External Dependencies

## Database & ORM
- **Neon Database**: Serverless PostgreSQL for production data storage
- **Drizzle ORM**: Type-safe database queries and schema management
- **Drizzle Kit**: Database migration and schema synchronization tools

## UI & Styling
- **Radix UI**: Unstyled, accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Shadcn/ui**: Pre-built component library for consistent design system
- **Lucide React**: Icon library for UI elements and visual indicators

## Data Processing
- **XLSX**: Excel file reading and parsing for bulk data import
- **TanStack Query**: Server state management and data synchronization
- **React Hook Form**: Form handling with validation and error management
- **Zod**: Runtime type validation and schema parsing

## Development Tools
- **Vite**: Build tool and development server with plugin ecosystem
- **TypeScript**: Static type checking and enhanced developer experience
- **PostCSS**: CSS processing with Tailwind CSS integration
- **ESBuild**: Fast JavaScript bundling for production builds

## Visualization
- **Recharts**: React charting library for dashboard analytics and data visualization
- **Embla Carousel**: Touch-friendly carousel component for data presentation
- **Date-fns**: Date manipulation and formatting utilities

## Session Management
- **Connect-pg-simple**: PostgreSQL session store for Express sessions
- **Express Session**: Server-side session management middleware