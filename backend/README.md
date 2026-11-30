# Backend

This is the backend application for the tech test.

## Architecture

The backend follows a **3-layer architecture** pattern:

### 1. Routes (API Interface Layer)
- Located in: `app/routes/`
- Responsibilities:
  - Define API endpoints
  - Handle HTTP requests/responses
  - Validate input using Pydantic schemas
  - Return appropriate status codes

### 2. Services (Business Logic Layer)
- Located in: `app/services/`
- Responsibilities:
  - Implement core business logic
  - Process and transform data
  - Orchestrate operations between repositories
  - Handle complex operations

### 3. Repositories (Data Access Layer)
- Located in: `app/repositories/`
- Responsibilities:
  - Direct database interactions
  - Execute SQLAlchemy queries
  - Provide CRUD operations
  - Abstract database details from business logic

## Setup

### Option 1: Local Development (Recommended for Development)

Ensure uv is installed on your machine:
https://docs.astral.sh/uv/getting-started/installation/

```bash
# Install dependencies
uv sync

# Run the server
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
```

### Option 2: Docker (For Testing/Submission)

```bash
# From the root tech-test directory

# Run just the database (default)
docker compose up

# Run all services including backend and frontend (using "app" profile)
docker compose --profile app up --build
```

## API Documentation

Once running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Your Task

Implement the stations endpoint following the 3-layer architecture:

1. **Model** (`app/models/`): Define the Station SQLAlchemy model
2. **Schema** (`app/schemas/`): Define Pydantic schemas for Station
3. **Repository** (`app/repositories/`): Create StationRepository for database operations
4. **Service** (`app/services/`): Create StationService for business logic
5. **Route** (`app/routes/`): Create stations router with endpoints
6. **Main** (`app/main.py`): Include the router in the application

The endpoint should return a list of stations from the database. Handle edge cases appropriately.
