# HotelDesk: Summary for Practice Submission

## Project Topic

HotelDesk is a client-server information system for hotel reception administrators.
The system supports guest records, room inventory, booking management, REST API,
and PostgreSQL data storage.

## Compliance With Practice Specification

| Requirement | Implementation |
| --- | --- |
| Client-side application | React + TypeScript frontend |
| Server-side application | Java Spring Boot REST API |
| Database | PostgreSQL |
| CRUD operations | Guests can be created, viewed, edited and deleted; bookings, rooms and payments are managed through API and UI workflows |
| Authentication | Registration and login endpoints, password hashing with BCrypt |
| Search and filtering | Search field and filters work for bookings, guests and rooms |
| API communication | Frontend communicates with backend through REST endpoints |
| API documentation | Swagger/OpenAPI is available at `/swagger-ui.html` |
| Testing API manually | Swagger can be used for primary checks; Postman scenarios can repeat the same requests |
| Modular architecture | Frontend, backend and database are separated |
| Security foundation | Spring Security is connected; password hash field exists in the database |
| Diagnostics | Backend returns structured API errors, logs application startup/errors and exposes resource diagnostics |
| Docker configuration | `docker-compose.yml`, backend Dockerfile, frontend Dockerfile |
| CI/CD | GitHub Actions workflow for backend tests and frontend build |
| Tests | JUnit tests, MockMvc integration test and Postman collection |
| Network and diagnostics | Ports, CORS, Docker, logs, health check and resource endpoint are documented |

## Implemented Functions

- Dashboard with current hotel indicators.
- List of guests from PostgreSQL.
- List of rooms from PostgreSQL.
- List of bookings from PostgreSQL.
- Guest creation form.
- Guest editing and deletion actions.
- Booking creation form.
- Booking status workflow: confirm, check in, check out.
- Payment registration form with payment status calculation.
- Check-in requires registered full or partial payment.
- Finished bookings cannot be checked in again.
- Room status is updated automatically: after check-in the room becomes occupied, after check-out it goes to cleaning.
- Cleaning completion action returns a room from cleaning to available.
- Search by booking-related data and guest records.
- Room filtering by status, room type, floor, minimum capacity and price range.
- Booking filtering by booking status and payment status.
- Guest filtering by gender.
- Backend health endpoint.
- Backend resource diagnostics endpoint.
- Swagger API documentation.
- Registration and login API.
- Registration and login screen in the frontend.
- Docker Compose configuration.
- GitHub Actions CI configuration.
- Network and diagnostics description.
- Functional UI test cases.

## Main Endpoints

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/guests`
- `POST /api/guests`
- `PUT /api/guests/{id}`
- `DELETE /api/guests/{id}`
- `GET /api/rooms`
- `GET /api/bookings`
- `POST /api/bookings`
- `PUT /api/bookings/{id}/status`
- `GET /api/payments`
- `POST /api/payments`
- `PUT /api/rooms/{id}/status`

## Technologies

- Java Spring Boot
- Spring Web
- Spring Data JPA
- Spring Security
- PostgreSQL
- React
- TypeScript
- Ant Design
- Vite
- Maven
- Swagger/OpenAPI
- GitHub Actions

## Future Development

- Full JWT authentication and role-based restrictions.
- Payment module interface.
- Cleaning task interface.
- Booking calendar grid.
- Extended reports and monitoring dashboards.
