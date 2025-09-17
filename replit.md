# Overview

This is a full-stack AI chat application built with React on the frontend and Express.js on the backend. The application provides a conversational interface powered by Google's Gemini 2.0 Flash AI model, allowing users to have interactive chat sessions with an AI assistant. The system maintains conversation history through session management and provides a clean, modern UI built with shadcn/ui components and Tailwind CSS.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client is built as a Single Page Application (SPA) using React with TypeScript and follows a component-based architecture:

- **Router**: Uses Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Build Tool**: Vite for fast development and optimized production builds
- **Component Structure**: Organized into feature-based modules (chat components, UI components, pages)

The frontend implements a chat interface with real-time message display, auto-scrolling, and responsive design. Components are modular and reusable, with proper TypeScript typing throughout.

## Backend Architecture

The server follows a RESTful API architecture using Express.js:

- **API Structure**: Single `/api/chat` endpoint for message handling
- **Request Processing**: Validates incoming messages, manages conversation history, and coordinates AI responses
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Development Setup**: Vite middleware integration for hot module replacement in development

The backend implements session-based conversation tracking, allowing for contextual AI responses that maintain conversation history.

## Data Storage

The application uses a flexible storage architecture with multiple implementation options:

- **Schema Definition**: Drizzle ORM with PostgreSQL schema definitions in shared module
- **Storage Interface**: Abstract storage interface (IStorage) allowing for different implementations
- **Current Implementation**: In-memory storage for development with plans for PostgreSQL production deployment
- **Database Configuration**: Drizzle configured for PostgreSQL with Neon Database serverless support

Data models include Users and Messages with proper relationships and session management capabilities.

## AI Integration

Google Gemini AI integration provides the conversational capabilities:

- **Model**: Gemini 2.0 Flash for fast, high-quality responses
- **Context Management**: Maintains conversation history for contextual responses
- **Error Handling**: Graceful fallback responses when AI service is unavailable
- **Configuration**: Configurable temperature and token limits for response control

The AI service processes user messages along with conversation context to generate relevant, contextually-aware responses.

## Authentication & Session Management

Simple session-based approach for conversation tracking:

- **Session IDs**: Generated client-side and stored in localStorage
- **No User Authentication**: Currently operates without user accounts
- **Session Persistence**: Conversations persist across browser sessions via localStorage
- **Conversation Isolation**: Each session maintains separate conversation history

# External Dependencies

## Core Technologies
- **React 18**: Frontend framework with hooks and modern patterns
- **Express.js**: Backend web server framework
- **TypeScript**: Type safety across the entire stack
- **Vite**: Build tool and development server

## UI and Styling
- **shadcn/ui**: Component library built on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Radix UI**: Headless UI components for accessibility and functionality
- **Lucide React**: Icon library for consistent iconography

## Database and ORM
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL support
- **Neon Database**: Serverless PostgreSQL database platform
- **drizzle-zod**: Schema validation integration

## AI Services
- **Google Generative AI**: Gemini 2.0 Flash model for chat responses
- **API Key Management**: Environment-based configuration for AI service credentials

## Development Tools
- **TanStack Query**: Server state management and caching
- **Wouter**: Lightweight React router
- **PostCSS**: CSS processing and optimization
- **ESBuild**: Fast JavaScript bundler for production builds

## Replit Integration
- **Replit Plugins**: Development banner, cartographer, and error overlay for enhanced development experience
- **Hot Reload**: Integrated development server with file watching and auto-refresh