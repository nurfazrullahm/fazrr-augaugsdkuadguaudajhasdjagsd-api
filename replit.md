# Overview

This is a React-based web application for boosting likes on social media profiles. The application is built as a single-page application (SPA) that allows users to enter a user ID and receive additional likes for their accounts. The app features a modern UI with Arabic language support and is designed for mobile-first usage.

The application consists of a React frontend with Express.js backend, utilizing TypeScript throughout the stack. It integrates with external APIs to fetch player information and provides a clean, user-friendly interface for like boosting services.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18** with TypeScript for the main UI framework
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for lightweight client-side routing instead of React Router
- **TanStack Query** for server state management and API data fetching
- **shadcn/ui** component library built on Radix UI primitives for consistent UI components
- **Tailwind CSS** for utility-first styling with custom CSS variables for theming
- **Arabic RTL support** with proper font loading (Cairo font) and right-to-left layout

## Backend Architecture
- **Express.js** server with TypeScript for API endpoints
- **RESTful API design** with a single main endpoint `/api/likes` for processing like requests
- **Zod** for runtime schema validation and type safety
- **Axios** for making HTTP requests to external services
- **Memory-based storage** implementation with interface for potential database integration

## Data Layer
- **Drizzle ORM** configured for PostgreSQL with migration support
- **Neon Database** integration for serverless PostgreSQL hosting
- **Schema-first approach** with shared types between client and server
- **Type-safe database operations** with Drizzle Zod integration

## UI Components
- **Radix UI primitives** as the foundation for accessible, unstyled components
- **Class Variance Authority (CVA)** for component variant management
- **Modular component structure** with consistent styling patterns
- **Toast notifications** for user feedback
- **Form handling** with React Hook Form and validation

## State Management
- **TanStack Query** for server state, caching, and synchronization
- **React hooks** for local component state
- **Custom hooks** for reusable logic (mobile detection, toast management)

## Development Tools
- **TypeScript** with strict configuration for type safety
- **ESBuild** for production bundling of the server
- **PostCSS** with Autoprefixer for CSS processing
- **Path aliases** for clean imports (@/, @shared/, @assets/)

# External Dependencies

## Core Services
- **External Player API** at `https://info-ch9ayfa.vercel.app/` for fetching player information by UID
- **Neon Database** for PostgreSQL hosting with connection pooling
- **Vercel** deployment platform (implied from external API structure)

## Third-party Libraries
- **Radix UI** for accessible component primitives
- **Lucide React** for consistent iconography
- **TanStack Query** for advanced data fetching and caching
- **Wouter** for lightweight routing
- **Zod** for schema validation
- **Drizzle ORM** for type-safe database operations
- **Tailwind CSS** for utility-first styling
- **React Hook Form** for form state management
- **Axios** for HTTP client functionality

## Development Dependencies
- **Vite** for build tooling and development server
- **TypeScript** for static type checking
- **ESBuild** for fast JavaScript bundling
- **PostCSS** for CSS transformation
- **Google Fonts** for Arabic typography (Cairo font family)

## API Integration
- The application integrates with an external player information service
- Handles API timeouts and error responses gracefully
- Validates external API responses before processing
- Provides user-friendly error messages in Arabic