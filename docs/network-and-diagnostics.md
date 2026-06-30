# Network, Integration and Diagnostics

## Component Integration

HotelDesk is split into three independent modules:

| Module | Technology | Local address |
| --- | --- | --- |
| Frontend | React + Vite + Ant Design | `http://localhost:5173` |
| Backend | Java Spring Boot REST API | `http://localhost:8080` |
| Database | PostgreSQL | `localhost:5432` |

The frontend sends requests to the backend through REST endpoints with the `/api` prefix.
During local development Vite proxy forwards `/api` requests to `http://localhost:8080`.
The backend connects to PostgreSQL through JDBC.

## Ports and Routing

| Port | Purpose |
| --- | --- |
| `5173` | frontend development server |
| `8080` | backend API and Swagger |
| `5432` | PostgreSQL database |

Main diagnostic URLs:

- `http://localhost:8080/api/health`
- `http://localhost:8080/api/diagnostics/resources`
- `http://localhost:8080/swagger-ui.html`
- `http://localhost:5173`

## CORS

The backend allows requests from the frontend development address:

`http://localhost:5173`

Allowed methods:

- `GET`
- `POST`
- `PUT`
- `DELETE`
- `OPTIONS`

## Docker Configuration

The project includes Docker configuration:

- `docker-compose.yml`
- `backend/Dockerfile`
- `frontend/Dockerfile`
- `frontend/nginx.conf`

Docker Compose describes three containers:

- PostgreSQL;
- Spring Boot backend;
- frontend served through Nginx.

Startup command:

```bat
docker compose up --build
```

## Logs and Error Diagnostics

Backend diagnostics are performed through:

- IntelliJ IDEA Run console;
- Spring Boot startup logs;
- structured API error responses;
- Swagger requests;
- Postman collection;
- `/api/health` endpoint.
- `/api/diagnostics/resources` endpoint.

The backend has a global API error handler. It returns JSON responses for:

- validation errors;
- database constraint violations;
- incorrect business operations;
- unexpected server errors.

## Resource Control

For local demonstration resource usage can be checked with:

- Windows Task Manager;
- IntelliJ IDEA process console;
- browser developer tools;
- Docker Desktop statistics when containers are used;
- `docker stats` when running through Docker.

For the current prototype resource control is implemented through the diagnostics endpoint, logs, Windows Task Manager and Docker stats. Prometheus and Grafana can be added later for long-term monitoring dashboards.

## API Testing

Manual API checks are performed through:

- Swagger UI: `http://localhost:8080/swagger-ui.html`;
- Postman collection: `docs/postman-collection.json`.

Automated backend checks are performed through JUnit and MockMvc.
Functional UI scenarios are documented in `docs/functional-ui-test-cases.md`.

Current automated test result:

`Tests run: 5, Failures: 0, Errors: 0, Skipped: 0`.
