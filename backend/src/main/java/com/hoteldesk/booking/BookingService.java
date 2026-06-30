package com.hoteldesk.booking;

import com.hoteldesk.guest.GuestRepository;
import com.hoteldesk.payment.PaymentRepository;
import com.hoteldesk.room.RoomRepository;
import com.hoteldesk.room.RoomStatusRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;
import java.util.Set;

@Service
public class BookingService {
    private static final String RESERVED = "Забронировано";
    private static final String CONFIRMED = "Подтверждено";
    private static final String CHECKED_IN = "Заезд выполнен";
    private static final String CHECKED_OUT = "Выезд выполнен";
    private static final String CANCELLED = "Отменено";

    private static final Map<String, Set<String>> ALLOWED_TRANSITIONS = Map.of(
        RESERVED, Set.of(CONFIRMED, CHECKED_IN, CANCELLED),
        CONFIRMED, Set.of(CHECKED_IN, CANCELLED),
        CHECKED_IN, Set.of(CHECKED_OUT),
        CHECKED_OUT, Set.of(),
        CANCELLED, Set.of()
    );

    private final BookingRepository bookingRepository;
    private final GuestRepository guestRepository;
    private final PaymentRepository paymentRepository;
    private final RoomRepository roomRepository;
    private final RoomStatusRepository roomStatusRepository;

    public BookingService(
        BookingRepository bookingRepository,
        GuestRepository guestRepository,
        PaymentRepository paymentRepository,
        RoomRepository roomRepository,
        RoomStatusRepository roomStatusRepository
    ) {
        this.bookingRepository = bookingRepository;
        this.guestRepository = guestRepository;
        this.paymentRepository = paymentRepository;
        this.roomRepository = roomRepository;
        this.roomStatusRepository = roomStatusRepository;
    }

    @Transactional
    public Booking create(CreateBookingRequest request) {
        if (!request.getCheckOutDate().isAfter(request.getCheckInDate())) {
            throw new IllegalArgumentException("Дата выезда должна быть позже даты заезда");
        }

        var guest = guestRepository.findById(request.getGuestId())
            .orElseThrow(() -> new IllegalArgumentException("Гость не найден"));
        var room = roomRepository.findById(request.getRoomId())
            .orElseThrow(() -> new IllegalArgumentException("Номер не найден"));

        if (request.getGuestCount() > room.getRoomType().getCapacity()) {
            throw new IllegalArgumentException(
                "В номер типа \"" + room.getRoomType().getName() + "\" можно заселить максимум "
                    + room.getRoomType().getCapacity() + " гост."
            );
        }

        if (!"Свободна".equals(room.getStatus().getName())) {
            throw new IllegalArgumentException("Для новой брони можно выбрать только свободный номер");
        }

        var booking = new Booking();
        booking.setGuest(guest);
        booking.setRoom(room);
        booking.setCheckInDate(request.getCheckInDate());
        booking.setCheckOutDate(request.getCheckOutDate());
        booking.setGuestCount(request.getGuestCount());
        booking.setStatus(RESERVED);
        booking.setComment(request.getComment());

        return bookingRepository.save(booking);
    }

    @Transactional
    public Booking updateStatus(Integer id, UpdateBookingStatusRequest request) {
        var booking = bookingRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Бронирование не найдено"));

        var currentStatus = booking.getStatus();
        var nextStatus = request.getStatus();
        var allowedNextStatuses = ALLOWED_TRANSITIONS.getOrDefault(currentStatus, Set.of());

        if (!allowedNextStatuses.contains(nextStatus)) {
            throw new IllegalArgumentException(
                "Недопустимый переход статуса: " + currentStatus + " -> " + nextStatus
            );
        }

        if (CHECKED_IN.equals(nextStatus)) {
            var paidTotal = paymentRepository.findByBookingId(id).stream()
                .map(payment -> payment.getAmountPaid())
                .reduce(java.math.BigDecimal.ZERO, java.math.BigDecimal::add);

            if (paidTotal.signum() <= 0) {
                throw new IllegalArgumentException("Перед заселением нужно зарегистрировать оплату или предоплату");
            }
        }

        booking.setStatus(nextStatus);

        if (CHECKED_IN.equals(nextStatus)) {
            setRoomStatus(booking, "Занята");
        } else if (CHECKED_OUT.equals(nextStatus)) {
            setRoomStatus(booking, "На уборке");
        } else if (CANCELLED.equals(nextStatus)) {
            setRoomStatus(booking, "Свободна");
        }

        return bookingRepository.save(booking);
    }

    private void setRoomStatus(Booking booking, String statusName) {
        var status = roomStatusRepository.findByName(statusName)
            .orElseThrow(() -> new IllegalArgumentException("Статус номера не найден: " + statusName));
        var room = booking.getRoom();
        room.setStatus(status);
        roomRepository.save(room);
    }
}
