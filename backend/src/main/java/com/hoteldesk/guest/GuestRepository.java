package com.hoteldesk.guest;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GuestRepository extends JpaRepository<Guest, Integer> {
    List<Guest> findByFullNameContainingIgnoreCase(String fullName);
}

