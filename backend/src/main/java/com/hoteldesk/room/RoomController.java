package com.hoteldesk.room;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@RequestMapping("/api/rooms")
public class RoomController {
    private final RoomRepository roomRepository;
    private final RoomService roomService;

    public RoomController(RoomRepository roomRepository, RoomService roomService) {
        this.roomRepository = roomRepository;
        this.roomService = roomService;
    }

    @GetMapping
    public List<Room> findAll(@RequestParam(required = false) String search) {
        if (search == null || search.isBlank()) {
            return roomRepository.findAll();
        }
        return roomRepository.findByNumberContainingIgnoreCase(search);
    }

    @GetMapping("/{id}")
    public Room findById(@PathVariable Integer id) {
        return roomRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Room not found"));
    }

    @PutMapping("/{id}/status")
    public Room updateStatus(@PathVariable Integer id, @Valid @RequestBody UpdateRoomStatusRequest request) {
        return roomService.updateStatus(id, request.getStatus());
    }
}
