package com.hoteldesk.booking;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public class CreateBookingRequest {
    @NotNull
    private Integer guestId;

    @NotNull
    private Integer roomId;

    @NotNull
    @FutureOrPresent
    private LocalDate checkInDate;

    @NotNull
    @Future
    private LocalDate checkOutDate;

    @NotNull
    @Min(1)
    private Integer guestCount;

    private String comment;

    public Integer getGuestId() {
        return guestId;
    }

    public Integer getRoomId() {
        return roomId;
    }

    public LocalDate getCheckInDate() {
        return checkInDate;
    }

    public LocalDate getCheckOutDate() {
        return checkOutDate;
    }

    public Integer getGuestCount() {
        return guestCount;
    }

    public String getComment() {
        return comment;
    }
}

