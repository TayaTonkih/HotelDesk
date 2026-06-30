# HotelDesk

HotelDesk is a hotel PMS prototype for reception administrators.

Stack selected according to the practice specification:

- Frontend: React + TypeScript
- Backend: Java Spring Boot
- Database: PostgreSQL
- API: REST + Swagger/OpenAPI
- Tests: JUnit, Postman scenarios
- Integration: Docker / Docker Compose later

## Backend

The backend is located in `backend/`.

Main modules planned:

- authentication and user roles;
- guests;
- rooms and room types;
- bookings;
- payments;
- cleaning tasks;
- audit log.

### Local Maven

Maven is installed locally in:

`tools/apache-maven-3.9.9`

Backend commands:

```bat
cd backend
build-backend.cmd
run-backend.cmd
```

## First API endpoints

- `GET /api/guests`
- `POST /api/guests`
- `GET /api/rooms`
- `GET /api/bookings`
- `POST /api/bookings`

## Database

The project expects PostgreSQL and the database schema that was created for HotelDesk.
