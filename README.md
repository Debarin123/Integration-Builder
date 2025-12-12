# CloudEagle Integration Service

A Spring Boot application that dynamically integrates with multiple third-party SaaS applications (Calendly, Dropbox, etc.) to fetch and store user data. All API configurations are stored in the database and can be modified without redeploying the application.

## Features

- **Dynamic API Configuration**: Store API endpoints, authentication, and field mappings in the database
- **Generic API Client**: One method to call any external API with automatic pagination support
- **Field Mapping**: Map external API fields to internal data structures
- **User Data Sync**: Fetch and store users from multiple integrations
- **Pagination Support**: Automatic handling of paginated API responses (offset, cursor, page-based)
- **Error Handling**: Comprehensive error handling and logging

## Technology Stack

- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- H2 Database (in-memory, can be switched to PostgreSQL)
- Lombok
- Jackson for JSON processing

## Getting Started

### Prerequisites

- Java 17 or higher
- Maven 3.6+

### Running the Application

1. Clone the repository
2. Build the project:
   ```bash
   mvn clean install
   ```

3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

4. The application will start on `http://localhost:8080`

5. Access H2 Console: `http://localhost:8080/h2-console`
   - JDBC URL: `jdbc:h2:mem:integrationdb`
   - Username: `sa`
   - Password: (empty)

## API Endpoints

### Integration Management

#### Create Integration
```http
POST /api/integrations
Content-Type: application/json

{
  "name": "calendly",
  "baseUrl": "https://api.calendly.com",
  "authType": "BEARER_TOKEN",
  "authConfig": "{\"token\": \"YOUR_CALENDLY_TOKEN\"}",
  "endpoints": [
    {
      "name": "List Users",
      "httpMethod": "GET",
      "path": "/users",
      "supportsPagination": true,
      "paginationType": "CURSOR",
      "fieldMappings": [
        {
          "apiField": "uri",
          "internalField": "userId",
          "dataType": "STRING"
        },
        {
          "apiField": "name",
          "internalField": "name",
          "dataType": "STRING"
        },
        {
          "apiField": "email",
          "internalField": "email",
          "dataType": "STRING"
        }
      ]
    }
  ]
}
```

#### Get All Integrations
```http
GET /api/integrations
```

#### Get Integration by ID
```http
GET /api/integrations/{id}
```

#### Get Integration by Name
```http
GET /api/integrations/name/{name}
```

#### Update Integration
```http
PUT /api/integrations/{id}
Content-Type: application/json

{
  // Updated integration config
}
```

#### Delete Integration
```http
DELETE /api/integrations/{id}
```

### User Management

#### Sync Users from Integration
```http
POST /api/users/sync/{integrationName}
```

Example:
```http
POST /api/users/sync/calendly
```

#### Get All Users
```http
GET /api/users
```

#### Get Users by Integration
```http
GET /api/users/integration/{integrationId}
```

#### Get User by ID
```http
GET /api/users/{id}
```

## Calendly Integration Example

### Step 1: Get Calendly API Token

1. Go to https://calendly.com/integrations/api_webhooks
2. Generate a Personal Access Token
3. Copy the token

### Step 2: Create Calendly Integration

```bash
curl -X POST http://localhost:8080/api/integrations \
  -H "Content-Type: application/json" \
  -d '{
    "name": "calendly",
    "baseUrl": "https://api.calendly.com",
    "authType": "BEARER_TOKEN",
    "authConfig": "{\"token\": \"YOUR_TOKEN_HERE\"}",
    "endpoints": [
      {
        "name": "List Users",
        "httpMethod": "GET",
        "path": "/users",
        "supportsPagination": true,
        "paginationType": "CURSOR",
        "fieldMappings": [
          {
            "apiField": "uri",
            "internalField": "userId",
            "dataType": "STRING"
          },
          {
            "apiField": "name",
            "internalField": "name",
            "dataType": "STRING"
          },
          {
            "apiField": "email",
            "internalField": "email",
            "dataType": "STRING"
          }
        ]
      }
    ]
  }'
```

### Step 3: Sync Users

```bash
curl -X POST http://localhost:8080/api/users/sync/calendly
```

### Step 4: View Synced Users

```bash
curl http://localhost:8080/api/users/integration/calendly
```

## Authentication Types

The application supports multiple authentication types:

### BEARER_TOKEN
```json
{
  "authType": "BEARER_TOKEN",
  "authConfig": "{\"token\": \"your-token\"}"
}
```

### API_KEY
```json
{
  "authType": "API_KEY",
  "authConfig": "{\"headerName\": \"X-API-Key\", \"apiKey\": \"your-api-key\"}"
}
```

### OAUTH2
```json
{
  "authType": "OAUTH2",
  "authConfig": "{\"accessToken\": \"your-access-token\"}"
}
```

### BASIC_AUTH
```json
{
  "authType": "BASIC_AUTH",
  "authConfig": "{\"username\": \"user\", \"password\": \"pass\"}"
}
```

## Pagination Types

The application supports three pagination types:

1. **CURSOR**: Uses cursor/token-based pagination (e.g., Calendly)
2. **OFFSET**: Uses offset and count parameters
3. **PAGE**: Uses page number parameter

## Database Schema

### integration_configs
- Stores integration configurations (name, baseUrl, authType, etc.)

### api_endpoints
- Stores API endpoint configurations (path, method, pagination settings)

### field_mappings
- Maps external API fields to internal field names

### users
- Stores synced user data from all integrations

## Project Structure

```
src/
├── main/
│   ├── java/com/cloudeagle/integration/
│   │   ├── IntegrationApplication.java
│   │   ├── config/
│   │   │   └── RestTemplateConfig.java
│   │   ├── controller/
│   │   │   ├── IntegrationController.java
│   │   │   └── UserController.java
│   │   ├── model/
│   │   │   ├── IntegrationConfig.java
│   │   │   ├── ApiEndpoint.java
│   │   │   ├── FieldMapping.java
│   │   │   └── User.java
│   │   ├── repository/
│   │   │   ├── IntegrationConfigRepository.java
│   │   │   └── UserRepository.java
│   │   └── service/
│   │       ├── ApiClientService.java
│   │       ├── UserSyncService.java
│   │       └── IntegrationService.java
│   └── resources/
│       └── application.yml
└── test/
```

## Configuration

### Switch to PostgreSQL

Update `application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/integrationdb
    username: your_username
    password: your_password
    driver-class-name: org.postgresql.Driver
```

## Error Handling

The application includes comprehensive error handling:
- API call failures are logged with details
- Invalid configurations throw descriptive exceptions
- User sync errors are logged but don't stop the entire sync process

## Logging

Logging is configured at DEBUG level for the application package. Check logs for:
- API call details
- Pagination handling
- User sync progress
- Error details

## Future Enhancements

- Support for webhook-based real-time sync
- Rate limiting per integration
- Retry logic with exponential backoff
- Support for more authentication methods
- API response caching
- Scheduled automatic syncs

## License

This project is part of the CloudEagle Integration Builder assignment.

---

## AI-Generated Integration Builder Documentation

This project also includes comprehensive documentation for the AI-Generated Integration Builder feature:

### 📐 Design Specifications
- **Figma Design Specs**: `docs/Figma-Design-Specifications.md`
  - Complete UI/UX specifications for 6 main screens
  - Design system with colors, typography, components
  - Responsive layouts for desktop, tablet, mobile
  - Ready to implement in Figma

### 🛡️ Safeguards & Best Practices
- **Safeguards Document**: `docs/Safeguards-and-Best-Practices.md`
  - Mandatory sandbox environment (production deployment disabled until tests pass)
  - Security measures (credential encryption, never in logs)
  - Error handling & monitoring
  - Rate limiting & quotas
  - Rollback & recovery procedures
  - User education & guidance

### 🤖 Prototype Implementation Plan
- **Prototype Plan**: `docs/Prototype-Implementation-Plan.md`
  - **Recommended AI Model**: Claude 3.5 Sonnet (or GPT-4 Turbo)
  - Architecture & system design
  - Implementation timeline (4-5 weeks)
  - Cost estimates ($0.05 - $0.50 per integration)
  - Prompt engineering strategies
  - Code examples and integration guides

### 🚀 Quick Start Guide
- **Quick Start**: `docs/Quick-Start-Guide.md`
  - Technology stack
  - Implementation checklist
  - Key code snippets
  - API endpoints
  - Testing examples

### 📊 Summary
- **Deliverables Summary**: `docs/Deliverables-Summary.md`
  - Overview of all deliverables
  - Quick reference table
  - Next steps

For detailed information on the AI-Generated Integration Builder, see the `docs/` directory.