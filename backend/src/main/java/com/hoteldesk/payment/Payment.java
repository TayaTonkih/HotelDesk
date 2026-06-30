package com.hoteldesk.payment;

import com.hoteldesk.booking.Booking;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "Оплата")
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Код_оплаты")
    private Integer id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "Код_бронирования", nullable = false)
    private Booking booking;

    @Column(name = "Дата_оплаты", nullable = false, updatable = false)
    private LocalDateTime paidAt;

    @Column(name = "Сумма_к_оплате", nullable = false)
    private BigDecimal amountDue;

    @Column(name = "Сумма_оплачено", nullable = false)
    private BigDecimal amountPaid;

    @Column(name = "Способ_оплаты", length = 30)
    private String method;

    @Column(name = "Статус_оплаты", nullable = false, length = 30)
    private String status;

    @PrePersist
    void beforeCreate() {
        if (paidAt == null) {
            paidAt = LocalDateTime.now();
        }
    }

    public Integer getId() {
        return id;
    }

    public Booking getBooking() {
        return booking;
    }

    public void setBooking(Booking booking) {
        this.booking = booking;
    }

    public LocalDateTime getPaidAt() {
        return paidAt;
    }

    public BigDecimal getAmountDue() {
        return amountDue;
    }

    public void setAmountDue(BigDecimal amountDue) {
        this.amountDue = amountDue;
    }

    public BigDecimal getAmountPaid() {
        return amountPaid;
    }

    public void setAmountPaid(BigDecimal amountPaid) {
        this.amountPaid = amountPaid;
    }

    public String getMethod() {
        return method;
    }

    public void setMethod(String method) {
        this.method = method;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}

