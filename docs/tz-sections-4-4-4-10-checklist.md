# Checklist for Sections 4.4-4.10

## 4.4 Client Side

| Requirement | Status | Evidence |
| --- | --- | --- |
| User interface | Done | `frontend/src/App.tsx` |
| Input forms | Done | guest, booking, payment, login and registration forms |
| Search | Done | global search field in frontend |
| Filters | Done | booking, guest and room filters |
| HTML5/CSS3/JavaScript | Done | Vite/React application |
| React/Vue/Angular | Done | React + TypeScript |
| Styling framework | Done | Ant Design + CSS |
| npm/yarn | Done | npm, `package.json`, `package-lock.json` |

## 4.5 Server Side

| Requirement | Status | Evidence |
| --- | --- | --- |
| Request processing logic | Done | Spring Boot controllers and services |
| Data processing logic | Done | guest, room, booking and payment modules |
| User processing logic | Done | registration, login, roles, BCrypt password hashing |
| Java Spring Boot | Done | `backend/pom.xml` |
| REST API | Done | `/api/*` endpoints |
| Postman/Insomnia API testing | Done | `docs/postman-collection.json` |
| Swagger/OpenAPI | Done | `http://localhost:8080/swagger-ui.html` |

## 4.7 Module Integration

| Requirement | Status | Evidence |
| --- | --- | --- |
| Client-server-database integration | Done | frontend calls backend API; backend uses PostgreSQL |
| REST API for client-server exchange | Done | `/api/guests`, `/api/bookings`, `/api/rooms`, `/api/payments` |
| Docker | Done | `docker-compose.yml`, backend/frontend Dockerfiles |
| Git/GitHub | Prepared | project structure is ready for Git repository |
| CI/CD | Done | `.github/workflows/ci.yml` runs backend tests and frontend build |

## 4.8 Network Setup

| Requirement | Status | Evidence |
| --- | --- | --- |
| Component connection parameters | Done | `application.yml`, `vite.config.ts`, `docker-compose.yml` |
| IP/ports | Done | frontend `5173`, backend `8080`, PostgreSQL `5432` |
| Routing/proxy | Done | Vite proxy routes `/api` to backend |
| Nginx/Apache | Done | frontend Docker image uses Nginx |
| SSH | Not used | local educational prototype |
| Wireshark/Netstat/Ping checks | Described | `docs/network-and-diagnostics.md` |

## 4.9 Resource Control and Diagnostics

| Requirement | Status | Evidence |
| --- | --- | --- |
| Logs | Done | Spring Boot logs in IntelliJ/console |
| Error diagnostics | Done | global API error handler |
| Health check | Done | `GET /api/health` |
| Resource endpoint | Done | `GET /api/diagnostics/resources` |
| Postman/curl API checks | Done | Postman collection and Swagger |
| Docker stats/top/htop | Described | `docs/network-and-diagnostics.md` |
| Grafana/Prometheus | Replaced by prototype diagnostics | resource endpoint, logs and Docker stats checklist are used for current prototype |

## 4.10 Testing

| Requirement | Status | Evidence |
| --- | --- | --- |
| Test cases | Done | `docs/test-cases.md` |
| Unit tests | Done | `PaymentStatusTest` |
| Integration tests | Done | `GuestApiIntegrationTest` with MockMvc |
| Functional UI tests | Done | `docs/functional-ui-test-cases.md` |
| Jira/TestRail | Replaced by Markdown test register | test cases are documented in Markdown |

## Current Automated Test Result

`Tests run: 5, Failures: 0, Errors: 0, Skipped: 0`.
