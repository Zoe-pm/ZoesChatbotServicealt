# REST Express Application

## Overview

This is a full-stack web application that serves as a KI (AI) consulting website for Zoë's business. It features a modern React frontend with multiple chatbot integrations and a Node.js/Express backend. The application is designed to showcase AI consulting services, provide client interaction through chatbots, and handle contact forms and messaging functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with custom theme configuration and Radix UI components for consistent design
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack React Query for server state management
- **UI Components**: Comprehensive component library using Radix UI primitives with custom styling
- **Theme System**: Dark mode support with CSS custom properties and Replit's shadcn theme plugin

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints for chat, contact forms, and health checks
- **Request Processing**: JSON and URL-encoded body parsing with request logging middleware
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

### Database Architecture
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Design**: Three main entities - users, messages, and contact forms with proper relationships
- **Migration System**: Drizzle-kit for database schema migrations
- **Connection**: Neon Database serverless PostgreSQL with connection pooling

### Development Architecture
- **Build System**: Vite for frontend, ESBuild for backend bundling
- **Development Server**: Hot module replacement with Vite integration
- **Type Safety**: Comprehensive TypeScript configuration with strict mode enabled
- **Code Organization**: Monorepo structure with shared types and schemas

### Chat Integration Architecture
- **N8N Integration**: External webhook-based chatbot using n8n workflows
- **Multiple Chat Implementations**: 
  - Embedded n8n chat widget for the main site
  - Custom chatbot interface for demos
  - Local message storage and session management
- **Message Flow**: REST API endpoints for sending/receiving messages with session-based organization

## External Dependencies

### Core Infrastructure
- **Database**: Neon Database (PostgreSQL) - serverless database hosting
- **Hosting**: Replit platform for development and deployment
- **Build Tools**: Vite, ESBuild, and TypeScript compiler

### Chat and AI Services
- **N8N**: Workflow automation platform for chatbot logic and AI integration
- **@n8n/chat**: Official n8n chat widget for embedded chat functionality
- **OpenAI Integration**: GPT models accessed through n8n workflows for AI responses

### UI and Design
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework for styling
- **FontAwesome**: Icon library for UI elements
- **Lucide React**: Additional icon set for modern interface elements

### Development and Quality
- **TanStack React Query**: Data fetching and caching library
- **React Hook Form**: Form handling with validation
- **Zod**: Schema validation for type-safe data handling
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Email and Communication
- **ProtonMail**: Email service mentioned in privacy policy for secure communications
- **Contact Form Processing**: Server-side form handling with database storage