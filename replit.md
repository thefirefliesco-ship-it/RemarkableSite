# Overview

This is a modern full-stack web application for "Remarkable Entertainments," an event management company specializing in MICE (Meetings, Incentives, Conferences & Exhibitions), corporate events, and product launches. The application features a premium light-themed portfolio website with blue gradient styling (#597cff to #4700c2), glass-morphism design, animated background effects, interactive animations, blog system, case studies, testimonials, and a contact form system.

# Recent Changes (October 17, 2025)

## Background Simplification
- Removed blinking stars/dots from global background effects
- Removed animated network lines for cleaner, plain aesthetic
- Retained subtle cursor-following shadow gradient for minimal interactivity

## Background Pattern Update (About Section)
- Replaced grid pattern with flowing topographic/contour lines pattern
- Organic curved lines create premium, map-like aesthetic
- Gradient stroke (#597cff → #4700c2) maintains brand consistency
- Subtle opacity (0.07) ensures non-intrusive background presence

# Previous Changes (October 15, 2025)

## Design Enhancements
- **Seamless Theme**: Unified look and feel across entire site - hero section now matches all other sections with consistent background
- **Premium Background Effects**: Global cursor-following shadow gradient, blinking stars (30 optimized), and animated network lines throughout entire site
- **Performance Optimizations**: requestAnimationFrame throttling for cursor tracking, passive event listeners for smooth animations
- **Glossy Cards**: Enhanced all card components with glossy finish including inset shadows and shine animations on hover
- **Translucent Header**: Menu bar features translucent background with backdrop blur (bg-white/40 with backdrop-blur-lg)
- **Blue Linear Icons**: All icons converted to single-colored blue (#597cff) with linear/line-art style (strokeWidth={1.5})

## Core Philosophy Section (About)
- Clean horizontal grid layout showcasing three core pillars: Experience, Entertainment, Engagement
- Features animated icon circles with pulsing effects and hover interactions (scale + rotate)
- Icons, titles, and descriptions displayed in clear, aligned cards
- Enhanced with grid pattern background and gradient styling
- Stats badges displayed below pillar descriptions

## Blog System
- Complete blog listing page at /blogs with search, category filters, and responsive grid
- Individual blog pages at /blog/:id with hero images, rich content, and tags
- BlogsAndCaseStudies component showcasing latest 3 blogs on homepage
- Navigation updated to include Blogs link (replaced "Our Work")

## Social Media Updates
- Replaced Twitter with Facebook in footer social links

## Email Integration (Pending)
- **Status**: Contact form ready but email integration requires setup
- **Target Email**: thefirefliesco@gmail.com
- **Options Available**: Resend, SendGrid, Gmail connector, or custom SMTP
- **Note**: User dismissed Resend connector - awaiting credentials for manual setup or alternative email service selection

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript in strict mode
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design system featuring purple/gradient themes
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible components
- **Animations**: Framer Motion for smooth page transitions, scroll-triggered animations, and interactive elements
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with centralized route registration
- **Request Handling**: JSON middleware with request/response logging
- **Error Handling**: Centralized error middleware with structured error responses
- **Development**: Hot module replacement via Vite integration in development mode

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Shared schema definitions between client and server using Drizzle-Zod
- **Migrations**: Drizzle Kit for database migrations and schema synchronization
- **Temporary Storage**: In-memory storage implementation for development/testing

## Component Organization
- **Design System**: Consistent theming with CSS custom properties and Tailwind configuration
- **Component Structure**: 
  - Shared UI components in `/components/ui/`
  - Feature-specific components in `/components/`
  - Page components in `/pages/`
- **Asset Management**: Centralized asset handling with Vite alias configuration
- **Type Safety**: Comprehensive TypeScript configuration with strict mode and path mapping

## Development Workflow
- **Monorepo Structure**: Shared code between client and server via `/shared/` directory
- **Path Aliases**: Configured for clean imports (`@/`, `@shared/`, `@assets/`)
- **Development Server**: Integrated Vite dev server with Express.js middleware
- **Build Process**: Separate client (Vite) and server (ESBuild) build pipelines

# External Dependencies

## Database and ORM
- **Neon Database**: Serverless PostgreSQL database service via `@neondatabase/serverless`
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **Session Management**: PostgreSQL session store with `connect-pg-simple`

## UI and Styling
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Framer Motion**: Production-ready motion library for React animations
- **Google Fonts**: Montserrat font family for consistent typography
- **React Icons**: Icon library for social media and interface icons

## Form Management and Validation
- **React Hook Form**: Performant forms with minimal re-renders
- **Zod**: TypeScript-first schema validation library
- **Hookform Resolvers**: Integration between React Hook Form and Zod validation

## Development and Build Tools
- **Vite**: Fast build tool with React plugin and development server
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for server-side code
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer plugins

## Replit Integration
- **Replit Plugins**: Development environment enhancements including error overlay and cartographer for debugging
- **Environment Detection**: Conditional plugin loading based on Replit environment variables