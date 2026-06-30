package com.hoteldesk.room;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RoomService {
    private final RoomRepository roomRepository;
    private final RoomStatusRepository roomStatusRepository;

    public RoomService(RoomRepository roomRepository, RoomStatusRepository roomStatusRepository) {
        this.roomRepository = roomRepository;
        this.roomStatusRepository = roomStatusRepository;
    }

    @Transactional
    public Room updateStatus(Integer roomId, String statusName) {
        var room = roomRepository.findById(roomId)
            .orElseThrow(() -> new IllegalArgumentException("Номер не найден"));
        var status = roomStatusRepository.findByName(statusName)
            .orElseThrow(() -> new IllegalArgumentException("Статус номера не найден: " + statusName));

        room.setStatus(status);
        return roomRepository.save(room);
    }
}

