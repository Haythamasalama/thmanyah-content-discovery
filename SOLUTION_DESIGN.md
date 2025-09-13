# Content Management & Discovery System - Solution Design

## Overview

This document describes the architecture and implementation of a scalable content management and discovery system built with NestJS, following Domain Driven Design (DDD) and Clean Architecture principles. The system consists of two main components:

1. **Content Management System (CMS)** - Internal system for editors and content managers
2. **Discovery System** - Public-facing system for users to browse and search content

## System Architecture

### High-Level Architecture

```
┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Frontend      │
│   (CMS Admin)   │    │   (Public App)  │
└─────┬───────────┘    └─────┬───────────┘
      │                      │
      └──────────┬───────────┘
                 │
    ┌────────────▼───────────┐
    │     NestJS API         │
    │  ┌───────┐ ┌─────────┐ │
    │  │  CMS  │ │Discovery│ │
    │  │Module │ │ Module  │ │
    │  └───────┘ └─────────┘ │
    └────────────┬───────────┘
                 │
    ┌────────────▼───────────┐
    │   Data & Search Layer  │
    │ ┌─────────┐ ┌────────┐ │
    │ │PostgreSQL│ │Elasticsearch│ │
    │ └─────────┘ └────────┘ │
    └────────────────────────┘
```

### Domain Driven Design Structure

The application follows DDD principles with clear separation of concerns:

```
src/
├── shared/                 # Shared components across bounded contexts
│   ├── config/            # Configuration validation
│   └── entities/          # Base entity classes
├── cms/                    # Content Management bounded context
│   ├── entities/          # Domain entities (Program)
│   ├── value-objects/     # Value objects (ProgramStatus, ProgramMetadata)
│   ├── interfaces/        # Repository interface contracts
│   ├── use-cases/         # Use cases (CQRS pattern)
│   ├── dto/               # Data transfer objects with validation
│   ├── services/          # Repository implementations
│   ├── mappers/           # Domain to infrastructure mapping
│   └── presentation/      # HTTP controllers
│       └── controllers/
└── discovery/              # Discovery bounded context
    ├── entities/          # Discovery domain entities
    ├── dto/               # Discovery DTOs
    ├── services/          # Search service implementation
    └── presentation/
        └── controllers/   # Discovery REST API
```

## Technology Stack

- **Framework**: NestJS with TypeScript
- **Database**: PostgreSQL with TypeORM
- **Search Engine**: Elasticsearch
- **API Documentation**: Swagger/OpenAPI
- **Validation**: class-validator and class-transformer
- **Configuration**: @nestjs/config with Joi validation

## Database Design

### PostgreSQL Schema

#### Programs Table
```sql
CREATE TABLE programs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    language VARCHAR(10) NOT NULL,
    duration INTEGER NOT NULL, -- Duration in seconds
    publish_date TIMESTAMP,
    status program_status DEFAULT 'DRAFT',
    thumbnail_url VARCHAR(500),
    video_url VARCHAR(500),
    tags TEXT[],
    view_count INTEGER DEFAULT 0,
    episode_number INTEGER,
    season_number INTEGER,
    
    -- Metadata fields
    producer VARCHAR(255),
    director VARCHAR(255),
    original_source VARCHAR(255),
    imported_from VARCHAR(255),
    imported_at TIMESTAMP,
    custom_fields JSONB,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    deleted_at TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_programs_status_publish_date ON programs(status, publish_date);
CREATE INDEX idx_programs_category ON programs(category);
CREATE INDEX idx_programs_language ON programs(language);
CREATE INDEX idx_programs_title ON programs USING gin(to_tsvector('english', title));
```

### Elasticsearch Schema

Programs are indexed in Elasticsearch with the following mapping:

```json
{
  "mappings": {
    "properties": {
      "id": { "type": "keyword" },
      "title": { 
        "type": "text", 
        "analyzer": "standard",
        "fields": {
          "suggest": {
            "type": "completion"
          }
        }
      },
      "description": { "type": "text", "analyzer": "standard" },
      "category": { "type": "keyword" },
      "language": { "type": "keyword" },
      "duration": { "type": "integer" },
      "publishDate": { "type": "date" },
      "tags": { "type": "keyword" },
      "viewCount": { "type": "integer" },
      "createdAt": { "type": "date" },
      "updatedAt": { "type": "date" }
    }
  }
}
```

## API Design

### CMS Module Endpoints

**Base URL**: `/cms/programs`

- `GET /cms/programs` - List programs with pagination and filters
- `POST /cms/programs` - Create a new program
- `GET /cms/programs/:id` - Get program by ID
- `PUT /cms/programs/:id` - Update program
- `DELETE /cms/programs/:id` - Soft delete program
- `POST /cms/programs/:id/publish` - Publish a draft program

### Discovery Module Endpoints

**Base URL**: `/discovery`

- `GET /discovery/search` - Search programs with query and filters
- `GET /discovery/browse` - Browse programs by category/language
- `GET /discovery/trending` - Get trending programs
- `GET /discovery/suggestions` - Get search suggestions
- `GET /discovery/programs/:id/recommendations` - Get similar programs
- `POST /discovery/programs/:id/view` - Track program view

## Business Logic and Rules

### Program Entity Rules

1. **Status Transitions**:
   - DRAFT → PUBLISHED (via publish action)
   - PUBLISHED → ARCHIVED (via archive action)
   - DRAFT can be edited freely
   - PUBLISHED programs are read-only

2. **Validation Rules**:
   - Title: Required, max 255 characters
   - Description: Required
   - Duration: Must be positive integer (seconds)
   - Category and Language: Required strings
   - Tags: Optional array of strings

3. **Business Rules**:
   - Only DRAFT programs can be published
   - Only PUBLISHED programs can be archived
   - View count automatically increments when accessed
   - Soft delete preserves data for audit trails

### Search and Discovery Features

1. **Full-text Search**:
   - Multi-field search across title, description, and tags
   - Field boosting (title^3, tags^2)
   - Fuzzy matching for typo tolerance

2. **Filtering**:
   - Category-based filtering
   - Language filtering
   - Status filtering (for CMS)

3. **Recommendations**:
   - Content-based recommendations using "More Like This" queries
   - Trending content based on recent view counts

4. **Analytics**:
   - View tracking for popularity metrics
   - Search analytics for improving discovery

## Scalability Considerations

### For 10 Million Users per Hour

1. **Database Optimization**:
   - Read replicas for discovery queries
   - Database connection pooling
   - Optimized indexes on frequently queried fields
   - Partitioning by date for large datasets

2. **Caching Strategy**:
   - Redis for frequently accessed data
   - CDN for static assets (thumbnails, videos)
   - Application-level caching for expensive queries

3. **Search Optimization**:
   - Elasticsearch cluster with multiple nodes
   - Index optimization for read-heavy workloads
   - Search result caching

4. **API Performance**:
   - Rate limiting to prevent abuse
   - Response compression
   - Pagination for large result sets
   - Async processing for heavy operations

5. **Infrastructure**:
   - Horizontal scaling with load balancers
   - Container orchestration (Kubernetes)
   - Monitoring and observability (Prometheus, Grafana)

## Security Considerations

1. **Input Validation**:
   - DTO validation using class-validator
   - SQL injection prevention through ORM
   - XSS prevention in API responses

2. **Authentication & Authorization**:
   - JWT-based authentication (to be implemented)
   - Role-based access control (RBAC)
   - API key authentication for external integrations

3. **Data Protection**:
   - Soft deletes for data retention compliance
   - Audit logging for sensitive operations
   - Environment-specific configurations

## Key Challenges Faced

### 1. **Complex Domain Modeling**
**Challenge**: Balancing rich domain models with performance requirements.

**Solution**: 
- Used value objects for complex metadata
- Implemented domain events for side effects
- Separated read and write models where necessary

### 2. **Search Performance at Scale**
**Challenge**: Providing fast, relevant search results for large datasets.

**Solution**:
- Elasticsearch integration with optimized mappings
- Multi-field search with boosting
- Async indexing to prevent blocking operations
- Search result caching strategy

### 3. **Data Consistency**
**Challenge**: Maintaining consistency between PostgreSQL and Elasticsearch.

**Solution**:
- Event-driven architecture for data synchronization
- Idempotent indexing operations
- Monitoring and alerting for sync failures
- Eventual consistency model with fallback to database

### 4. **Clean Architecture Implementation**
**Challenge**: Maintaining clean separation of concerns in NestJS.

**Solution**:
- Strict dependency injection with interfaces
- Repository pattern for data access
- Use cases for business logic encapsulation
- Mappers for domain/infrastructure boundaries

## Future Improvements

### Phase 2 Enhancements

1. **Advanced Features**:
   - Multi-language search support
   - Advanced analytics and reporting
   - Content recommendation ML models
   - Real-time notifications

2. **External Integrations**:
   - YouTube API integration
   - Social media sharing
   - CDN integration for media files
   - Third-party authentication providers

3. **Performance Optimizations**:
   - GraphQL API for flexible queries
   - Event sourcing for audit trails
   - CQRS implementation
   - Advanced caching strategies

4. **Operational Improvements**:
   - Automated testing pipeline
   - Performance monitoring
   - Error tracking and alerting
   - Database migration strategies

## Development and Deployment

### Getting Started

1. **Prerequisites**:
   ```bash
   docker-compose up -d  # Start PostgreSQL and Elasticsearch
   npm install           # Install dependencies
   ```

2. **Environment Setup**:
   ```bash
   cp .env.example .env  # Configure environment variables
   ```

3. **Run Application**:
   ```bash
   npm run start:dev     # Development mode with hot reload
   ```

4. **Seed Data**:
   ```bash
   npm run seed         # Add sample Thmanyah content
   ```

### API Documentation

- **Swagger UI**: `http://localhost:3000/api`
- **Interactive documentation with request/response examples**
- **Schema definitions for all DTOs**

This architecture provides a solid foundation for a scalable content management and discovery system that can handle the specified requirements while maintaining clean code principles and allowing for future growth.