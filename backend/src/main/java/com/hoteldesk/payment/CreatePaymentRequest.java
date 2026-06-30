package com.hoteldesk.payment;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public class CreatePaymentRequest {
    @NotNull
    private Integer bookingId;

    @NotNull
    @DecimalMin("0.00")
    private BigDecimal amountDue;

    @NotNull
    @DecimalMin("0.00")
    private BigDecimal amountPaid;

    private String method;

    public Integer getBookingId() {
        return bookingId;
    }

    public BigDecimal getAmountDue() {
        return amountDue;
    }

    public BigDecimal getAmountPaid() {
        return amountPaid;
    }

    public String getMethod() {
        return method;
    }
}

