# Ecosathi AI-Powered Complaint Management System

## Overview

Ecosathi is a next-generation blockchain-based AI complaint management system with a modern React frontend and Express.js backend. The application features a professional landing page showcasing AI-powered complaint classification, intelligent routing, and immutable blockchain tracking. The system includes user authentication, complaint submission and tracking, and a comprehensive dashboard interface. Built with modern SaaS design principles inspired by companies like Linear, Notion, and Vercel, featuring glassmorphism effects, gradient backgrounds, and professional corporate aesthetics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with custom design system featuring glassmorphism effects and gradient backgrounds
- **Component Library**: Radix UI primitives with custom shadcn/ui components for consistent design
- **Routing**: Wouter for client-side routing with protected routes for authenticated users
- **State Management**: React Context for authentication state and TanStack Query for server state management
- **Form Handling**: React Hook Form with Zod validation schemas

### Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **Database ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **API Design**: RESTful API structure with /api prefix for all endpoints
- **Session Management**: Express sessions with PostgreSQL session store support
- **Development Setup**: Hot reload with Vite middleware integration for seamless development

### Authentication & Authorization
- **Authentication Strategy**: Session-based authentication with secure cookie management
- **User Management**: Basic user registration/login with username/password authentication
- **Route Protection**: Client-side route guards redirecting unauthenticated users to login
- **Context Provider**: Centralized auth state management with user session persistence

### Data Storage Solutions
- **Primary Database**: PostgreSQL with connection via Neon Database serverless driver
- **ORM**: Drizzle ORM with type-safe schema definitions and migrations
- **Session Storage**: PostgreSQL-backed session store for user authentication
- **Schema Management**: Centralized schema definitions in shared directory for type consistency

### UI/UX Design System
- **Design Language**: Modern SaaS aesthetic with blue-to-cyan gradient backgrounds
- **Typography**: Inter font family with defined hierarchy for headers, body text, and buttons
- **Color Palette**: Primary blue/cyan gradients with white text and glassmorphism card backgrounds
- **Component System**: Consistent spacing using Tailwind units, hover effects, and elevation shadows
- **Responsive Design**: Mobile-first approach with responsive breakpoints and mobile navigation

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack Query for state management
- **Build Tools**: Vite for development and bundling, TypeScript for type safety, PostCSS for CSS processing
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS for utility-first styling, class-variance-authority for component variants

### UI Component Libraries
- **Radix UI**: Complete set of headless UI primitives (accordion, dialog, dropdown, navigation, etc.)
- **Icons**: Lucide React for consistent icon system throughout the application
- **Component Utilities**: CLSX and Tailwind Merge for conditional styling and class management

### Database & Backend
- **Database**: Neon Database serverless PostgreSQL with connection pooling
- **ORM**: Drizzle ORM with Drizzle Kit for migrations and schema management
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **Validation**: Zod for schema validation and type inference

### Development & Build Tools
- **Development**: tsx for TypeScript execution, esbuild for server bundling
- **Replit Integration**: Replit-specific Vite plugins for development environment
- **Code Quality**: TypeScript strict mode configuration for enhanced type checking

### Utility Libraries
- **Date Handling**: date-fns for date manipulation and formatting
- **Carousel**: Embla Carousel for interactive carousel components
- **Command Interface**: cmdk for command palette functionality