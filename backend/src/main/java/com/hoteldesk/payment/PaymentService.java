package com.hoteldesk.payment;

import com.hoteldesk.booking.BookingRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PaymentService {
    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;

    public PaymentService(PaymentRepository paymentRepository, BookingRepository bookingRepository) {
        this.paymentRepository = paymentRepository;
        this.bookingRepository = bookingRepository;
    }

    @Transactional
    public Payment create(CreatePaymentRequest request) {
        var booking = bookingRepository.findById(request.getBookingId())
            .orElseThrow(() -> new IllegalArgumentException("Booking not found"));

        var payment = new Payment();
        payment.setBooking(booking);
        payment.setAmountDue(request.getAmountDue());
        payment.setAmountPaid(request.getAmountPaid());
        payment.setMethod(request.getMethod());

        var compared = request.getAmountPaid().compareTo(request.getAmountDue());
        if (request.getAmountPaid().signum() == 0) {
            payment.setStatus("Не оплачено");
        } else if (compared < 0) {
            payment.setStatus("Частично оплачено");
        } else {
            payment.setStatus("Оплачено");
        }

        return paymentRepository.save(payment);
    }
}

