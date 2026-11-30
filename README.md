# Quick Start Guide for Candidates

## Repository Setup

Please follow the steps to clone the repository.

#### Prerequisites:
- Git installed on your machine
- A GitHub account with access to the repository

#### Clone the repository

Copy the HTTPS URL from the Code button and run:
`git clone <repository-url>`

For instance, something like (Replace `firstname` and `lastname` with yours):

```bash
git clone https://github.com/OliverK11/acme-rail-fullstack-test-firstname-lastname.git
```

---

## What You Will Build

You will create a **full-stack application** that displays railway station data:

### Backend (FastAPI + Python)
Implement a REST API following a 3-layer architecture (Routes → Services → Repositories) to serve station data from a PostgreSQL database.

### Frontend (React + TypeScript)
Build a user interface to fetch and display the station data with proper loading and error states.

### Expected Time
**2-4 hours** depending on experience level.

### Note
Do not feel too tied to how the project is structured - feel free to utilise, componentise and improve on the already existing base code as well.

---

## Important: Development vs Submission

### During Development
Work with individual services for faster feedback:
- Run database in Docker
- Run backend with `uvicorn` (hot-reload enabled)
- Run frontend with `npm run dev` (hot-reload enabled)

### For Submission
**Your solution will be tested using Docker Compose:**
```bash
docker compose --profile app up --build
```
This command should start all services (database, backend, frontend) and the application should be fully functional. The frontend will be accessible at http://localhost:3000.

---

## Prerequisites Check

Before starting, ensure you have:
- [ ] Docker installed
   - Windows - use WSL to install docker engine
   - Linux / Mac - can use docker engine by default
- [ ] Node.js 18+ installed
   - check cmd: `node --version`
   - install page: `https://nodejs.org/en/download`
- [ ] npm installed
   - check cmd: `npm --version`
   - intall page: installs with node
- [ ] uv installed 
   - check cmd: `uv --version`
   - install page: https://docs.astral.sh/uv/getting-started/installation/

---

## Setup Instructions

### Step 1: Database Setup (5 minutes)

```bash
# From the tech-test directory
# Start only the database service (runs by default)
docker compose up

# You should see tech_test_db container running (exited with code 0)
```

The database will automatically initialize with sample station data.

### Step 2: Backend Setup (10 minutes)

```bash
cd backend

# Create virtual environment and install dependencies
# This generates uv.lock file
uv sync

# Activate virtual environment
# Windows:
.venv\Scripts\activate
# Mac/Linux:
source .venv/bin/activate

# Start the backend server
uvicorn app.main:app --reload --port 8000
```

**Note:** The `uv sync` command generates a `uv.lock` file. Make sure to commit this file to version control.

Verify backend is running:
- Open http://localhost:8000 in your browser
- You should see: `{"message": "Welcome to the Tech Test API"}`
- API docs: http://localhost:8000/docs

### Step 3: Frontend Setup (10 minutes)

```bash
# In a new terminal, from tech-test directory
cd frontend

# Install dependencies
# This generates package-lock.json file
npm install

# Start the development server
npm run dev
```

**Note:** The `npm install` command generates a `package-lock.json` file. Make sure to commit this file to version control.

Verify frontend is running:
- Open http://localhost:5173 in your browser
- You should see the welcome page

---

## Verify Everything Works

### 1. Check Database Connection

```bash
# Connect to the database (optional - for verification)
docker exec -it tech_test_db psql -U test_admin -d tech_test_db

# Inside psql, run:
SELECT * FROM stations LIMIT 5;

# Exit psql:
\q
```

### 2. Check Backend Health

```bash
curl http://localhost:8000/health
# Should return: {"status":"healthy"}
```

### 3. Check Frontend

Open http://localhost:5173 - you should see the welcome page.

---

## Final Submission with Docker

Before submitting, **test that your solution works with Docker Compose:**

```bash
# Stop any locally running services (Ctrl+C in terminals)

# Stop and remove any existing containers
docker compose down

# Build and start all services (using the "app" profile)
docker compose --profile app up --build
```

Wait for all services to start. **You should see startup logs showing the ports:**
- **Backend:** Look for logs showing `Tech Test API is starting up!` and `API running on: http://0.0.0.0:8000`
- **Frontend:** Look for logs showing `Frontend application is starting up!` and `Access the app at: http://localhost:3000`

**Verify your submission:**
1. Frontend: http://localhost:3000
2. Backend API: http://localhost:8000/docs
3. The frontend should display station data fetched from the backend

**Common Issues:**
- If frontend container builds but shows errors, check that your API calls use the correct base URL
- Backend needs to be accessible at `http://localhost:8000` from your host machine
- Database is accessible to backend via `db:5432` (internal Docker network)

**When everything works:**
```bash
# Clean up
docker compose down
```

---

## Common Issues

### Issue: Port Already in Use

**Problem:** Database port 5432 is already in use

**Solution:**
```bash
# Stop existing PostgreSQL services or change the port in docker-compose.yml
# Change "5432:5432" to "5433:5432" and update DATABASE_URL accordingly
```

**Problem:** Backend port 8000 is already in use

**Solution:**
```bash
# Run the backend on a different port
uvicorn app.main:app --reload --port 8001
# Update API_BASE_URL
```

### Issue: Docker Container Won't Start

**Solution:**
```bash
# Check Docker is running
docker ps

# View container logs
docker logs tech_test_db

# Restart containers
docker-compose down
docker-compose up -d
```

### Issue: Backend Can't Connect to Database

**Solution:**
- Check the database is running: `docker ps`
- Verify connection string in `backend/.env`
- Ensure you're using `localhost` not `db` (that's only for Docker)

### Issue: npm install fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and try again
rm -rf node_modules
npm install
```

---

## Development Workflow

1. **Keep all three running:**
   - Terminal 1: Database (Docker)
   - Terminal 2: Backend server
   - Terminal 3: Frontend dev server

2. **Make changes:**
   - Backend changes will auto-reload (thanks to `--reload`)
   - Frontend changes will hot-reload (thanks to Vite)

3. **Test your work:**
   - Backend API: http://localhost:8000/docs
   - Frontend: http://localhost:5173

---

## Your Task Checklist

### Backend (Required)
- [ ] Create Station model in `app/models/`
- [ ] Create Station schemas in `app/schemas/`
- [ ] Create StationRepository in `app/repositories/`
- [ ] Create StationService in `app/services/`
- [ ] Create stations router in `app/routes/`
- [ ] Register router in `app/main.py`
- [ ] Test endpoint in Swagger UI

### Frontend (Required)
- [ ] Define Station type in `src/types/`
- [ ] Create API service in `src/services/`
- [ ] Create custom hook in `src/hooks/`
- [ ] Create station components in `src/components/`
- [ ] Create stations page in `src/pages/`
- [ ] Update App.tsx to use your page
- [ ] Test in browser

### Before Submission (Required)
- [ ] Test with Docker Compose: `docker compose --profile app up --build`
- [ ] Verify frontend works at http://localhost:3000
- [ ] Verify backend API works at http://localhost:8000/docs
- [ ] Ensure station data displays correctly

### Optional Enhancements
- [ ] Add Ruff linting to backend
- [ ] Add PyTest tests
- [ ] Use TanStack Query in frontend
- [ ] Add loading/error states
- [ ] Style with Tailwind CSS
- [ ] Add pagination or search
- [ ] Adjust the app to have full CRUD capabilities (Create, Update and Delete)
- [ ] Add a new table called "timetables" and a linked table called "station_timetable_link" that allows stations to have linked timetable entries, build required CRUD operations and visualise that on the frontend

---

## Submission

When you're done:

1. **Test everything works** - run through the full flow
2. **Fill out** a short document, explaining your approach and challenges.
3. **Commit your changes** with clear commit messages
4. **Submit** by pushing to the github repository

Good luck!
