package com.hoteldesk.payment;

import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;

class PaymentStatusTest {
    @Test
    void detectsUnpaidStatus() {
        assertEquals("Не оплачено", status(new BigDecimal("5000.00"), BigDecimal.ZERO));
    }

    @Test
    void detectsPartialStatus() {
        assertEquals("Частично оплачено", status(new BigDecimal("5000.00"), new BigDecimal("2000.00")));
    }

    @Test
    void detectsPaidStatus() {
        assertEquals("Оплачено", status(new BigDecimal("5000.00"), new BigDecimal("5000.00")));
    }

    private String status(BigDecimal amountDue, BigDecimal amountPaid) {
        var compared = amountPaid.compareTo(amountDue);
        if (amountPaid.signum() == 0) {
            return "Не оплачено";
        }
        if (compared < 0) {
            return "Частично оплачено";
        }
        return "Оплачено";
    }
}

