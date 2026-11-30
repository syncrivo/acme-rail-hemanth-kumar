# Frontend

This is the frontend application for the tech test, built with React and TypeScript.

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **TanStack Query** (optional) - Data fetching and caching
- **TanStack Router** (optional) - Routing
- **Zustand** (optional) - State management

## Setup

### Option 1: Local Development (Recommended for Development)

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

The application will be available at http://localhost:5173

### Option 2: Docker (For Testing/Submission)

```bash
# From the root tech-test directory
# Run all services using the "app" profile (database, backend, frontend)
docker compose --profile app up --build

# The frontend will be available at http://localhost:3000
```

## Project Structure

```
src/
├── main.tsx              # Application entry point
├── App.tsx               # Main App component
├── index.css             # Global styles (Tailwind)
├── components/           # Reusable UI components
├── pages/                # Page components
├── hooks/                # Custom React hooks
├── services/             # API services
├── types/                # TypeScript type definitions
└── store/                # State management (if using Zustand)
```

## Your Task

Create a **Stations Page** that:

1. **Fetches station data** from the backend API
   - Endpoint: `http://localhost:8000/api/stations` (after you implement it)
   - Handle loading and error states

2. **Displays the stations** in a user-friendly way
   - Show station name, code, and location
   - Style appropriately with Tailwind CSS

3. **Implements good React practices**
   - Split into reusable components
   - Use TypeScript for type safety
   - Handle edge cases (missing data, timeouts, etc)

## Optional Enhancements

- Use **TanStack Query** for data fetching with caching
- Use **TanStack Router** for routing (if adding multiple pages)
- Use **Zustand** for global state management
- Add search/filter functionality
- Add pagination
- Make it responsive
- Add animations
