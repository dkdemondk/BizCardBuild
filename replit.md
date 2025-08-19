# Overview

BusinessCard Builder is a full-stack web application for creating, customizing, and sharing digital business cards. Users can authenticate via Replit's OAuth, create multiple business cards with various templates and styling options, publish them with shareable links, and allow viewers to download contact information as vCard files. The application features a modern React frontend with shadcn/ui components and an Express.js backend with PostgreSQL database integration.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with conditional route rendering based on authentication state
- **UI Components**: shadcn/ui component library built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack React Query for server state management and data fetching
- **Form Handling**: React Hook Form with Zod validation schemas
- **Authentication Flow**: Redirect-based authentication with route guards that check user authentication status

## Backend Architecture
- **Framework**: Express.js with TypeScript running in ESM mode
- **Database ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL store using connect-pg-simple
- **File Upload**: Multer middleware for handling avatar image uploads with file type and size validation
- **Authentication**: Passport.js with OpenID Connect strategy for Replit OAuth integration
- **API Design**: RESTful endpoints with consistent error handling and request logging middleware

## Data Storage Solutions
- **Primary Database**: PostgreSQL via Neon serverless with connection pooling
- **Schema Design**: 
  - Users table for authentication data (mandatory for Replit Auth)
  - Sessions table for session storage (mandatory for Replit Auth)
  - Business cards table with foreign key relationship to users
- **File Storage**: Local filesystem storage for uploaded avatar images in uploads directory
- **Database Migrations**: Drizzle Kit for schema migrations with migrations stored in /migrations directory

## Authentication and Authorization
- **Provider**: Replit OpenID Connect (OIDC) authentication
- **Session Strategy**: Server-side sessions stored in PostgreSQL with 7-day TTL
- **Route Protection**: Middleware-based authentication checks on API endpoints
- **User Management**: Automatic user creation/update on successful authentication with profile sync

# External Dependencies

## Third-Party Services
- **Replit Authentication**: OpenID Connect provider for user authentication and authorization
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling via @neondatabase/serverless

## Key Libraries and Frameworks
- **UI Framework**: React with shadcn/ui component system and Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Database**: Drizzle ORM with Drizzle Kit for migrations and schema management
- **Authentication**: Passport.js with openid-client for OIDC integration
- **Validation**: Zod for runtime schema validation and type safety
- **File Handling**: Multer for multipart form data and file uploads
- **Development**: Vite with TypeScript, tsx for development server, and esbuild for production builds

## Development and Build Tools
- **Build System**: Vite for frontend bundling with React plugin and runtime error overlay
- **Type Checking**: TypeScript with strict mode enabled and path mapping for clean imports
- **Package Management**: npm with lockfile for consistent dependency resolution
- **Development Server**: Vite dev server with Express API integration and hot module replacement

## Production Considerations
- **Build Output**: Separate client and server builds with static asset serving
- **Environment Variables**: Required DATABASE_URL and SESSION_SECRET for production deployment
- **Security**: HTTPS-only cookies, CSRF protection via session-based authentication, and file upload restrictions