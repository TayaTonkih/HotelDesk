package com.hoteldesk.room;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.math.BigDecimal;

@Entity
@Table(name = "Тип_номера")
public class RoomType {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Код_типа_номера")
    private Integer id;

    @Column(name = "Название_типа_номера", nullable = false, length = 50)
    private String name;

    @Column(name = "Описание")
    private String description;

    @Column(name = "Цена_за_сутки", nullable = false)
    private BigDecimal pricePerNight;

    @Column(name = "Вместимость_номера", nullable = false)
    private Integer capacity;

    public Integer getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public BigDecimal getPricePerNight() {
        return pricePerNight;
    }

    public Integer getCapacity() {
        return capacity;
    }
}

