package com.hoteldesk.room;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "Статус_комнаты")
public class RoomStatus {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Код_статуса_комнаты")
    private Integer id;

    @Column(name = "Название_статуса", nullable = false, length = 30)
    private String name;

    @Column(name = "Описание")
    private String description;

    public Integer getId() {
        return id;
    }

    public String getName() {
        return name;
    }
}

