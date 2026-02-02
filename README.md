# Nadagam: Hollywood-Grade AI Movie Studio

**Nadagam** is a SaaS platform for generating cinematic films using orchestrated AI agents.

## Architecture

This project uses a hybrid architecture:
- **Frontend**: Next.js (Visuals, Dashboard, UI) - located in `/frontend`
- **Backend**: Python FastAPI (Agents, Logic, Database) - located in `/backend`

## Getting Started

### Prerequisites
- Node.js & npm
- Python 3.10+
- pip

### Setup Backend
1. Navigate to `backend/`
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```

### Setup Frontend
1. Navigate to `frontend/`
2. Install dependencies (if not already):
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## Features
- **Agent Orchestration**: Producer, Screenwriter, Director agents (Python).
- **Compliance Engine**: Checks for IP originality and consent.
- **MITS Billing**: Pay-per-minute model.
