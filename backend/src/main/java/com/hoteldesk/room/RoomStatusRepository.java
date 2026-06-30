package com.hoteldesk.room;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoomStatusRepository extends JpaRepository<RoomStatus, Integer> {
    Optional<RoomStatus> findByName(String name);
}
