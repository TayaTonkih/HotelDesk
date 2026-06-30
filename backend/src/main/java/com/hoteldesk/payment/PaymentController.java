package com.hoteldesk.payment;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {
    private final PaymentRepository paymentRepository;
    private final PaymentService paymentService;

    public PaymentController(PaymentRepository paymentRepository, PaymentService paymentService) {
        this.paymentRepository = paymentRepository;
        this.paymentService = paymentService;
    }

    @GetMapping
    public List<Payment> findAll(@RequestParam(required = false) Integer bookingId) {
        if (bookingId != null) {
            return paymentRepository.findByBookingId(bookingId);
        }
        return paymentRepository.findAll();
    }

    @PostMapping
    public Payment create(@Valid @RequestBody CreatePaymentRequest request) {
        return paymentService.create(request);
    }
}

