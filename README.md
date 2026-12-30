# Task Scheduler

A full-stack planner for organizing tasks by date, tracking focus time, and reviewing monthly progress. The application combines a React dashboard with a Spring Boot REST API and supports PostgreSQL for hosted deployments.

## Features

- Browse tasks on a monthly calendar
- Create, edit, complete, and delete tasks
- Organize work by category and priority
- Search tasks and switch between light and dark themes
- Use the focus timer and monthly summary views

## Technology

| Area | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, React Router |
| Backend | Java 25, Spring Boot 3.5, Spring Data JPA |
| Login | Spring Security, JWT, Google sign-in |
| Local database | H2 file database |
| Hosted database | PostgreSQL |
| Deployment | Vercel frontend, Render backend and database |

## Project structure

```text
.
├── backend/                Spring Boot API
│   └── src/main/java/com/taskmanager/
│       ├── config/         security and CORS
│       ├── controller/     HTTP endpoints
│       ├── exception/      error responses
│       ├── model/          database entities
│       ├── repository/     database access
│       └── service/        Google token checks
├── frontend/               React + TypeScript app
│   └── src/
│       ├── assets/         images
│       ├── components/     shared layout
│       ├── features/       auth, dashboard, tasks
│       ├── hooks/          reusable hooks
│       ├── lib/            API client
│       ├── pages/          public pages
│       └── types/          shared types
├── docs/                   deployment guide
└── render.yaml             Render Blueprint
```

## Run locally

Requirements: Node.js 22 or later, JDK 25, and Maven 3.9 or later.

Start the backend in one terminal:

```powershell
cd backend
mvn spring-boot:run
```

Start the frontend in another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Use `localhost` rather than `127.0.0.1` so the development CORS configuration matches. The frontend API URL defaults to `http://localhost:8080`; set `VITE_API_BASE_URL` to change it.

Local development stores data in an H2 file (`backend/data/`).

## Google sign-in setup (optional)

1. In Google Cloud Console, open APIs & Services, then Credentials.
2. Create an OAuth client ID of type "Web application".
3. Add `http://localhost:5173` (and later your Vercel URL) to Authorized JavaScript origins.
4. Set the client ID as `GOOGLE_CLIENT_ID` for the backend and `VITE_GOOGLE_CLIENT_ID` in `frontend/.env`.

Email and password login works without this.

## API overview

| Method | Endpoint | Login needed | Purpose |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | No | Create an account (`name`, `email`, `password`) |
| `POST` | `/auth/login` | No | Log in (`email`, `password`) |
| `POST` | `/auth/google` | No | Log in with a Google ID token (`credential`) |
| `GET` | `/tasks` | Yes | List your tasks |
| `POST` | `/tasks` | Yes | Create a task |
| `PUT` | `/tasks/{id}` | Yes | Update your task |
| `PATCH` | `/tasks/{id}/done` | Yes | Toggle completion |
| `DELETE` | `/tasks/{id}` | Yes | Delete your task |

Send the token from login as `Authorization: Bearer <token>`. It lasts 7 days.

## Hosting

Deployment files are included for Vercel and Render. The Render Blueprint uses free web-service and PostgreSQL plans. Free Render web services sleep after 15 minutes without traffic, and free PostgreSQL expires after 30 days (with a limited recovery window); this setup is for a demo, not durable production data. Vercel Hobby is free for personal, non-commercial projects. Configure `VITE_API_BASE_URL` in Vercel with the Render API URL and `CORS_ALLOWED_ORIGINS` in Render with the exact Vercel site origin.

See the [deployment and development guide](docs/deployment.md) for setup details and environment variables.

## Security status

Passwords are hashed with BCrypt and each user can only reach their own tasks. Not yet included: email verification, password reset, and limits on repeated login attempts.
