# Overview

This is a React-based AI chatbot consulting landing page built with modern web technologies. The application showcases AI consulting services for creating custom chatbots, voice bots, and knowledge bots for businesses. It features a German-language marketing site with accessibility considerations, GDPR compliance information, and placeholder integrations for various AI services including n8n workflows, local LLMs, and OpenAI API integration.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for build tooling
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: React Query (@tanstack/react-query) for server state management with local useState for UI state
- **Routing**: React Router for client-side navigation
- **Accessibility**: Semantic HTML with ARIA labels, skip links, and keyboard navigation support

## Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **API Design**: RESTful endpoints with structured error handling and request logging middleware
- **Data Storage**: In-memory storage implementation with interfaces for easy database migration

## UI Component System
- **Design System**: shadcn/ui components built on Radix UI primitives
- **Icons**: FontAwesome icons with React integration
- **Theme**: Custom color palette with CSS custom properties for chat widget theming
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities

## Chat Integration
- **Chat Widget**: Placeholder for n8n chat integration with custom CSS theming
- **Message Handling**: Built-in chatbot response logic with session management
- **API Integration**: RESTful chat endpoints with message persistence

## Content Management
- **Internationalization**: German-language content with GDPR compliance focus
- **Contact Forms**: Form handling with validation and backend API integration
- **Legal Pages**: Modal-based privacy policy and imprint sections

## Development Workflow
- **Build Process**: Vite for frontend bundling, esbuild for server compilation
- **Type Safety**: Full TypeScript coverage with strict configuration
- **Development Tools**: Hot module replacement, error overlay, and Replit integration plugins

# External Dependencies

## Database Services
- **Neon Database**: PostgreSQL hosting with connection pooling via `@neondatabase/serverless`
- **Drizzle Kit**: Database migrations and schema management

## AI Services
- **n8n**: Workflow automation platform for chatbot logic (referenced in workflow files)
- **OpenAI API**: GPT integration through n8n workflows
- **Ollama**: Local LLM deployment option mentioned in privacy policy

## UI Libraries
- **Radix UI**: Accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **FontAwesome**: Icon library with React bindings

## Development Tools
- **Vite**: Frontend build tool with React plugin and hot reload
- **TypeScript**: Type checking with strict configuration
- **React Query**: Server state management and caching

## Hosting Platform
- **Replit**: Primary hosting platform with custom theming plugin integration
- **Static Assets**: Image hosting for product demonstrations and user interface elements

## Communication Services
- **ProtonMail**: GDPR-compliant email service for contact forms
- **Google Workspace**: Internal project management tools (Drive/Sheets)