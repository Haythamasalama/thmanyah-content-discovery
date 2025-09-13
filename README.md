# Content Management & Discovery System

A scalable backend system built with NestJS that provides content management capabilities for editors and a discovery system for users to browse and search video programs. Built following Domain Driven Design (DDD) and Clean Architecture principles.

## 🏗️ Architecture

The system consists of two main bounded contexts:

- **Content Management System (CMS)** - Internal system for editors to create, edit, and manage video programs
- **Discovery System** - Public-facing system for users to browse, search, and discover content

## 🚀 Features

### CMS Module
- ✅ Create and edit video programs (podcasts, documentaries, etc.)
- ✅ Manage comprehensive metadata (title, description, category, language, duration, etc.)
- ✅ Program status management (DRAFT → PUBLISHED → ARCHIVED)
- ✅ Support for series and episodes
- ✅ Extensible metadata with custom fields
- ✅ Soft delete with audit trails

### Discovery Module  
- ✅ Full-text search with relevance scoring
- ✅ Browse programs by category and language
- ✅ Trending programs based on view counts
- ✅ Search suggestions and autocomplete
- ✅ Content-based recommendations
- ✅ View tracking and analytics

## 🛠️ Technology Stack

- **Framework**: NestJS with TypeScript
- **Database**: PostgreSQL with TypeORM
- **Search Engine**: Elasticsearch
- **API Documentation**: Swagger/OpenAPI
- **Validation**: class-validator and class-transformer
- **Configuration**: @nestjs/config with Joi validation

## 📋 Prerequisites

- Node.js (>= 16)
- Docker and Docker Compose
- npm or yarn

## 🚀 Quick Start

### 1. Clone and Install Dependencies
```bash
git clone <repository>
cd content-discovery-system
npm install
```

### 2. Start Infrastructure Services
```bash
# Start PostgreSQL and Elasticsearch
npm run docker:up
```

### 3. Environment Setup
```bash
cp .env.example .env
# Edit .env with your configurations if needed
```

### 4. Start the Application
```bash
# Development mode with hot reload
npm run start:dev
```

### 5. Seed Sample Data
```bash
# Add sample Thmanyah content
npm run seed
```

The application will be available at:
- **API**: http://localhost:3000
- **Swagger Documentation**: http://localhost:3000/api
- **Kibana (Elasticsearch UI)**: http://localhost:5601

## 📚 API Endpoints

### CMS Module (`/cms/programs`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/cms/programs` | List programs with pagination and filters |
| POST | `/cms/programs` | Create a new program |
| GET | `/cms/programs/:id` | Get program by ID |
| PUT | `/cms/programs/:id` | Update program |
| DELETE | `/cms/programs/:id` | Soft delete program |
| POST | `/cms/programs/:id/publish` | Publish a draft program |

### Discovery Module (`/discovery`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/discovery/search` | Search programs with query and filters |
| GET | `/discovery/browse` | Browse programs by category/language |
| GET | `/discovery/trending` | Get trending programs |
| GET | `/discovery/suggestions` | Get search suggestions |
| GET | `/discovery/programs/:id/recommendations` | Get similar programs |
| POST | `/discovery/programs/:id/view` | Track program view |

## 📖 API Documentation

Interactive API documentation is available at `/api` when the application is running. It includes:

- Complete endpoint documentation
- Request/response schemas
- Interactive testing interface
- Authentication details (when implemented)

## 🔍 Search Strategy

The system uses Elasticsearch for powerful search capabilities:

- **Full-text Search**: Multi-field search across title, description, and tags
- **Field Boosting**: Prioritize title matches over description
- **Fuzzy Matching**: Handle typos and variations
- **Filtering**: Category, language, and status filters
- **Aggregations**: Generate statistics and faceted search
- **Suggestions**: Autocomplete functionality
- **Recommendations**: "More Like This" queries for content discovery

## 🏛️ Architecture Principles

### Domain Driven Design (DDD)
- **Bounded Contexts**: Clear separation between CMS and Discovery domains
- **Domain Entities**: Rich business objects with behavior
- **Value Objects**: Immutable objects for complex data
- **Repository Pattern**: Abstract data access layer
- **Domain Events**: Communicate between bounded contexts

### Clean Architecture
- **Domain Layer**: Business logic and entities
- **Application Layer**: Use cases and application services
- **Infrastructure Layer**: External concerns (database, search, HTTP)
- **Dependency Inversion**: Domain layer doesn't depend on infrastructure

### SOLID Principles
- **Single Responsibility**: Each class has one reason to change  
- **Open/Closed**: Open for extension, closed for modification
- **Liskov Substitution**: Derived classes are substitutable
- **Interface Segregation**: Clients don't depend on unused interfaces
- **Dependency Inversion**: Depend on abstractions, not concretions

## 📊 Scalability for 10M Users/Hour

### Database Optimization
- **Read Replicas**: Separate read/write operations
- **Connection Pooling**: Efficient database connections
- **Optimized Indexes**: Strategic indexing for common queries
- **Partitioning**: Date-based partitioning for large datasets

### Caching Strategy
- **Application Cache**: Redis for frequently accessed data
- **CDN**: Static asset delivery (thumbnails, videos)
- **Search Cache**: Elasticsearch query result caching
- **API Cache**: HTTP response caching with appropriate TTL

### Search Optimization
- **Elasticsearch Cluster**: Multiple nodes for high availability
- **Index Optimization**: Tuned for read-heavy workloads  
- **Async Indexing**: Non-blocking search index updates
- **Result Pagination**: Efficient large result set handling

## 🚢 Deployment

### Development
```bash
npm run start:dev  # Hot reload development server
```

### Production
```bash
npm run build      # Build the application
npm run start:prod # Start production server
```

### Docker
```bash
# Infrastructure only
npm run docker:up

# Full application (when Dockerfile is added)
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests  
npm run test:e2e

# Test coverage
npm run test:cov

# Watch mode
npm run test:watch
```

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run start:dev` | Start development server with hot reload |
| `npm run build` | Build the application for production |
| `npm run start:prod` | Start production server |
| `npm run docker:up` | Start PostgreSQL and Elasticsearch |
| `npm run docker:down` | Stop all Docker services |
| `npm run seed` | Populate database with sample data |
| `npm run lint` | Run ESLint with auto-fix |
| `npm run test` | Run unit tests |

## 🔧 Configuration

Key environment variables:

```bash
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=content_discovery_db

# Elasticsearch
ELASTICSEARCH_NODE=http://localhost:9200

# Application
PORT=3000
NODE_ENV=development
```