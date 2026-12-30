# Task Manager — Backend

Spring Boot REST API that stores tasks for the React frontend in `../frontend`.
See the [top-level README](../README.md) for how to run the whole app together.

## Tech stack
Java 25, Spring Boot 3.5 (Web, Data JPA, Validation), H2 (local), PostgreSQL
(production), Maven, Lombok.

## Run it
```bash
mvn spring-boot:run
```
Starts on `http://localhost:8080`. Data is kept in `./data/` (file-based H2).
Run the tests with `mvn test`.

For hosting, activate the `prod` profile and provide `DB_HOST`, `DB_PORT`,
`DB_NAME`, `DB_USER`, `DB_PASSWORD`, and `CORS_ALLOWED_ORIGINS`. The production
profile uses PostgreSQL and disables the H2 console. The repository-root
`render.yaml` and this folder's `Dockerfile` provide the Render setup.

## API reference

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

Task JSON: `title` and `date` (`yyyy-MM-dd`) are required; `notes`, `start`, `end`,
`category`, `priority` (`high`, `medium`, `low`) and `done` are optional.
The server sets the owner from the token.

## Validation & errors
- `title` and `date` are required on a task.
- A validation failure returns 400 with a `fields` map of what's wrong.
- Requesting/updating/deleting a task that doesn't exist returns 404.

## CORS
`SecurityConfig` allows the origin in `CORS_ALLOWED_ORIGINS`, defaulting to
`http://localhost:5173` for local development. Set it to the exact hosted frontend
origin for deployment.

## Inspecting the database
While running: `http://localhost:8080/h2-console` — JDBC URL `jdbc:h2:file:./data/taskdb`,
user `sa`, no password.
