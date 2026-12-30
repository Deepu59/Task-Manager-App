# Task Scheduler — Full Stack

A task-scheduling web app: React (Vite + Tailwind) frontend talking to a Spring
Boot backend that stores tasks.

```
task-scheduler/
├── frontend/   # React dashboard — calendar, task list, timer
└── backend/    # Spring Boot REST API — H2 locally, PostgreSQL when hosted
```

**Who does what:**
- **The Java backend** stores and serves task data. Task requests need a login,
  and each user sees only their own tasks.
- Theme preference (light/dark) still lives in the browser's `localStorage` — it's
  per-device display state, not data worth a network round trip.

## Running it locally
You need both halves running at the same time, in two terminals.

**Terminal 1 — backend:**
```bash
cd backend
mvn spring-boot:run
```
Runs on `http://localhost:8080`.

**Terminal 2 — frontend:**
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173`. Open that URL in your browser.

Copy `frontend/.env.example` to `frontend/.env`. The template sets
`VITE_API_BASE_URL=http://localhost:8080`. If you deploy the backend somewhere
else later, change that one value.

## Hosting preview

Deployment configuration is provided for Render (Spring Boot + PostgreSQL) and
Vercel (Vite frontend). Render generates `JWT_SECRET`. Set `GOOGLE_CLIENT_ID` on Render and
`VITE_GOOGLE_CLIENT_ID` on Vercel if you use Google sign-in.

### Backend and database on Render

1. Create a Render Blueprint from the repository root and select the free
  web-service and PostgreSQL plans. Render needs a Dockerfile build using Java
  25. The free web service sleeps after 15 idle minutes, and the free database
  expires after 30 days; use this only for a demo, not durable production data.
2. The Blueprint sets `CORS_ALLOWED_ORIGINS` to the current Vercel origin
  `https://task-manager-app-ashy-nine.vercel.app`. If Vercel assigns a different
  production domain, update that value in `render.yaml` and sync the Blueprint.
3. The backend uses the `prod` Spring profile and the managed PostgreSQL database.
  The H2 console is disabled in this profile.

### Frontend on Vercel

1. Import the repository and set the Vercel project root directory to `frontend`.
2. Set the build command to `npm run build` and output directory to `dist`.
3. Add `VITE_API_BASE_URL` with the Render service URL, for example
  `https://your-api.onrender.com` (no trailing slash), then deploy.

## Current limitations
- No email verification, password reset, or limit on repeated login attempts.
- Tasks created before login was added are not attached to any account.
- Set `CORS_ALLOWED_ORIGINS` to the exact frontend origin when hosting.

See `../backend/README.md` for the API reference.
