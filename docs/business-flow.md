# Business Flow

## Main Reception Scenario

1. A booking is created in the system.
   In a real deployment this booking may come from a hotel website or booking channel.

2. The administrator checks the booking and confirms it.
   Booking status changes from `Забронировано` to `Подтверждено`.

3. The guest arrives at the hotel.
   Before check-in, the administrator records payment:
   - full payment;
   - or partial payment if the guest already paid a deposit on an external website.

4. After payment or partial payment is registered, the guest is checked in.
   Booking status changes to `Заезд выполнен`.
   Room status automatically changes to `Занята`.

5. When the guest leaves, the administrator checks out the booking.
   Booking status changes to `Выезд выполнен`.
   Room status automatically changes to `На уборке`.

6. After cleaning is completed, the administrator marks the room as clean.
   Room status changes from `На уборке` to `Свободна`.

7. The same finished booking cannot be checked in again.
   This rule is enforced in the backend.
