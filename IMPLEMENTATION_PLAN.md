# Nadagam - AI Movie Studio SaaS Platform
## Implementation Plan

### 1. Architecture Overview
The system will be built using a modern **Hybrid Architecture**:
- **Frontend**: Next.js (Rule: Web Application Development)
  - Focused on "Hollywood-grade" aesthetics, animations, and responsive design.
  - Communicates with the backend via REST APIs.
- **Backend**: Python (User Request: "Code should be in Python")
  - Framework: FastAPI (High performance, easy integration with AI libs).
  - Database: SQL (SQLite for dev, Postgres for prod) via SQLModel/SQLAlchemy.
  - Orchestration: Python-based agent classes.

### 2. Directory Structure
```
/nadagam-platform
  /backend          # Python FastAPI application
    /app
      /agents       # Agent logic (Producer, Screenwriter, etc.)
      /models       # SQL Database models
      /api          # API Endpoints
      main.py       # Entry point
  /frontend         # Next.js application
    /app            # Pages and Layouts
    /components     # Reusable UI components
    /styles         # Vanilla CSS & Animations
```

### 3. Key Features Implementation Strategy
- **Agents**: Each agent (Producer, Screenwriter, etc.) will be a Python class inheriting from a base `Agent` class in the backend.
- **Database**: SQL schema for `Projects`, `Scripts`, `Assets`, `Billing`, `Users`.
- **UI**: 
  - Glassmorphism design system.
  - Dark mode by default (Cinematic feel).
  - Real-time dashboard for "MITS" (Movie Instruction Token Seconds) billing.

### 4. Immediate Steps
1. Initialize Next.js frontend.
2. Setup Python backend environment.
3. specific basic Agent classes.
