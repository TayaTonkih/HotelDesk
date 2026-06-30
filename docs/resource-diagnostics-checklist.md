# Resource Control and Diagnostics Checklist

## Purpose

This checklist confirms that the application can be diagnosed during startup, API work and frontend-backend-database integration.

## Checks

| ID | Check | Tool | Expected Result |
| --- | --- | --- | --- |
| RD-01 | Backend availability | Browser / Swagger / Postman | `GET /api/health` returns successful response |
| RD-02 | Backend resource state | Browser / Swagger / Postman | `GET /api/diagnostics/resources` returns CPU and memory data |
| RD-03 | Backend logs | IntelliJ IDEA Run console | Startup and request errors are visible in logs |
| RD-04 | API error diagnostics | Swagger / Postman | Invalid requests return structured JSON with `error` and `details` |
| RD-05 | Frontend availability | Browser | `http://localhost:5173` opens the application |
| RD-06 | Database connection | Backend logs / API requests | guest, room and booking data load from PostgreSQL |
| RD-07 | Port check | Windows command line / netstat | ports `5173`, `8080`, `5432` are used by frontend, backend and PostgreSQL |
| RD-08 | Docker resource control | Docker Desktop / `docker stats` | container CPU and memory usage can be observed when Docker run is used |

## Diagnostic Endpoints

- `GET /api/health`
- `GET /api/diagnostics/resources`
- `GET /api/guests`
- `GET /api/rooms`
- `GET /api/bookings`

## Resource Endpoint Example

`GET /api/diagnostics/resources` returns:

```json
{
  "checkedAt": "2026-06-30T20:30:00",
  "availableProcessors": 8,
  "systemLoadAverage": 1.2,
  "jvmMemoryUsedMb": 80,
  "jvmMemoryMaxMb": 2048,
  "freeMemoryMb": 120,
  "totalMemoryMb": 256
}
```

## Notes

Prometheus and Grafana can be connected later for long-term monitoring. For the current local prototype the implemented resource endpoint, logs, health check, Postman/Swagger diagnostics and Docker stats cover the required diagnostic workflow.
