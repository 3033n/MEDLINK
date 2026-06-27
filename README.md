# E-COURS SMART PLATFORM

MVP full-stack platform to manage evening courses and private tutoring inside a school.

## Stack

- Frontend: React + Tailwind CSS + Framer Motion + React Router
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Auth: JWT + role-based authorization

## Structure

```text
backend/
frontend/
.vscode/
```

## Core Features

- Multi-role authentication: `parent`, `student`, `professor`, `admin`
- Parent account can be linked to one or more students
- Weekly planning by class, subject, and professor
- Attendance with absence alerts
- Course material sharing through PDF/video links
- Parent-professor private messaging linked to a student
- Admin dashboard and management endpoints
- Smart suggestion endpoint for students with low performance

## Quick Start

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

Create a `.env` file in `backend/`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/e-cours-smart-platform
JWT_SECRET=change-me
CLIENT_URL=http://localhost:5173
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend expects `VITE_API_URL=http://localhost:5000/api`.

## VS Code

The project includes ready-to-use VS Code files in `.vscode/`:

- `tasks.json` for install, seed, and dev commands
- `launch.json` for backend debugging
- `extensions.json` for recommended extensions

Additional local workflow notes are in `WORKFLOW_VSCODE.md`.
