package com.hoteldesk.guest;

import com.hoteldesk.booking.BookingRepository;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@RequestMapping("/api/guests")
public class GuestController {
    private final GuestRepository guestRepository;
    private final BookingRepository bookingRepository;

    public GuestController(GuestRepository guestRepository, BookingRepository bookingRepository) {
        this.guestRepository = guestRepository;
        this.bookingRepository = bookingRepository;
    }

    @GetMapping
    public List<Guest> findAll(@RequestParam(required = false) String search) {
        if (search == null || search.isBlank()) {
            return guestRepository.findAll();
        }
        return guestRepository.findByFullNameContainingIgnoreCase(search);
    }

    @GetMapping("/{id}")
    public Guest findById(@PathVariable Integer id) {
        return guestRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Guest not found"));
    }

    @PostMapping
    public Guest create(@Valid @RequestBody Guest guest) {
        return guestRepository.save(guest);
    }

    @PutMapping("/{id}")
    public Guest update(@PathVariable Integer id, @Valid @RequestBody Guest request) {
        var guest = guestRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Guest not found"));

        guest.setFullName(request.getFullName());
        guest.setGender(request.getGender());
        guest.setPassportSeries(request.getPassportSeries());
        guest.setPassportNumber(request.getPassportNumber());
        guest.setBirthDate(request.getBirthDate());
        guest.setPhone(request.getPhone());
        guest.setEmail(request.getEmail());

        return guestRepository.save(guest);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        if (!guestRepository.existsById(id)) {
            throw new IllegalArgumentException("Guest not found");
        }
        if (bookingRepository.existsByGuest_Id(id)) {
            throw new IllegalArgumentException("Гостя нельзя удалить, потому что у него уже есть бронирования. Это история гостиницы: её нужно сохранить. Если гость больше не нужен, можно изменить его данные или оставить запись в архиве.");
        }
        guestRepository.deleteById(id);
    }
}
