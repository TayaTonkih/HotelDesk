package com.hoteldesk.room;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "Комната")
public class Room {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Код_комнаты")
    private Integer id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "Код_типа_номера", nullable = false)
    private RoomType roomType;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "Код_статуса_комнаты", nullable = false)
    private RoomStatus status;

    @Column(name = "Номер_комнаты", nullable = false, length = 10)
    private String number;

    @Column(name = "Этаж", nullable = false)
    private Integer floor;

    @Column(name = "Активна", nullable = false)
    private Boolean active;

    public Integer getId() {
        return id;
    }

    public RoomType getRoomType() {
        return roomType;
    }

    public RoomStatus getStatus() {
        return status;
    }

    public void setStatus(RoomStatus status) {
        this.status = status;
    }

    public String getNumber() {
        return number;
    }

    public Integer getFloor() {
        return floor;
    }

    public Boolean getActive() {
        return active;
    }
}
