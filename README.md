# Task Manager App

A full-stack task planning application with a React frontend and a Spring Boot
REST API. It supports email/password accounts, Google sign-in, per-user tasks,
calendar planning, focus time, monthly summaries, and light/dark themes.

Live production frontend:
[task-manager-app-ashy-nine.vercel.app](https://task-manager-app-ashy-nine.vercel.app)

## What the app includes

- Create, edit, complete, search, and delete tasks
- Assign task dates, categories, priorities, start/end times, and notes
- Browse tasks in a monthly calendar
- View monthly task totals and completion summaries
- Use a focus timer
- Sign up or log in with email and password
- Sign in with Google when Google OAuth is configured
- Keep each account's tasks separate from other accounts
- Switch between light and dark themes
- Use responsive layouts for desktop and mobile

## Architecture

```text
Browser
  |
  | HTTPS / JSON
  v
React frontend (Vercel)
  |
  | REST API + JWT bearer token
  v
Spring Boot backend (Render)
  |
  v
PostgreSQL in production / H2 locally
```

The frontend calls the backend through `VITE_API_BASE_URL`. Authentication
responses contain a JWT. The frontend stores that session in the browser and
sends the JWT as `Authorization: Bearer <token>` for task requests.

## Technology

| Area | Technology |
| --- | --- |
| Frontend | React 19, TypeScript, Vite 7, React Router, Tailwind CSS 4 |
| Backend | Java 25, Spring Boot 3.5, Spring Web, Spring Data JPA |
| Security | Spring Security, BCrypt passwords, JWT |
| Authentication | Email/password and Google OAuth ID tokens |
| Local database | File-based H2 |
| Production database | PostgreSQL |
| Frontend hosting | Vercel |
| Backend/database hosting | Render Blueprint |
| Build tools | npm, Maven, Docker |

## Repository layout

```text
.
├── backend/
│   ├── src/main/java/com/taskmanager/
│   │   ├── config/          Security, JWT, and CORS configuration
│   │   ├── controller/      Auth and task HTTP endpoints
│   │   ├── exception/       Validation and API error responses
│   │   ├── model/           User and task entities
│   │   ├── repository/      JPA repositories
│   │   └── service/         Google token verification
│   ├── src/main/resources/  Local and production Spring settings
│   ├── src/test/            Backend tests
│   ├── Dockerfile           Render container build
│   └── pom.xml              Maven dependencies and Java version
├── frontend/
│   ├── src/
│   │   ├── assets/          Images and fonts
│   │   ├── components/      Shared layout components
│   │   ├── features/        Auth, dashboard, and task features
│   │   ├── hooks/           Reusable React hooks
│   │   ├── lib/             API client
│   │   ├── pages/           Public pages
│   │   └── types/           Shared TypeScript types
│   ├── .env.example         Frontend environment template
│   ├── package.json         npm scripts and dependencies
│   └── vercel.json          SPA rewrite for Vercel
├── docs/
│   └── deployment.md        Detailed deployment guide
├── render.yaml              Render Blueprint
└── README.md                This guide
```

## Run locally

### Requirements

- Node.js 22 or later
- npm
- JDK 25
- Maven 3.9 or later

The backend's `pom.xml` requires Java 25.

### 1. Start the backend

From the repository root:

```bash
cd backend
mvn spring-boot:run
```

The backend starts at `http://localhost:8080`.

Local settings use a file-based H2 database at `backend/data/taskdb`. The H2
console is available at `http://localhost:8080/h2-console`.

### 2. Configure the frontend

In another terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The template sets:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Open `http://localhost:5173`.

Use `localhost`, not `127.0.0.1`, for local development because the backend's
default CORS origin is `http://localhost:5173`.

### 3. Run tests and checks

Backend tests:

```bash
cd backend
mvn test
```

Frontend type check, lint, and production build:

```bash
cd frontend
npm run typecheck
npm run lint
npm run build
```

The production build writes to `frontend/dist`.

## Environment variables

### Frontend

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Yes for hosted use | Backend base URL, without a trailing slash |
| `VITE_GOOGLE_CLIENT_ID` | Optional | Google OAuth web client ID |

Vite reads `VITE_*` variables at build time. A Vercel Production value change
requires a new Vercel production build/redeploy to affect the live frontend.

### Backend

| Variable | Required | Purpose |
| --- | --- | --- |
| `SPRING_PROFILES_ACTIVE` | Hosted | Set to `prod` for PostgreSQL production settings |
| `JWT_SECRET` | Yes in production | Secret used to sign JWTs |
| `CORS_ALLOWED_ORIGINS` | Hosted | Exact frontend origin(s), comma-separated if multiple |
| `GOOGLE_CLIENT_ID` | Optional | Google OAuth web client ID |
| `DB_HOST` | Production | PostgreSQL host |
| `DB_PORT` | Production | PostgreSQL port |
| `DB_NAME` | Production | PostgreSQL database name |
| `DB_USER` | Production | PostgreSQL user |
| `DB_PASSWORD` | Production | PostgreSQL password |

Local development defaults to `http://localhost:5173` for CORS. The production
profile does not provide a default JWT secret, so startup fails if
`JWT_SECRET` is missing.

## API overview

All endpoints return JSON.

| Method | Endpoint | Authentication | Purpose |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | No | Create an account |
| `POST` | `/auth/login` | No | Log in |
| `POST` | `/auth/google` | No | Log in with a Google ID token |
| `GET` | `/tasks` | Bearer JWT | List the current user's tasks |
| `POST` | `/tasks` | Bearer JWT | Create a task |
| `PUT` | `/tasks/{id}` | Bearer JWT | Update a task |
| `PATCH` | `/tasks/{id}/done` | Bearer JWT | Toggle completion |
| `DELETE` | `/tasks/{id}` | Bearer JWT | Delete a task |

Register request:

```json
{
  "name": "Example User",
  "email": "user@example.com",
  "password": "minimum-8-characters"
}
```

Login request:

```json
{
  "email": "user@example.com",
  "password": "minimum-8-characters"
}
```

Task fields:

```json
{
  "title": "Finish project",
  "date": "2026-12-30",
  "notes": "Optional notes",
  "start": "09:00",
  "end": "10:30",
  "category": "work",
  "priority": "high",
  "done": false
}
```

`title` and `date` are required. `date` uses `yyyy-MM-dd`. `priority` is
expected to be `high`, `medium`, or `low`. The backend sets task ownership from
the JWT; clients cannot choose another user's owner.

JWTs are valid for 7 days. Send the token from login/register as:

```text
Authorization: Bearer <token>
```

## Google sign-in setup

Google sign-in is optional.

1. Create a Google OAuth web client in Google Cloud Console.
2. Add local and hosted frontend origins to Authorized JavaScript origins.
3. Set `GOOGLE_CLIENT_ID` on the backend.
4. Set `VITE_GOOGLE_CLIENT_ID` on the frontend.
5. Rebuild/redeploy the frontend after changing `VITE_GOOGLE_CLIENT_ID`.

Email/password authentication works without Google OAuth.

## Deploy

The repository contains deployment configuration for Vercel and Render.

### Vercel frontend

1. Import the repository into Vercel.
2. Set the project root directory to `frontend`.
3. Set the build command to `npm run build`.
4. Set the output directory to `dist`.
5. Set `VITE_API_BASE_URL` to the hosted backend base URL with no trailing slash.
6. Deploy the Production branch.

The `frontend/vercel.json` rewrite sends SPA routes to `index.html`.

### Render backend and database

The repository-root `render.yaml` is a Render Blueprint. It creates:

- A Docker web service for the Spring Boot backend
- A PostgreSQL database
- `SPRING_PROFILES_ACTIVE=prod`
- Database environment variables from the managed database
- A generated `JWT_SECRET`
- `CORS_ALLOWED_ORIGINS`

Set `GOOGLE_CLIENT_ID` on Render when Google sign-in is used.

The current Blueprint CORS value is:

```text
https://task-manager-app-ashy-nine.vercel.app
```

There is no slash at the end. CORS matching is exact.

Important: changing `render.yaml` in GitHub does not automatically change the
environment variables of an existing live Render service. After editing the
Blueprint, sync the Blueprint in Render, or update the live service's
`CORS_ALLOWED_ORIGINS` directly.

Free Render web services sleep after inactivity. A request after sleep may take
longer while the service starts. Free PostgreSQL plans are demo-oriented and
expire according to Render's current free-plan limits.

See [docs/deployment.md](docs/deployment.md) for the detailed hosting guide.

## Troubleshooting

### Sign-up is stuck on “Please wait”

The frontend button stays in its busy state while the sign-up request is
pending. A common hosted cause is CORS:

1. Confirm the live frontend URL.
2. Confirm `VITE_API_BASE_URL` in Vercel Production points to the expected
   backend.
3. Confirm the live Render `CORS_ALLOWED_ORIGINS` exactly matches the frontend
   origin, including `https://` and without a trailing slash.
4. Send an `OPTIONS` preflight to `/auth/register` with the live frontend URL as
   `Origin`.
5. A valid preflight should return `200` and include the matching
   `Access-Control-Allow-Origin`.

Changing `render.yaml` alone does not update an existing live Render service.
Update the live Render environment variable or sync the Blueprint.

### `GET /tasks` returns 401

That is expected without a JWT. It confirms that the backend is reachable and
the security filter is active. Use a login/register JWT for authenticated task
requests.

### The frontend uses the wrong backend

`VITE_API_BASE_URL` is compiled into the Vercel frontend build. Update the
Vercel Production environment variable and redeploy Production.

### Hosted backend is slow on the first request

The free Render web service may be sleeping. The first request can take longer
while Render starts the container.

## Current limitations

- No email verification or password reset flow
- No limit on repeated login attempts
- Tasks created before account ownership was added are not automatically
  assigned to a user
- The free Render setup is for demos, not durable production data
- The frontend session and theme preferences are browser-local

## Security notes

- Passwords are hashed with BCrypt
- Task queries are scoped to the authenticated user
- Task ownership is set by the backend from the JWT
- JWT signing requires `JWT_SECRET`
- CORS accepts only configured origins
- Google ID tokens are verified by the backend

This project is a learning/demo application. Before serious production use,
review rate limiting, account recovery, OAuth configuration, database backups,
secret rotation, monitoring, and deployment security.
