# HotelDesk Run Instructions

## 1. Start PostgreSQL

PostgreSQL must be running locally.

Database settings are in:

`backend/src/main/resources/application.yml`

Current settings:

```yaml
url: jdbc:postgresql://localhost:5432/hotel_pms
username: postgres
password: postgres
```

## 2. Start Backend

Open the backend folder in IntelliJ IDEA:

`HotelDesk/backend`

Run:

`HotelDeskApplication`

Backend URLs:

- API root: `http://localhost:8080`
- Health check: `http://localhost:8080/api/health`
- Swagger: `http://localhost:8080/swagger-ui.html`

## 3. Start Frontend

Open terminal in:

`HotelDesk/frontend`

Run:

```bat
npm run dev
```

Open:

`http://localhost:5173`

## 4. Demo Scenario

1. Open the frontend dashboard.
2. Register a user or log in.
3. Check room and booking data.
4. Open Guests.
5. Create a new guest.
6. Edit the guest data and save changes.
7. Create a new booking using an existing guest and room.
8. Add payment or partial payment.
9. Check in the guest and verify that the room becomes occupied.
10. Check out the guest and verify that the room goes to cleaning.
11. Complete cleaning and verify that the room becomes available again.

## 5. Optional Docker Run

Docker configuration is included for deployment demonstration:

```bat
docker compose up --build
```

The local pgAdmin database is still the recommended option for the current demo,
because the database schema has already been created there.
