package com.hoteldesk.booking;

import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Integer> {
    List<Booking> findByCheckInDateLessThanEqualAndCheckOutDateGreaterThanEqual(
        LocalDate periodEnd,
        LocalDate periodStart
    );

    boolean existsByGuest_Id(Integer guestId);
}
