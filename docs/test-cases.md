# HotelDesk Test Cases

| ID | Test Case | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-01 | Backend health check | Open `/api/health` | Response is `OK` |
| TC-02 | Register user | Execute `POST /api/auth/register` | Password is stored as hash |
| TC-03 | Login user | Execute `POST /api/auth/login` | Auth response is returned |
| TC-04 | Get guest list | Execute `GET /api/guests` | Guest list is returned |
| TC-05 | Create guest | Submit guest form or execute `POST /api/guests` | New guest is stored in PostgreSQL |
| TC-06 | Update guest | Execute `PUT /api/guests/{id}` | Guest data is changed |
| TC-07 | Prevent duplicate phone | Create two guests with the same phone | API returns constraint error |
| TC-08 | Get room list | Execute `GET /api/rooms` | Room list is returned |
| TC-09 | Create booking | Submit booking form or execute `POST /api/bookings` | Booking is stored in PostgreSQL |
| TC-10 | Prevent invalid booking dates | Set check-out before check-in | API returns validation error |
| TC-11 | Prevent overlapping bookings | Book the same room for overlapping dates | PostgreSQL exclusion constraint blocks the operation |
| TC-12 | Frontend data loading | Open `http://localhost:5173` | Dashboard displays data from backend |
| TC-13 | Frontend search | Enter guest name or room number in search | Booking table is filtered |
| TC-14 | Check in guest | Click check-in action for a booking | Payment form opens before check-in |
| TC-15 | Register payment | Open payment action and save payment | Payment status is displayed in booking table |
| TC-16 | Check out guest | Click check-out action for a booking | Booking status changes to checked-out |
| TC-17 | Complete cleaning | Click cleaning completion action for a room | Room status changes from cleaning to available |
| TC-18 | API integration: create guest | Run `GuestApiIntegrationTest.createGuestReturnsCreatedGuest` | `POST /api/guests` returns created guest JSON |
| TC-19 | API integration: reject invalid passport | Run `GuestApiIntegrationTest.createGuestRejectsPassportWithLetters` | API returns validation error for passport letters |

## Automated Test Result

Backend automated tests were run with Maven.

Result: `Tests run: 5, Failures: 0, Errors: 0, Skipped: 0`.

Automated coverage includes:

- unit test for payment status calculation;
- integration-style API test for guest creation through `POST /api/guests`;
- integration-style API test for passport validation through `POST /api/guests`.
