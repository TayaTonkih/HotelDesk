# Functional UI Test Cases

Functional interface testing checks that the user can complete the main hotel administrator workflows through the frontend.

Frontend URL:

`http://localhost:5173`

## Test Cases

| ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| UI-01 | User registration | Open frontend, choose registration, fill full name, login, password and role | User is registered and dashboard opens |
| UI-02 | User login | Open frontend, enter existing login and password | Dashboard opens |
| UI-03 | Guest creation | Click `Новый гость`, fill guest form, save | Guest appears in the guest table |
| UI-04 | Guest validation | Enter letters into passport fields | Form rejects invalid passport data |
| UI-05 | Guest editing | Open `Гости`, click `Изменить`, change phone or email, save | Updated guest data is displayed |
| UI-06 | Guest filtering | Open `Гости`, select gender filter or use search | Table shows only matching guests |
| UI-07 | Room filtering | Open `Номера`, filter by status, type, floor, capacity and price range | Table shows only matching rooms |
| UI-08 | Booking creation | Click `Новая бронь`, choose guest, free room, dates and guest count | Booking appears in booking table |
| UI-09 | Room capacity validation | Choose a standard room and set guest count above capacity | Form or API rejects the booking |
| UI-10 | Payment registration | Click `Оплата`, enter amount and method, save | Payment status appears in booking table |
| UI-11 | Check-in | Click `Заселить`, register payment if needed | Booking status becomes `Заезд выполнен`, room becomes `Занята` |
| UI-12 | Check-out | Click `Выселить` for checked-in booking | Booking status becomes `Выезд выполнен`, room becomes `На уборке` |
| UI-13 | Cleaning completion | Open `Номера`, click `Завершить уборку` | Room status becomes `Свободна` |

## Result

The functional test cases cover:

- authorization flow;
- guest CRUD;
- validation rules;
- search and filtering;
- booking creation;
- payment workflow;
- check-in and check-out workflow;
- room status workflow.

These scenarios can be executed manually during demonstration or automated later with Selenium/Cypress.
